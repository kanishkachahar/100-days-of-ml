# Notes Generation Pipeline

This folder contains the automated pipeline for generating high-quality ML study notes from the CampusX "100 Days of Machine Learning" YouTube course.

## Directory Structure

```
_pipeline/
├── scripts/               # All pipeline scripts
│   ├── download_transcripts.py   # Step 1: Download YT transcripts (131/134)
│   ├── ocr_frames.py             # Step 2: Extract formulas from screenshots via Gemini
│   ├── generate_notes.py         # Step 3: Generate notes via DeepSeek + transcripts + OCR
│   ├── quality_check.py          # Validates note structure & quality
│   ├── render_check.py           # Checks for rendering issues (code blocks, LaTeX)
│   ├── bundle_notes.py           # Bundles notes into ml_notes.js
│   ├── generate_revision_cards.mjs  # Generates revision/flashcard data
│   └── verify.mjs                # Visual verification harness
├── transcripts/           # Raw YouTube transcripts (lec-1.txt ... lec-134.txt)
├── ocr_frames/            # Gemini-extracted frame descriptions (lec-1.frames.txt ...)
├── notes/                 # Generated markdown notes (lec-1.notes.md ... lec-134.notes.md)
├── manifest.json          # Course metadata (134 lectures with videoIds)
└── prompt_header.txt      # System prompt template for DeepSeek
```

## How to Run

### Prerequisites
```bash
pip install youtube-transcript-api google-genai
```

### Step 1: Download Transcripts
```bash
cd scripts
python3 download_transcripts.py          # Downloads all missing
python3 download_transcripts.py --force  # Re-download all
```

### Step 2: OCR Screenshots (Free via Gemini)
```bash
export GEMINI_API_KEY="your-key"   # Free at aistudio.google.com/apikey
python3 ocr_frames.py             # ~10 min, uses Gemini 3.5 Flash Lite
```

### Step 3: Generate Notes (DeepSeek)
```bash
export DEEPSEEK_API_KEY="sk-..."
python3 generate_notes.py --workers 10   # ~6 min, ~$0.40 for all 134
```

### Quality Checks
```bash
python3 quality_check.py     # Structure & contamination check
python3 render_check.py      # Code blocks, LaTeX, Mermaid rendering
```

## Cost Summary
| Step | Model | Cost | Time |
|------|-------|------|------|
| Transcripts | YouTube API | $0.00 | 2 min |
| OCR | Gemini 3.5 Flash Lite (free tier) | $0.00 | 10 min |
| Notes | DeepSeek Chat V3 | ~$0.40 | 6 min |
| **Total** | | **~$0.40** | **~18 min** |

## Output
The final `ml_notes.js` in the repo root is what the web app loads. It's keyed by concept slug (matching `ML_DB` item IDs in `ml_data.js`).
