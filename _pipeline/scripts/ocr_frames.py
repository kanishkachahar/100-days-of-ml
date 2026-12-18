#!/usr/bin/env python3
"""
ocr_frames.py — Extract text/formula descriptions from lecture screenshots using Gemini Flash.

This script processes video frame screenshots through Google's Gemini Flash vision model
to extract:
- Mathematical formulas and equations
- Diagram descriptions
- Whiteboard text and key points
- Code snippets shown on slides

Output: lec-{num}.frames.txt files that are fed to DeepSeek alongside transcripts.

Usage:
    export GEMINI_API_KEY="your-key"
    python3 ocr_frames.py                      # Process all lectures with frames
    python3 ocr_frames.py --force              # Reprocess all (overwrite)
    python3 ocr_frames.py --test 3             # Process first 3 lectures only
    python3 ocr_frames.py --start 50 --end 80  # Process range
    python3 ocr_frames.py --workers 10         # Concurrent lectures (default: 5)
    python3 ocr_frames.py --max-frames 12      # Max frames per lecture (default: 10)

Pricing (Gemini 2.0 Flash):
    ~258 tokens per image input + text tokens
    Input: $0.10/M tokens, Output: $0.40/M tokens
    Estimated cost: ~$0.02-0.05 for all 134 lectures (very cheap)

Requirements:
    pip install google-genai
    GEMINI_API_KEY environment variable (get from https://aistudio.google.com/apikey)
"""

import os
import sys
import json
import time
import base64
import threading
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from google import genai
from google.genai import types

HERE = Path(__file__).parent.resolve()
MANIFEST = HERE / 'manifest.json'
FRAMES_DIR = HERE.parent / 'assets' / 'frames'

# ── Config ────────────────────────────────────────────────────────────────────
API_KEY = os.environ.get('GEMINI_API_KEY', '')
if not API_KEY:
    # Try .env file
    env_file = HERE / '.env'
    if env_file.exists():
        for line in env_file.read_text().splitlines():
            if line.startswith('GEMINI_API_KEY='):
                API_KEY = line.split('=', 1)[1].strip().strip('"').strip("'")
                break
    if not API_KEY:
        raise SystemExit(
            "Error: set GEMINI_API_KEY environment variable or add to .env file\n"
            "Get your free key at: https://aistudio.google.com/apikey"
        )

MODEL = 'gemini-3.5-flash-lite'   # Fast, free, 500 RPD, 15 RPM, great vision
MAX_FRAMES_PER_LECTURE = 10       # Max frames to send per lecture
WORKERS = 3                       # Conservative for free tier (15 RPM limit)
RETRY_COUNT = 3
RATE_LIMIT_DELAY = 5.0            # Seconds between API calls (15 RPM → safe at ~12 RPM)
# ─────────────────────────────────────────────────────────────────────────────

print_lock = threading.Lock()

# ── Prompt for vision model ───────────────────────────────────────────────────
VISION_PROMPT = """You are analyzing screenshots from a Machine Learning lecture video (CampusX "100 Days of ML" course by Nitish).

For each screenshot, extract ALL visible content in this format:

## Frame {frame_number} ({timestamp})

**Text on screen:**
(Copy any visible text, headings, bullet points exactly as written)

**Mathematical formulas:**
(Write out any formulas in LaTeX notation, e.g., $\\theta = \\theta - \\alpha \\nabla J(\\theta)$)
(Use $$ for display equations)

**Diagrams/Visualizations:**
(Describe any diagrams, graphs, plots, flowcharts, or visual structures)

**Code (if any):**
(Copy any code snippets visible on screen)

---

IMPORTANT RULES:
- Be PRECISE with mathematical notation — this is the primary purpose.
- If you see handwritten formulas on a whiteboard, transcribe them exactly.
- For diagrams, describe the structure (nodes, arrows, labels) so it can be recreated.
- If a frame shows the same content as a previous frame with minor changes, note "Similar to Frame X, with addition of: ..."
- If a frame is just the instructor's face with no educational content, write "No educational content visible."
- Keep descriptions concise but complete. Focus on WHAT IS WRITTEN/DRAWN.

Here are the lecture frames:"""
# ─────────────────────────────────────────────────────────────────────────────


def load_manifest():
    return json.loads(MANIFEST.read_text())


def get_frames_dir(lec_num: int) -> Path | None:
    """Find the frames directory for a lecture number."""
    for dirname in [str(lec_num), f'{lec_num:02d}', f'{lec_num:03d}']:
        path = FRAMES_DIR / dirname
        if path.is_dir():
            return path
    return None


def get_frame_files(lec_num: int, max_frames: int = MAX_FRAMES_PER_LECTURE) -> list[dict]:
    """Get evenly-spaced frame files for a lecture."""
    frames_dir = get_frames_dir(lec_num)
    if not frames_dir:
        return []

    # Get all jpg/png files sorted by frame number
    files = sorted(
        [f for f in frames_dir.iterdir() if f.suffix in ('.jpg', '.png')],
        key=lambda f: int(''.join(filter(str.isdigit, f.stem)) or '0')
    )

    if not files:
        return []

    # Select evenly spaced frames
    if len(files) <= max_frames:
        selected = files
    else:
        step = len(files) / max_frames
        selected = [files[int(i * step)] for i in range(max_frames)]

    result = []
    for f in selected:
        # Extract timestamp from filename (frame_120.jpg → 120 seconds → 2:00)
        num = int(''.join(filter(str.isdigit, f.stem)) or '0')
        minutes, seconds = divmod(num, 60)
        timestamp = f'{minutes}:{seconds:02d}'
        result.append({
            'path': f,
            'filename': f.name,
            'timestamp': timestamp,
            'frame_num': num,
        })

    return result


def process_lecture(lecture: dict, client: genai.Client, force: bool = False, max_frames: int = MAX_FRAMES_PER_LECTURE):
    """Process all frames for a single lecture. Returns (num, status, message)."""
    num = lecture['num']
    title = lecture['title']
    out_path = HERE / f'lec-{num}.frames.txt'

    # Skip if already exists
    if not force and out_path.exists() and out_path.stat().st_size > 200:
        return (num, 'skip', f'Already exists ({out_path.stat().st_size:,} bytes)')

    # Get frames
    frames = get_frame_files(num, max_frames)
    if not frames:
        return (num, 'skip', 'No frames available')

    # Rate limiting
    time.sleep(RATE_LIMIT_DELAY)

    # Build the request with images
    parts = [
        f"LECTURE #{num}: {title}\n\n{VISION_PROMPT}\n\n"
        f"({len(frames)} frames from this lecture)\n"
    ]

    # Add each frame as an image
    image_parts = []
    for i, frame in enumerate(frames, 1):
        image_parts.append(f"\n### Frame {i} (timestamp: {frame['timestamp']}, file: {frame['filename']})\n")
        image_parts.append(frame['path'])  # Will be converted to image Part

    # Call Gemini with retry
    for attempt in range(1, RETRY_COUNT + 1):
        try:
            # Build content with interleaved text and images
            content_parts = [parts[0]]
            for item in image_parts:
                if isinstance(item, Path):
                    # Read and upload image
                    img_bytes = item.read_bytes()
                    content_parts.append(
                        types.Part.from_bytes(
                            data=img_bytes,
                            mime_type='image/jpeg',
                        )
                    )
                else:
                    content_parts.append(item)

            response = client.models.generate_content(
                model=MODEL,
                contents=content_parts,
                config=types.GenerateContentConfig(
                    temperature=0.2,        # Low temp for accurate transcription
                    max_output_tokens=4096,
                ),
            )

            result_text = response.text
            if not result_text or len(result_text) < 50:
                if attempt < RETRY_COUNT:
                    time.sleep(2 * attempt)
                    continue
                return (num, 'fail', 'Empty response from Gemini')

            # Save the frame descriptions
            header = (
                f"# Frame Descriptions for Lecture {num}: {title}\n"
                f"# Frames processed: {len(frames)}\n"
                f"# Generated by: Gemini Flash OCR\n"
                f"# Timestamp range: {frames[0]['timestamp']} - {frames[-1]['timestamp']}\n\n"
            )
            out_path.write_text(header + result_text, encoding='utf-8')

            word_count = len(result_text.split())
            return (num, 'ok', f'{len(frames)} frames → {word_count} words')

        except Exception as e:
            error_msg = str(e)
            if '429' in error_msg or 'quota' in error_msg.lower() or 'rate' in error_msg.lower():
                # Rate limited — wait longer (free tier recovers in ~60s)
                wait = 30 * attempt
                with print_lock:
                    print(f'  ⏳ Lec {num}: Rate limited, waiting {wait}s...')
                time.sleep(wait)
            elif attempt < RETRY_COUNT:
                time.sleep(3 * attempt)
            else:
                return (num, 'fail', f'Error: {error_msg[:100]}')

    return (num, 'fail', 'Max retries exceeded')


def main():
    force = '--force' in sys.argv
    workers = WORKERS
    max_frames = MAX_FRAMES_PER_LECTURE
    start_lec = 1
    end_lec = 999
    test_count = None

    for i, arg in enumerate(sys.argv):
        if arg == '--workers' and i + 1 < len(sys.argv):
            workers = int(sys.argv[i + 1])
        elif arg == '--max-frames' and i + 1 < len(sys.argv):
            max_frames = int(sys.argv[i + 1])
        elif arg == '--start' and i + 1 < len(sys.argv):
            start_lec = int(sys.argv[i + 1])
        elif arg == '--end' and i + 1 < len(sys.argv):
            end_lec = int(sys.argv[i + 1])
        elif arg == '--test' and i + 1 < len(sys.argv):
            test_count = int(sys.argv[i + 1])

    # Initialize Gemini client
    client = genai.Client(api_key=API_KEY)

    # Load manifest
    manifest = load_manifest()
    lectures = manifest['lectures']

    # Filter
    lectures = [l for l in lectures if start_lec <= l['num'] <= end_lec]
    if test_count:
        lectures = lectures[:test_count]

    # Only keep lectures that have frames
    lectures_with_frames = []
    for l in lectures:
        frames_dir = get_frames_dir(l['num'])
        if frames_dir:
            frame_count = len(list(frames_dir.glob('*.jpg')))
            if frame_count > 0:
                lectures_with_frames.append((l, frame_count))

    print(f'🔍 Gemini Flash OCR — Frame Description Generator')
    print(f'   Model: {MODEL} | Workers: {workers} | Max frames/lecture: {max_frames}')
    print(f'   Lectures with frames: {len(lectures_with_frames)}')
    total_frames = sum(fc for _, fc in lectures_with_frames)
    print(f'   Total frames to process: ~{min(total_frames, len(lectures_with_frames) * max_frames)}')
    est_cost = len(lectures_with_frames) * max_frames * 258 * 0.10 / 1_000_000  # rough input cost
    print(f'   Estimated cost: ~${est_cost:.3f} (very cheap)')
    print('─' * 70)

    results = {'ok': 0, 'skip': 0, 'fail': 0}
    failed = []
    t0 = time.time()

    with ThreadPoolExecutor(max_workers=workers) as executor:
        futures = {
            executor.submit(process_lecture, lec, client, force, max_frames): lec
            for lec, _ in lectures_with_frames
        }

        for future in as_completed(futures):
            num, status, msg = future.result()
            results[status] += 1

            icon = {'ok': '✓', 'skip': '⏭', 'fail': '✗'}[status]
            lec = futures[future]
            title_short = lec['title'][:42]

            with print_lock:
                print(f'  {icon} Lec {num:3d}: {title_short:<44} | {msg}')

            if status == 'fail':
                failed.append((num, lec['title'], msg))

    elapsed = time.time() - t0
    print('─' * 70)
    print(f'✅ Done in {elapsed:.0f}s: {results["ok"]} processed, {results["skip"]} skipped, {results["fail"]} failed')

    if failed:
        print(f'\n❌ Failed ({len(failed)}):')
        for num, title, msg in sorted(failed):
            print(f'   Lec {num}: {msg}')

    # Summary
    frame_files = list(HERE.glob('lec-*.frames.txt'))
    total_size = sum(f.stat().st_size for f in frame_files)
    print(f'\n📄 Frame description files: {len(frame_files)} ({total_size/1024:.0f} KB total)')
    print(f'   These will be automatically used by generate_notes.py')


if __name__ == '__main__':
    main()
