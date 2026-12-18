import json, glob, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")

notes = {}
note_files = sorted(glob.glob(os.path.join(HERE, "*.notes.md")))

for fp in note_files:
    key = os.path.basename(fp).replace(".notes.md", "")
    with open(fp, "r", encoding="utf-8") as f:
        text = f.read().strip()
    if text:
        notes[key] = text

target_file = os.path.join(ROOT, "ml_notes.js")
js_content = f"// CampusX ML Companion — Full Study Notes (Markdown + LaTeX + Mermaid)\nconst ML_NOTES = {json.dumps(notes, indent=2, ensure_ascii=False)};\n"

with open(target_file, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Bundled {len(notes)} notes into {target_file} ({os.path.getsize(target_file)} bytes)")
