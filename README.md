# CampusX 100 Days of ML — Interactive Study Companion

An interactive, dark-mode glassmorphic web application built as a study companion for the **CampusX 100 Days of Machine Learning** YouTube course (134 lectures). It combines AI-generated study notes, video screenshots, revision cards, code snippets, and a decision wizard into one unified learning dashboard.

🚀 **Live App:** [https://goyashek.github.io/ml-cheat-sheet/](https://goyashek.github.io/ml-cheat-sheet/)

---

## ✨ Features

- **137 Concept Cards** — Each ML technique/concept has its own expandable card with 3 tabs
- **Rich Study Notes** — 219,000+ words of detailed notes with LaTeX math, Mermaid diagrams, and Python code (rendered via KaTeX + marked.js + Mermaid)
- **Quick Revision Cards** — 323 key formulas + 472 recall questions for each concept
- **Scikit-Learn Code** — Copy-ready Python snippets for every technique
- **Video Screenshot Gallery** — 1,642 whiteboard/slide frames captured from lectures
- **YouTube Links** — Direct links to the corresponding CampusX video for each concept
- **Decision Wizard** — Answer questions about your dataset to get preprocessing recommendations
- **Pipeline Diagnostic** — Score your ML setup against common traps (data leakage, model mismatch)
- **Reading Mode** — Focused, distraction-free mode for deep study sessions
- **Dark Mode Glassmorphism** — High-contrast, modern UI designed for long reading sessions
- **Fully Offline** — Works as a local desktop utility with optional local video/notebook links

---

## 🧠 How the Study Notes Were Created

The notes are **not manually written** — they were generated through a 3-step automated pipeline that combines YouTube transcripts, computer vision OCR, and LLM intelligence:

### Step 1: Transcript Download
- Downloaded transcripts for all 134 lectures from YouTube using `youtube-transcript-api`
- 131/134 succeeded (3 Naive Bayes lectures had no captions — handled via screenshots)
- Most transcripts are in Hindi (Hinglish auto-captions) with English ML terminology

### Step 2: Screenshot OCR (Gemini Flash)
- Extracted 10 evenly-spaced frames per lecture from the video screenshot gallery
- Sent 1,240 images to **Gemini 3.5 Flash Lite** (free tier) to extract:
  - Mathematical formulas (in LaTeX notation)
  - Whiteboard diagrams and flowcharts
  - Code snippets shown on slides
  - Table structures and data examples
- This gives DeepSeek the "ground truth" for mathematical notation

### Step 3: Notes Generation (DeepSeek V3)
- Sent **full transcripts + OCR descriptions** to DeepSeek Chat (128K context)
- 10 concurrent API calls for speed (~6 minutes for all 134 lectures)
- Each note follows a consistent structure:
  - The Big Picture → Core Concepts → Key Formulas → Intuition & Analogies → Worked Example → Pitfalls → Key Takeaways
- The 3 lectures without transcripts were generated using only screenshot OCR + context from neighboring lectures

### Quality Assurance
- Automated quality checks: structure validation, contamination detection, code block pairing, LaTeX verification
- All 134 lectures pass: zero contamination, zero broken rendering, minimum 1,100 words each
- Final output: `ml_notes.js` (1.5 MB, 219K+ words)

### Cost
| Step | Model | Cost | Time |
|------|-------|------|------|
| Transcripts | YouTube API | Free | 2 min |
| OCR | Gemini 3.5 Flash Lite (free tier) | Free | 10 min |
| Notes | DeepSeek Chat V3 | ~$0.40 | 6 min |
| **Total** | | **~$0.40** | **~18 min** |

---

## 🌐 Dynamic Resource Links

The app works both **online** and **locally**:

- **Online:** Video buttons link to YouTube, notebooks link to the CampusX GitHub repo
- **Locally (`file:///`):** Additional links appear for local video files and Jupyter notebooks

---

## 💻 Running Locally

```bash
# Clone
git clone https://github.com/goyashek/ml-cheat-sheet.git
cd ml-cheat-sheet

# Serve (recommended)
python3 -m http.server 8000
# Open http://localhost:8000

# Or just double-click index.html
```

**Optional — Configure local paths** (in `app.js`):
```javascript
const LOCAL_VIDEO_BASE = 'file:///path/to/your/downloaded/videos/';
const LOCAL_NOTEBOOK_BASE = 'file:///path/to/your/downloaded/notebooks/';
```

---

## 📂 Repository Structure

```
ml-cheat-sheet/
│
├── index.html              # Main app entry point
├── app.js                  # Core logic: tabs, rendering, search, wizard, reading mode (82KB)
├── style.css               # Dark-mode glassmorphism stylesheet (72KB)
├── ml_data.js              # 137 ML concepts: intuition, code, advantages, metadata (283KB)
├── ml_notes.js             # Full study notes for all concepts (1.5MB, 219K words)
├── ml_revision.js          # Quick revision cards: 323 formulas + 472 recall Qs (484KB)
├── README.md               # This file
├── .gitignore
├── .gitattributes
│
├── assets/
│   └── frames/             # 1,642 lecture video screenshots (471MB)
│       ├── 11/ ... 134/    # Per-lecture screenshot directories
│       └── manually_crafted/
│
└── _pipeline/              # Notes generation pipeline (reproducible)
    ├── README.md           # Pipeline documentation & run instructions
    ├── manifest.json       # Course metadata: 134 lectures with YouTube video IDs
    ├── prompt_header.txt   # System prompt template for DeepSeek
    ├── scripts/
    │   ├── download_transcripts.py   # Step 1: YouTube transcript downloader
    │   ├── ocr_frames.py             # Step 2: Gemini Flash vision OCR
    │   ├── generate_notes.py         # Step 3: DeepSeek notes generator
    │   ├── quality_check.py          # Validates structure & detects contamination
    │   ├── render_check.py           # Checks code blocks, LaTeX, Mermaid rendering
    │   ├── bundle_notes.py           # Bundles .notes.md → ml_notes.js
    │   ├── generate_revision_cards.mjs  # Generates revision card data
    │   └── verify.mjs                # Visual verification harness
    ├── transcripts/        # 131 raw YouTube transcripts [git-ignored, 6.6MB]
    ├── ocr_frames/         # 123 Gemini OCR descriptions [git-ignored, 848KB]
    └── notes/              # 134 generated markdown notes [git-ignored, 1.7MB]
```

### Key Files Explained

| File | What it contains | How it's used |
|------|-----------------|---------------|
| `ml_data.js` | 137 concept objects with `id`, `name`, `intuition`, `code`, `advantages`, `disadvantages`, `bestPractices`, `lectureNum` | Powers the concept cards, search, and filtering |
| `ml_notes.js` | Full markdown study notes keyed by concept slug | Rendered in the "Study Guide" tab via marked.js + KaTeX + Mermaid |
| `ml_revision.js` | Revision cards with `keyFormulas` (LaTeX) and `recallQuestions` (Q&A pairs) | Shown in "Summary & Insights" tab as quick-revision blocks |
| `manifest.json` | Course structure: lecture numbers, titles, YouTube video IDs | Used by pipeline scripts to download/process content |

---

## 🔄 Regenerating Notes

If you want to regenerate or improve the notes (e.g., for a different course):

```bash
cd _pipeline/scripts

# Step 1: Download transcripts
pip install youtube-transcript-api
python3 download_transcripts.py

# Step 2: OCR screenshots (free)
export GEMINI_API_KEY="your-key"    # Free at aistudio.google.com/apikey
python3 ocr_frames.py

# Step 3: Generate notes
export DEEPSEEK_API_KEY="sk-..."
python3 generate_notes.py --workers 10

# Quality checks
python3 quality_check.py
python3 render_check.py
```

The pipeline is designed to be **idempotent** — running it again skips already-processed items unless you pass `--force`.

---

## 🛠 Tech Stack

- **Frontend:** Vanilla HTML/CSS/JS (no framework — fast cold load)
- **Math Rendering:** [KaTeX](https://katex.org/) (fast LaTeX rendering)
- **Markdown:** [marked.js](https://marked.js.org/) (GFM support)
- **Diagrams:** [Mermaid](https://mermaid.js.org/) (flowcharts, sequence diagrams)
- **Icons:** [Lucide](https://lucide.dev/)
- **Notes Pipeline:** Python + Gemini Flash (OCR) + DeepSeek V3 (generation)

---

## 📊 Stats

| Metric | Value |
|--------|-------|
| Total concepts | 137 |
| Total lectures covered | 134 |
| Study notes words | 219,319 |
| Key formulas | 323 |
| Recall questions | 472 |
| Video screenshots | 1,642 |
| Python code snippets | 137 |
| Pipeline run cost | ~$0.40 |
| Pipeline run time | ~18 minutes |

---

*Made with ❤️ by [Abhishek Goyal](https://github.com/goyashek)*
