"""Импорт сборника Java. Запуск: python scripts/import_java.py Java-Exam-60.docx"""
import json
import re
import sys
from pathlib import Path

from docx import Document


def require(ok, message):
    if not ok:
        raise ValueError(message)


def parse(path):
    rows = [p.text for p in Document(path).paragraphs if p.text.strip()]
    split = rows.index('Ответы и объяснения')
    questions = []
    section = 'Основные вопросы'
    letters = 'АБВГ'
    for line in rows[2:split]:
        if line == 'Дополнительные вопросы':
            require(len(questions) == 25, 'Граница разделов изменилась')
            section = line
        elif match := re.fullmatch(r'(\d+)\. (.+)', line):
            number = int(match[1])
            require(number == len(questions) + 1, f'Нарушена нумерация у № {number}')
            q = dict(id=number, section=section, text=match[2], options=[])
            questions.append(q)
        elif match := re.fullmatch(r'([АБВГ])\. (.+)', line):
            i = len(q['options'])
            require(i < 4 and letters[i] == match[1], f'№ {number}: порядок вариантов')
            q['options'].append(dict(id=f'{number}-{i + 1}', text=match[2]))
        else:
            require(not q['options'] and 'code' not in q, f'№ {number}: лишний абзац')
            q['code'] = line

    keys = rows[split + 1:]
    require(len(questions) == len(keys) == 60, 'Ожидалось 60 вопросов и 60 ответов')
    require(len({(q['text'], q.get('code')) for q in questions}) == 60, 'Повтор вопроса')
    for q, key in zip(questions, keys):
        number = q['id']
        options = q['options']
        require(len(options) == len({o['text'] for o in options}) == 4,
                f'№ {number}: нужны четыре разных варианта')
        match = re.fullmatch(r'(\d+)\. ([АБВГ])\. (.+?) — (.+)', key)
        require(match and int(match[1]) == number, f'№ {number}: нарушен порядок ключа')
        answer = options[letters.index(match[2])]
        require(answer['text'] == match[3], f'№ {number}: текст и буква ключа расходятся')
        q.update(correctId=answer['id'], explanation=match[4])
    return questions


if __name__ == '__main__':
    bank = parse(sys.argv[1])
    out = Path(__file__).resolve().parents[1] / 'public/data/java/questions.json'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{len(bank)} вопросов проверено. С кодом: {sum("code" in q for q in bank)}')
