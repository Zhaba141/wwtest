"""python scripts/import_ml.py path/to/ML-Test-300.docx (requires python-docx)."""
import hashlib
import json
import re
import sys
from pathlib import Path

from docx import Document

source = Path(sys.argv[1])
questions, answers = {}, {}
section = ''
for p in Document(source).paragraphs:
    s, style = p.text, p.style.name
    if style.startswith('Heading'):
        section = re.sub(r'^\d+\. ', '', s)
    elif style == 'Question':
        number, title = s.split('. ', 1)
        n = int(number)
        if n in questions or not title.strip():
            raise ValueError(s)
        questions[n] = dict(id=n, section=section, text=title, options=[])
    elif style == 'Option':
        letter, label = s.split(') ', 1)
        options = questions[n]['options']
        if not label.strip() or letter != 'АБВГД'[len(options)]:
            raise ValueError((n,s))
        options.append(dict(id=f'{n}-{len(options)+1}', text=label))
    elif style == 'Answer':
        number, key = s.split('. ', 1)
        if int(number) in answers:
            raise ValueError(s)
        answers[int(number)] = key

if list(questions) != list(range(1,301)) or questions.keys() != answers.keys():
    raise ValueError('Expected question and key IDs 1..300')

errors = []
for n,q in questions.items():
    opts, key = q['options'], answers[n]
    matches = []
    for letter,opt in zip('АБВГД',opts):
        # В трёх строках ключа нет конечной точки, имеющейся у варианта.
        text = opt["text"].removesuffix(".") if n in (6, 30, 33) else opt["text"]
        prefix = f"{letter}) {text} — "
        if key.startswith(prefix) and key[len(prefix):].strip():
            matches.append((opt['id'], key[len(prefix):]))
    if len(matches)!=1 or len({o['text'] for o in opts})!=len(opts) or len(opts)!=(5 if n<=71 else 4):
        errors.append((n, key, opts))
    else:
        q['correctId'], q['explanation'] = matches[0]
if errors:
    raise ValueError(errors)
Path('public/data/ml/questions.json').write_text(json.dumps(list(questions.values()),ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print(len(questions),sum(len(q['options']) for q in questions.values()),hashlib.sha256(source.read_bytes()).hexdigest())
