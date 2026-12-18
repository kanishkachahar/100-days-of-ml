#!/usr/bin/env python3
"""
download_transcripts.py — Download YouTube transcripts for all 134 CampusX ML lectures.

Usage:
    python3 download_transcripts.py           # Download all missing transcripts
    python3 download_transcripts.py --force   # Re-download all (overwrite existing)
    python3 download_transcripts.py --test 5  # Download only first 5 for testing

Requirements:
    pip install youtube-transcript-api

Transcripts are saved as: lec-{num}.txt (e.g., lec-1.txt, lec-134.txt)
Each file contains the full transcript text (timestamps stripped for LLM consumption).
"""

import os
import sys
import json
import time
import threading
from concurrent.futures import ThreadPoolExecutor, as_completed
from youtube_transcript_api import YouTubeTranscriptApi

HERE = os.path.dirname(os.path.abspath(__file__))
MANIFEST = os.path.join(HERE, 'manifest.json')

# ── Config ────────────────────────────────────────────────────────────────────
WORKERS = 10          # concurrent downloads
RETRY_COUNT = 3       # retries per video on failure
RETRY_DELAY = 2       # seconds between retries
# Preferred transcript languages (most CampusX videos have en-IN manual captions)
LANG_PRIORITY = ['en-IN', 'hi', 'en']
# ─────────────────────────────────────────────────────────────────────────────

print_lock = threading.Lock()


def load_manifest():
    with open(MANIFEST) as f:
        return json.load(f)


def get_transcript_path(lec_num):
    return os.path.join(HERE, f'lec-{lec_num}.txt')


def download_one(lecture, force=False):
    """Download transcript for a single lecture. Returns (num, status, message)."""
    num = lecture['num']
    video_id = lecture['videoId']
    out_path = get_transcript_path(num)

    # Skip if already exists and not forcing
    if not force and os.path.exists(out_path) and os.path.getsize(out_path) > 100:
        return (num, 'skip', f'Already exists ({os.path.getsize(out_path)} bytes)')

    api = YouTubeTranscriptApi()

    for attempt in range(1, RETRY_COUNT + 1):
        try:
            transcript_data = None

            # Strategy 1: Try direct fetch with preferred languages
            try:
                transcript_data = api.fetch(video_id, languages=LANG_PRIORITY)
            except Exception:
                pass

            # Strategy 2: List transcripts and pick the best available
            if transcript_data is None:
                try:
                    transcript_list = api.list(video_id)
                    available = list(transcript_list)
                    if available:
                        # Prefer manually created, then generated
                        manual = [t for t in available if not t.is_generated]
                        generated = [t for t in available if t.is_generated]
                        chosen = (manual or generated)[0] if (manual or generated) else None

                        if chosen:
                            # Try translating to English if needed
                            if chosen.language_code not in ['en', 'en-IN', 'hi']:
                                try:
                                    chosen = chosen.translate('en')
                                except Exception:
                                    pass
                            transcript_data = chosen.fetch()
                except Exception:
                    pass

            # Strategy 3: Try English translation from any available transcript
            if transcript_data is None:
                try:
                    transcript_list = api.list(video_id)
                    available = list(transcript_list)
                    for t in available:
                        if t.is_translatable:
                            try:
                                translated = t.translate('en')
                                transcript_data = translated.fetch()
                                break
                            except Exception:
                                continue
                except Exception:
                    pass

            if transcript_data is None:
                if attempt < RETRY_COUNT:
                    time.sleep(RETRY_DELAY * attempt)
                    continue
                return (num, 'fail', f'No transcript available for {video_id}')

            # Extract text from snippets
            snippets = list(transcript_data)
            full_text = '\n'.join(s.text for s in snippets)

            # Save transcript
            with open(out_path, 'w', encoding='utf-8') as f:
                f.write(full_text)

            size = os.path.getsize(out_path)
            word_count = len(full_text.split())
            return (num, 'ok', f'{size:,} bytes, ~{word_count:,} words')

        except Exception as e:
            if attempt < RETRY_COUNT:
                time.sleep(RETRY_DELAY * attempt)
            else:
                error_msg = str(e).split('\n')[0][:100]
                return (num, 'fail', f'Error: {error_msg}')

    return (num, 'fail', 'Unknown error')


def main():
    force = '--force' in sys.argv
    test_count = None

    for i, arg in enumerate(sys.argv):
        if arg == '--test' and i + 1 < len(sys.argv):
            test_count = int(sys.argv[i + 1])

    manifest = load_manifest()
    lectures = manifest['lectures']

    if test_count:
        lectures = lectures[:test_count]

    print(f'📥 Downloading transcripts for {len(lectures)} lectures')
    print(f'   Workers: {WORKERS} | Force: {force}')
    print(f'   Output dir: {HERE}/lec-*.txt')
    print(f'   Language priority: {LANG_PRIORITY}')
    print('─' * 70)

    results = {'ok': 0, 'skip': 0, 'fail': 0}
    failed = []

    with ThreadPoolExecutor(max_workers=WORKERS) as executor:
        futures = {
            executor.submit(download_one, lec, force): lec
            for lec in lectures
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

    print('─' * 70)
    print(f'✅ Done: {results["ok"]} downloaded, {results["skip"]} skipped, {results["fail"]} failed')
    print(f'   Total transcripts available: {results["ok"] + results["skip"]}')

    if failed:
        print(f'\n❌ Failed lectures ({len(failed)}):')
        for num, title, msg in sorted(failed):
            print(f'   Lec {num}: {title[:50]} — {msg}')
        print(f'\n💡 Tip: Some videos may have transcripts disabled. You can try again later with --force')


if __name__ == '__main__':
    main()
