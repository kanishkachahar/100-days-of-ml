#!/usr/bin/env python3
"""Check notes for rendering issues in the web app."""
import os, re, json

ROOT = '/Users/abhigoyal/Documents/Acadss/Data Science/vibe-coded/ml-cheat-sheet'

with open(os.path.join(ROOT, 'ml_notes.js'), 'r') as f:
    content = f.read()

match = re.search(r'const ML_NOTES = (\{.*\});', content, re.DOTALL)
notes = json.loads(match.group(1))

print(f'Checking {len(notes)} notes for rendering issues...\n')

issues = []

for key, md in notes.items():
    problems = []
    
    # 1. Unclosed code blocks (odd number of ```)
    code_count = md.count('```')
    if code_count % 2 != 0:
        problems.append(f'Unclosed code block ({code_count} triple-backticks)')
    
    # 2. Unclosed mermaid
    mermaid_count = md.count('```mermaid')
    mermaid_closed = len(re.findall(r'```mermaid[\s\S]*?```', md))
    if mermaid_count != mermaid_closed:
        problems.append('Unclosed mermaid block')
    
    # 3. Empty sections
    empty = re.findall(r'##[^\n]+\n\n##', md)
    if empty:
        problems.append(f'{len(empty)} empty section(s)')
    
    # 4. Unescaped pipe in tables breaking layout
    # (This is fine in GFM markdown, skip)
    
    # 5. Dollar sign issues - unmatched inline math
    # Remove code blocks first
    no_code = re.sub(r'```[\s\S]*?```', '', md)
    no_code = re.sub(r'`[^`\n]+?`', '', no_code)
    # Count lone $ (not part of $$)
    stripped = re.sub(r'\$\$[\s\S]*?\$\$', '', no_code)
    dollar_count = stripped.count('$')
    if dollar_count % 2 != 0:
        problems.append(f'Odd number of $ signs ({dollar_count}) - possible broken inline math')
    
    if problems:
        issues.append((key, problems))

if issues:
    print(f'Found issues in {len(issues)} notes:')
    for key, probs in issues:
        print(f'  [{key}]: {"; ".join(probs)}')
else:
    print('✅ No rendering issues found!')

# Stats
total_code = sum(md.count('```') for md in notes.values()) // 2
total_mermaid = sum(md.count('```mermaid') for md in notes.values())
total_tables = sum(1 for md in notes.values() if '|---|' in md)
total_math = sum(md.count('$') for md in notes.values())

print(f'\n📊 Rendering stats:')
print(f'   Code blocks: {total_code}')
print(f'   Mermaid diagrams: {total_mermaid}')
print(f'   Tables: {total_tables}')
print(f'   Math expressions ($ count): {total_math}')
print(f'   Avg note size: {sum(len(md) for md in notes.values()) // len(notes)} chars')
