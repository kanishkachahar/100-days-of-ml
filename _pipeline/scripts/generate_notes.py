#!/usr/bin/env python3
"""
generate_notes.py — Generate high-quality ML study notes using DeepSeek API.

This script reads the full video transcript + screenshot metadata for each lecture
and sends them to DeepSeek to generate comprehensive, structured markdown notes.

Key improvements over the old script:
- Uses FULL transcript (not trimmed to 6000 chars)
- Includes screenshot metadata so DeepSeek knows about visual content
- Generates per-lecture notes (not per-concept), giving full context
- Supports 10-20 concurrent API calls for speed
- Includes retry logic and progress tracking
- Outputs both individual .notes.md files and a combined JS bundle

Usage:
    export DEEPSEEK_API_KEY="sk-..."
    python3 generate_notes.py                    # Generate all missing notes
    python3 generate_notes.py --force            # Regenerate all notes
    python3 generate_notes.py --test 3           # Generate first 3 only
    python3 generate_notes.py --start 50 --end 60  # Generate lectures 50-60
    python3 generate_notes.py --workers 20       # Use 20 concurrent workers

Requirements:
    - DEEPSEEK_API_KEY environment variable set
    - Transcript files (lec-{num}.txt) in same directory
    - Screenshots in ../assets/frames/{num}/ (optional, enhances quality)
"""

import os
import sys
import json
import time
import base64
import re
import threading
from concurrent.futures import ThreadPoolExecutor, as_completed
import urllib.request
import urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
MANIFEST = os.path.join(HERE, 'manifest.json')
FRAMES_DIR = os.path.join(HERE, '..', 'assets', 'frames')
PROMPT_HEADER = os.path.join(HERE, 'prompt_header.txt')

# ── Config ────────────────────────────────────────────────────────────────────
API_KEY = os.environ.get('DEEPSEEK_API_KEY', '')
if not API_KEY:
    print("⚠️  DEEPSEEK_API_KEY not set. Checking for .env file...")
    env_file = os.path.join(HERE, '.env')
    if os.path.exists(env_file):
        for line in open(env_file):
            if line.startswith('DEEPSEEK_API_KEY='):
                API_KEY = line.split('=', 1)[1].strip().strip('"').strip("'")
                break
    if not API_KEY:
        raise SystemExit("Error: set DEEPSEEK_API_KEY environment variable or create .env file")

MODEL = 'deepseek-chat'          # DeepSeek V3 — 128K context, fast, cheap
API_URL = 'https://api.deepseek.com/v1/chat/completions'
MAX_TOKENS = 4096                 # Max response tokens (notes typically 1500-3000 words)
TEMPERATURE = 0.5                 # Lower = more factual, less creative
WORKERS = 10                      # Default concurrent API calls (can be 10-20)
TIMEOUT = 180                     # API timeout in seconds (3 min for long transcripts)

# Rate limiting
RATE_LIMIT_DELAY = 0.5            # Seconds between starting new requests
# ─────────────────────────────────────────────────────────────────────────────

print_lock = threading.Lock()
rate_semaphore = threading.Semaphore(1)


def load_manifest():
    with open(MANIFEST) as f:
        return json.load(f)


def load_prompt_header():
    if os.path.exists(PROMPT_HEADER):
        with open(PROMPT_HEADER) as f:
            return f.read().strip()
    # Fallback prompt if header file doesn't exist
    return DEFAULT_PROMPT_HEADER


DEFAULT_PROMPT_HEADER = """You are an expert Machine Learning educator writing full-fledged, detailed study notes for a lecture from the CampusX "100 Days of Machine Learning" course.

You will be given:
1. The LECTURE TITLE and number
2. The FULL TRANSCRIPT of the lecture (Hindi→English auto-caption from YouTube; speaker is "Nitish" from CampusX)
3. SCREENSHOT FILENAMES from the lecture video (these are whiteboard/slide captures at regular intervals)

The transcript may have Hindi words and auto-caption errors — fix them silently using your ML knowledge. Keep the instructor's specific examples, analogies, and toy datasets.

Write comprehensive markdown notes — like the best hand-written student notes, not a summary. Aim for 800–1500 words.

STRUCTURE (use ## headers, in this order, skipping any that don't apply):
## The Big Picture
## Core Concepts   (use ### subsections for each major idea)
## Key Formulas    (only if the topic has math)
## Intuition & Analogies
## Worked Example / Walkthrough (with Python code if applicable)
## Common Pitfalls & Gotchas
## Key Takeaways

MATH RULES:
- Use single $ ... $ for INLINE symbols: $x_i$, $\\mu$, $\\sigma$, $\\hat{y}_i$.
- Use double $$ ... $$ ONLY for standalone display equations on their own line.
- NEVER wrap a single inline symbol in $$ ... $$.

DIAGRAM RULES:
- Add a Mermaid diagram ONLY when a topic genuinely benefits from a flow/structure visualization.
- Use fenced ```mermaid blocks. Prefer `flowchart LR` or `flowchart TD`. Keep it clean: 4–12 nodes.
- Diagram node labels must be plain text — NO LaTeX, NO $ signs inside labels.
- At most 1–2 diagrams per set of notes.

CODE RULES:
- Include Python/scikit-learn code examples when the lecture demonstrates code or the concept has a practical implementation.
- Code should be complete and runnable.
- Include comments explaining each step.

OUTPUT RULES:
- Output ONLY the raw markdown notes. Start directly with "## The Big Picture".
- NO preamble, NO "Summary of Work", NO meta-commentary.
- Do NOT include the lecture title as a heading — it will be added programmatically."""


def get_transcript(lec_num):
    """Load the full transcript for a lecture."""
    path = os.path.join(HERE, f'lec-{lec_num}.txt')
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8', errors='ignore') as f:
            return f.read().strip()
    return ''


def get_frames_info(lec_num):
    """Get list of screenshot frames available for a lecture."""
    # Try different directory naming conventions
    candidates = [str(lec_num), f'{lec_num:02d}', f'{lec_num:03d}']
    
    for dirname in candidates:
        dir_path = os.path.join(FRAMES_DIR, dirname)
        if os.path.isdir(dir_path):
            frames = sorted([
                f for f in os.listdir(dir_path)
                if f.endswith('.jpg') or f.endswith('.png')
            ])
            return {
                'dir': dir_path,
                'dirname': dirname,
                'files': frames,
                'count': len(frames),
            }
    return {'dir': None, 'dirname': None, 'files': [], 'count': 0}


def get_frame_descriptions(lec_num):
    """Load OCR-generated frame descriptions (from ocr_frames.py output)."""
    path = os.path.join(HERE, f'lec-{lec_num}.frames.txt')
    if os.path.exists(path) and os.path.getsize(path) > 100:
        with open(path, 'r', encoding='utf-8') as f:
            return f.read().strip()
    return ''


def get_frames_as_base64(frames_info, max_frames=8):
    """
    Encode a selection of frames as base64 for vision models.
    NOTE: DeepSeek-chat does NOT support images. This is prepared for future 
    use with vision models. For now, we just include frame metadata.
    """
    if not frames_info['files']:
        return []
    
    # Select evenly spaced frames (max 8 to limit token usage)
    files = frames_info['files']
    if len(files) <= max_frames:
        selected = files
    else:
        step = len(files) / max_frames
        selected = [files[int(i * step)] for i in range(max_frames)]
    
    encoded = []
    for fname in selected:
        path = os.path.join(frames_info['dir'], fname)
        try:
            with open(path, 'rb') as f:
                data = base64.b64encode(f.read()).decode('utf-8')
                encoded.append({
                    'filename': fname,
                    'base64': data,
                    'path': path,
                })
        except Exception:
            pass
    return encoded


def build_prompt(lecture, transcript, frames_info, prompt_header):
    """Build the full prompt for a lecture."""
    num = lecture['num']
    title = lecture['title']
    
    # Load OCR frame descriptions (generated by ocr_frames.py)
    frame_descriptions = get_frame_descriptions(num)
    
    # Build context about available screenshots
    frames_context = ''
    if frame_descriptions:
        # We have actual OCR descriptions — use them (highest quality)
        frames_context = f"""
SLIDE/WHITEBOARD CONTENT (extracted from {frames_info['count']} video screenshots via OCR):
─────────────────────────────────────────────────────
{frame_descriptions}
─────────────────────────────────────────────────────
The above shows exactly what was written on the whiteboard/slides during this lecture.
Use these formulas and diagrams as GROUND TRUTH — they are more reliable than the transcript for math notation.
"""
    elif frames_info['count'] > 0:
        # No OCR descriptions, but frames exist — give basic metadata
        frame_list = ', '.join(frames_info['files'][:10])
        if frames_info['count'] > 10:
            frame_list += f' ... ({frames_info["count"]} total)'
        frames_context = f"""
SCREENSHOTS AVAILABLE: {frames_info['count']} frames captured from the lecture video
(frames captured every ~2 minutes: {frame_list})
These show the instructor's whiteboard/slides with formulas, diagrams, and examples.
Use your knowledge of what such ML lectures typically show on whiteboard to inform your notes.
"""

    # Build the full prompt
    prompt = f"""{prompt_header}

─────────────────────────────────────────────────────
LECTURE #{num}: {title}
─────────────────────────────────────────────────────
{frames_context}
FULL LECTURE TRANSCRIPT:
{transcript}
"""
    return prompt


def call_deepseek(prompt: str) -> str:
    """Make API call to DeepSeek."""
    payload = json.dumps({
        'model': MODEL,
        'messages': [
            {
                'role': 'system',
                'content': 'You are an expert ML educator writing detailed, accurate study notes.'
            },
            {
                'role': 'user',
                'content': prompt
            }
        ],
        'max_tokens': MAX_TOKENS,
        'temperature': TEMPERATURE,
        'stream': False,
    }).encode()

    req = urllib.request.Request(
        API_URL,
        data=payload,
        headers={
            'Content-Type': 'application/json',
            'Authorization': f'Bearer {API_KEY}',
        },
        method='POST'
    )

    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            data = json.loads(resp.read())
            content = data['choices'][0]['message']['content'].strip()
            
            # Extract token usage for cost tracking
            usage = data.get('usage', {})
            return content, usage
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors='ignore')
        # Handle rate limiting
        if e.code == 429:
            raise RateLimitError(f'Rate limited: {body[:200]}')
        raise RuntimeError(f'HTTP {e.code}: {body[:300]}')
    except Exception as e:
        raise RuntimeError(f'API Error: {str(e)[:200]}')


class RateLimitError(Exception):
    pass


def clean_response(raw: str) -> str:
    """Clean up the API response to pure markdown notes."""
    # Strip any preamble before the first ##
    match = re.search(r'^(## .*)$', raw, re.MULTILINE | re.DOTALL)
    if match:
        raw = match.group(1)
    
    # Remove any trailing meta-commentary
    # Common patterns: "---\n*Note:", "---\nI hope", "Let me know"
    raw = re.sub(r'\n---\n\*?(Note|I hope|Let me|Feel free).*$', '', raw, flags=re.DOTALL)
    
    return raw.strip()


def is_good_note(lec_num):
    """Check if a note already exists and is high quality."""
    path = os.path.join(HERE, f'lec-{lec_num}.notes.md')
    if not os.path.exists(path) or os.path.getsize(path) < 1500:
        return False
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    # Check for quality markers
    has_structure = '## Core Concepts' in content or '## The Big Picture' in content
    has_content = len(content.split()) > 400
    # Check for contamination markers from old bad notes
    is_contaminated = 'Machine Learning technique introduced in Lecture' in content
    return has_structure and has_content and not is_contaminated


def generate_one(lecture, prompt_header, force=False):
    """Generate notes for a single lecture. Returns (num, status, message, stats)."""
    num = lecture['num']
    title = lecture['title']
    out_path = os.path.join(HERE, f'lec-{num}.notes.md')

    # Skip if already exists and is good quality
    if not force and is_good_note(num):
        return (num, 'skip', 'Good notes already exist', {})

    # Get transcript
    transcript = get_transcript(num)
    if not transcript:
        return (num, 'fail', 'No transcript available', {})

    # Get frame info
    frames_info = get_frames_info(num)

    # Build prompt
    prompt = build_prompt(lecture, transcript, frames_info, prompt_header)

    # Rate limiting
    time.sleep(RATE_LIMIT_DELAY)

    # Call API with retries
    max_retries = 3
    for attempt in range(1, max_retries + 1):
        try:
            raw, usage = call_deepseek(prompt)
            break
        except RateLimitError:
            if attempt < max_retries:
                wait = 10 * attempt
                with print_lock:
                    print(f'  ⏳ Lec {num}: Rate limited, waiting {wait}s...')
                time.sleep(wait)
            else:
                return (num, 'fail', 'Rate limited after retries', {})
        except Exception as e:
            if attempt < max_retries:
                time.sleep(5 * attempt)
            else:
                return (num, 'fail', f'Error: {str(e)[:80]}', {})

    # Clean the response
    notes = clean_response(raw)

    # Validate quality
    word_count = len(notes.split())
    if word_count < 200:
        return (num, 'fail', f'Response too short ({word_count} words)', {})

    # Save
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(notes)

    stats = {
        'words': word_count,
        'input_tokens': usage.get('prompt_tokens', 0),
        'output_tokens': usage.get('completion_tokens', 0),
        'frames': frames_info['count'],
    }

    return (num, 'ok', f'{word_count} words, {frames_info["count"]} frames', stats)


def bundle_notes_to_js(manifest):
    """Bundle all .notes.md files into a single JS object for the web app."""
    notes_dict = {}
    
    for lecture in manifest['lectures']:
        num = lecture['num']
        path = os.path.join(HERE, f'lec-{num}.notes.md')
        if os.path.exists(path):
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read().strip()
            if content and len(content) > 100:
                # Use a slug-based key
                slug = lecture['title'].lower()
                slug = re.sub(r'[^a-z0-9]+', '-', slug).strip('-')[:60]
                notes_dict[f'lec-{num}'] = content

    # Write as JS module
    out_path = os.path.join(HERE, '..', 'ml_notes_v2.js')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('// CampusX ML Notes — Generated from full transcripts + DeepSeek\n')
        f.write(f'// Generated: {time.strftime("%Y-%m-%d %H:%M")}\n')
        f.write(f'// Total lectures: {len(notes_dict)}\n')
        f.write('const ML_NOTES_V2 = ')
        json.dump(notes_dict, f, ensure_ascii=False, indent=2)
        f.write(';\n')

    return len(notes_dict), out_path


def main():
    # Parse arguments
    force = '--force' in sys.argv
    workers = WORKERS
    start_lec = 1
    end_lec = 999
    test_count = None

    for i, arg in enumerate(sys.argv):
        if arg == '--workers' and i + 1 < len(sys.argv):
            workers = int(sys.argv[i + 1])
        elif arg == '--start' and i + 1 < len(sys.argv):
            start_lec = int(sys.argv[i + 1])
        elif arg == '--end' and i + 1 < len(sys.argv):
            end_lec = int(sys.argv[i + 1])
        elif arg == '--test' and i + 1 < len(sys.argv):
            test_count = int(sys.argv[i + 1])

    # Load data
    manifest = load_manifest()
    prompt_header = load_prompt_header() if os.path.exists(PROMPT_HEADER) else DEFAULT_PROMPT_HEADER
    lectures = manifest['lectures']

    # Filter lectures by range
    lectures = [l for l in lectures if start_lec <= l['num'] <= end_lec]
    if test_count:
        lectures = lectures[:test_count]

    print(f'📝 DeepSeek Notes Generator')
    print(f'   Model: {MODEL} | Workers: {workers} | Force: {force}')
    print(f'   Lectures: {len(lectures)} (range {start_lec}-{end_lec})')
    print(f'   Max tokens: {MAX_TOKENS} | Temperature: {TEMPERATURE}')
    print('─' * 70)

    results = {'ok': 0, 'skip': 0, 'fail': 0}
    total_stats = {'input_tokens': 0, 'output_tokens': 0, 'words': 0}
    failed = []
    t0 = time.time()

    with ThreadPoolExecutor(max_workers=workers) as executor:
        futures = {
            executor.submit(generate_one, lec, prompt_header, force): lec
            for lec in lectures
        }

        for future in as_completed(futures):
            num, status, msg, stats = future.result()
            results[status] += 1
            
            # Accumulate stats
            for key in ['input_tokens', 'output_tokens', 'words']:
                total_stats[key] += stats.get(key, 0)

            icon = {'ok': '✓', 'skip': '⏭', 'fail': '✗'}[status]
            lec = futures[future]
            title_short = lec['title'][:42]

            with print_lock:
                print(f'  {icon} Lec {num:3d}: {title_short:<44} | {msg}')

            if status == 'fail':
                failed.append((num, lec['title'], msg))

    elapsed = time.time() - t0

    print('─' * 70)
    print(f'✅ Done in {elapsed:.0f}s: {results["ok"]} generated, {results["skip"]} skipped, {results["fail"]} failed')
    print(f'   Total words generated: {total_stats["words"]:,}')
    print(f'   Tokens used: {total_stats["input_tokens"]:,} in + {total_stats["output_tokens"]:,} out')
    
    # Estimate cost (DeepSeek pricing: ~$0.14/M input, ~$0.28/M output for deepseek-chat)
    cost_in = total_stats['input_tokens'] * 0.14 / 1_000_000
    cost_out = total_stats['output_tokens'] * 0.28 / 1_000_000
    print(f'   Estimated cost: ${cost_in + cost_out:.4f} (${cost_in:.4f} in + ${cost_out:.4f} out)')

    if failed:
        print(f'\n❌ Failed ({len(failed)}):')
        for num, title, msg in sorted(failed):
            print(f'   Lec {num}: {msg}')

    # Bundle notes into JS file
    if results['ok'] > 0 or results['skip'] > 0:
        print(f'\n📦 Bundling notes into JS file...')
        count, path = bundle_notes_to_js(manifest)
        print(f'   Bundled {count} lectures → {path}')


if __name__ == '__main__':
    main()
