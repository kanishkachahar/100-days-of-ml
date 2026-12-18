#!/usr/bin/env python3
"""Quick quality check on all generated notes."""
import os, json, re

HERE = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(HERE, 'manifest.json')) as f:
    manifest = json.load(f)

issues = []
stats = {'total': 0, 'good': 0, 'warning': 0, 'bad': 0}

for lecture in manifest['lectures']:
    num = lecture['num']
    title = lecture['title']
    path = os.path.join(HERE, f'lec-{num}.notes.md')
    
    if not os.path.exists(path):
        issues.append((num, 'BAD', 'File does not exist'))
        stats['bad'] += 1
        continue
    
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    stats['total'] += 1
    words = len(content.split())
    problems = []
    
    # 1. Too short
    if words < 800:
        problems.append(f'TOO SHORT ({words} words)')
    
    # 2. Missing key structure
    if '## The Big Picture' not in content:
        problems.append('Missing "## The Big Picture"')
    if '## Core Concepts' not in content and '## Core' not in content:
        problems.append('Missing "## Core Concepts"')
    if '## Key Takeaways' not in content:
        problems.append('Missing "## Key Takeaways"')
    
    # 3. Contamination markers
    if 'Machine Learning technique introduced in Lecture' in content:
        problems.append('CONTAMINATED - old template')
    if 'I hope this helps' in content or 'Let me know if' in content:
        problems.append('CONTAMINATED - chatbot filler')
    if 'As an AI' in content or 'I cannot' in content:
        problems.append('CONTAMINATED - AI refusal')
    if 'Summary of Work' in content:
        problems.append('CONTAMINATED - meta commentary')
    
    # 4. Broken math (single symbols in $$)
    broken_math = re.findall(r'\$\$\s*[a-zA-Z_]{1,3}\s*\$\$', content)
    if len(broken_math) > 2:
        problems.append(f'Broken LaTeX: {len(broken_math)} single-symbol $$ blocks')
    
    # 5. Repetition check (same paragraph repeated)
    paragraphs = [p.strip() for p in content.split('\n\n') if len(p.strip()) > 100]
    seen = set()
    dupes = 0
    for p in paragraphs:
        if p in seen:
            dupes += 1
        seen.add(p)
    if dupes > 0:
        problems.append(f'Repeated paragraphs: {dupes}')
    
    # Categorize
    if problems:
        is_bad = any('CONTAMINATED' in p or 'TOO SHORT' in p for p in problems)
        severity = 'bad' if is_bad else 'warning'
        stats[severity] += 1
        issues.append((num, severity.upper(), '; '.join(problems)))
    else:
        stats['good'] += 1

# Print summary
print('=' * 70)
print(f'  QUALITY CHECK: {stats["total"]} lectures analyzed')
print(f'  GOOD: {stats["good"]}  |  WARNINGS: {stats["warning"]}  |  BAD: {stats["bad"]}')
print('=' * 70)

if issues:
    print(f'\nIssues found ({len(issues)}):')
    for num, severity, msg in sorted(issues):
        icon = 'X' if severity == 'BAD' else '!'
        lec = next(l for l in manifest['lectures'] if l['num'] == num)
        print(f'  [{icon}] Lec {num:3d}: {lec["title"][:40]:<42} | {msg}')
else:
    print('\nNo issues found! All notes pass quality checks.')

# Word count distribution
all_words = []
for lecture in manifest['lectures']:
    path = os.path.join(HERE, f'lec-{lecture["num"]}.notes.md')
    if os.path.exists(path):
        with open(path) as f:
            all_words.append(len(f.read().split()))

print(f'\nWord Count Distribution:')
print(f'   Min: {min(all_words)} | Max: {max(all_words)} | Avg: {sum(all_words)//len(all_words)}')
print(f'   < 1000 words: {sum(1 for w in all_words if w < 1000)}')
print(f'   1000-1500 words: {sum(1 for w in all_words if 1000 <= w < 1500)}')
print(f'   1500-2000 words: {sum(1 for w in all_words if 1500 <= w < 2000)}')
print(f'   > 2000 words: {sum(1 for w in all_words if w >= 2000)}')
