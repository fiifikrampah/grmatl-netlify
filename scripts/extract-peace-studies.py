#!/usr/bin/env python3
"""Extract the supplied quarterly studies into readable website data.

Usage: python3 scripts/extract-peace-studies.py /path/to/Bible-Study-Plan
Requires Poppler's pdftohtml; source PDFs are not modified.
"""
from __future__ import annotations
import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'src/data/bible-study-2027'
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
YEARLY_COLS = [106, 184, 307, 404, 736]
MONTHLY_COLS = [106, 186, 316, 640]

def clean(text: str) -> str:
    for old, new in [('', 'fi'), ('', 'fl'), ('ﬀ', 'ff'), ('ﬁ', 'fi'), ('ﬂ', 'fl'), ('ﬃ', 'ffi'), ('ﬄ', 'ffl')]:
        text = text.replace(old, new)
    return text.replace('\u00ad', '')

def spaced(text: str) -> str:
    if re.search(r'\b(?:[A-Za-z] ){3,}', text):
        text = re.sub(r'(?<=\S) (?=\S)', '', text)
    return re.sub(r'\s+', ' ', text).strip()

def append_line(existing: str, new: str) -> str:
    if not existing:
        return new.strip()
    if existing.endswith(('–', '—')) and re.match(r'^\d', new):
        return existing + new.strip()
    if existing.endswith('-') and re.match(r'^[a-z]', new):
        return existing + new.strip()
    return existing.rstrip() + ' ' + new.strip()

def coalesce(elements: list[dict]) -> str:
    """Join text fragments in one cell in their PDF reading order."""
    result = ''
    line = ''
    prev_top = None
    prev_right = None
    for e in elements:
        text = e['text']
        if not text.strip():
            continue
        if prev_top is not None and abs(e['top'] - prev_top) <= 3 and e['left'] >= (prev_right or 0) - 4:
            gap = e['left'] - (prev_right or 0)
            if gap > 3 and line and not line.endswith(' ') and not text.startswith((' ', ',', '.', ';', ':', ')', '”')):
                line += ' '
            line += text
        else:
            result = append_line(result, line)
            line = text
        prev_top, prev_right = e['top'], e['left'] + e['width']
    return spaced(append_line(result, line))

def coalesce_words(words: list[dict]) -> str:
    lines = []
    for word in words:
        if lines and abs(word['top'] - lines[-1][0]) <= 3:
            lines[-1][1].append(word)
        else:
            lines.append((word['top'], [word]))
    result = ''
    for _, line in lines:
        text = ' '.join(word['text'] for word in sorted(line, key=lambda w: w['left']))
        result = append_line(result, text)
    return result.strip()

def get_elements(page: ET.Element, fonts: dict) -> list[dict]:
    els = []
    for el in page.findall('text'):
        top = int(el.get('top', '0')); left = int(el.get('left', '0'))
        if top < 65 or top > 1110:
            continue
        text = clean(''.join(el.itertext()))
        if not text.strip():
            continue
        font = fonts[el.get('font')]
        els.append({'top': top, 'left': left, 'width': int(el.get('width', '0')), 'text': text,
                    'size': int(font['size']), 'family': font['family'], 'color': font['color'],
                    'bold': el.find('b') is not None})
    return els

def find_tables(q: int, page_no: int, els: list[dict]) -> list[tuple]:
    tables = []
    if page_no == 3:
        return [(365, 1110, YEARLY_COLS, 'year')]
    if page_no == 4:
        return [(90, 320, YEARLY_COLS, 'year'), (350, 800, MONTHLY_COLS, 'months')]
    if page_no == 5:
        header = next((e for e in els if e['text'].strip() == 'Month' and e['color'] == '#fbf4e6'), None)
        if header:
            top = header['top']
            heads = [e for e in els if e['color'] == '#fbf4e6' and abs(e['top'] - top) <= 3]
            cols = sorted(set(e['left'] for e in heads))
            month_els = [e for e in els if e['left'] < 150 and e['text'].strip() in MONTHS and e['top'] > top]
            if len(cols) >= 3 and len(month_els) == 3:
                last = max(e['top'] for e in month_els)
                after = [e['top'] for e in els if e['left'] < 100 and e['top'] > last + 15]
                bottom = min(after) - 1 if after else last + 70
                tables.append((top - 5, bottom, cols, 'months'))
    if page_no in (8, 9):
        white = [e for e in els if e['color'] == '#fbf4e6' and 'Cinzel' in e['family']]
        # The narrative map begins on page 8 and continues on page 9.
        if white:
            top = min(e['top'] for e in white)
            heads = [e for e in white if e['top'] <= top + 40]
            cols = sorted(set(e['left'] for e in heads))
            if len(cols) >= 3:
                # Wrapped header cells share the same left edge.
                cols = [c for i, c in enumerate(cols) if i == 0 or c - cols[i-1] > 8]
                header_bottom = max(e['top'] for e in heads)
                after = [e['top'] for e in els if e['left'] < 100 and e['top'] > header_bottom + 30]
                bottom = min(after) - 1 if after else 1110
                tables.append((top - 5, bottom, cols, 'narrative'))
    return tables

def make_table(els: list[dict], words: list[dict], cols: list[int], kind: str, top: int, bottom: int) -> dict:
    white = [e for e in els if e['color'] in ('#fbf4e6', '#ffffff') and 'Cinzel' in e['family']]
    def col_index(e: dict) -> int:
        return max((i for i, start in enumerate(cols) if e['left'] >= start - 3), default=0)
    headers = []
    for i in range(len(cols)):
        headers.append(coalesce([e for e in white if col_index(e) == i]))
    if kind == 'year':
        headers = ['Quarter', 'Theme', 'Character', 'Why This Fits', 'Core Scripture']
    elif kind == 'months' and len(cols) == 4 and not all(headers):
        headers = ['Month', 'Our month of…', 'Connection to Peace', 'Supporting Scripture']
    body = [e for e in els if e not in white]
    if kind == 'year':
        starts = sorted(set(e['top'] for e in body if e['left'] < 150 and re.fullmatch(r'Q[1-4]', e['text'].strip())))
    elif kind == 'months':
        starts = sorted(set(e['top'] for e in body if e['left'] < 150 and e['text'].strip() in MONTHS))
    else:
        candidates = sorted(set(e['top'] for e in body if e['left'] < cols[1] - 5 and any(abs(other['top'] - e['top']) <= 2 and other['left'] >= cols[1] - 3 for other in body)))
        # A row can wrap in both the first and second columns; a new row has extra spacing.
        starts = [value for i, value in enumerate(candidates) if i == 0 or value - candidates[i-1] > 25]
    rows = []
    table_words = [w for w in words if top <= w['top'] <= bottom]
    for i, start in enumerate(starts):
        end = starts[i + 1] if i + 1 < len(starts) else 9999
        # Word-level positions keep text in the correct cell when Poppler merges adjacent columns.
        row = [coalesce_words([w for w in table_words if start - 3 <= w['top'] < end - 3 and col_index(w) == col]) for col in range(len(cols))]
        if any(row): rows.append(row)
    # Keep unexpected text visible rather than silently dropping it.
    unmatched = [e for e in body if not starts or e['top'] < starts[0]]
    return {'type': 'table', 'headers': headers, 'rows': rows, 'unmatched': coalesce(unmatched)}

def is_heading(e: dict) -> bool:
    return 'Cinzel' in e['family'] and e['color'] in ('#1c4a52', '#997431', '#e3c27d', '#fbf4e6')

def clean_line(line: dict) -> dict:
    line['text'] = spaced(line['text'])
    return line

def make_lines(elements: list[dict]) -> list[dict]:
    lines = []
    for e in elements:
        if 'ZapfDingbats' in e['family']:
            continue
        same_baseline = lines and (abs(e['top'] - lines[-1]['top']) <= 3 or (e['text'].strip() == '→' and abs(e['top'] - lines[-1]['top']) <= 8))
        if same_baseline and e['left'] >= lines[-1]['right'] - 4:
            prev = lines[-1]
            gap = e['left'] - prev['right']
            if gap > 3 and prev['text'] and not prev['text'].endswith(' ') and not e['text'].startswith((' ', ',', '.', ';', ':', ')', '”')):
                prev['text'] += ' '
            prev['text'] += e['text']
            prev['right'] = max(prev['right'], e['left'] + e['width'])
            prev['bold'] = prev['bold'] and e['bold']
        else:
            lines.append({'text': e['text'], 'top': e['top'], 'left': e['left'], 'right': e['left'] + e['width'],
                          'heading': is_heading(e), 'size': e['size'], 'color': e['color'], 'bold': e['bold'], 'family': e['family']})
    return [clean_line(line) for line in lines if line['text'].strip()]

def lines_to_blocks(lines: list[dict]) -> list[dict]:
    result = []
    current = None
    prev = None
    for line in lines:
        text = line['text']
        heading = line['heading'] and ('Cinzel' in line['family'])
        if heading:
            if current: result.append(current); current = None
            if (result and result[-1]['type'] == 'heading' and prev and prev['heading']
                    and line['color'] == prev['color'] and line['size'] == prev['size']
                    and 0 < line['top'] - prev['top'] < 38):
                result[-1]['text'] = append_line(result[-1]['text'], text)
                prev = line
                continue
            result.append({'type': 'heading', 'text': text, 'level': 'label' if line['color'] in ('#997431', '#e3c27d') else 'section'})
            prev = line
            continue
        is_numbered = bool(re.match(r'^\d{1,2}[.)]\s', text))
        is_star = text.startswith(('✦', '•', '●', '▪'))
        new = current is None or prev is None or prev['heading'] or line['top'] - prev['top'] > 26 or line['top'] < prev['top'] or is_numbered or is_star
        if not new and line['left'] >= 112 and prev['left'] < 112 and not re.match(r'^\d{1,2}[.)]\s', prev['text']):
            new = True
        if new:
            if current: result.append(current)
            current = {'type': 'item' if (line['left'] >= 112 or is_numbered or is_star) else 'paragraph', 'text': text}
        else:
            current['text'] = append_line(current['text'], text)
        prev = line
    if current: result.append(current)
    return result

def build(q: int, source: Path) -> dict:
    pdf = source / f'GRM_2027_Peace_Bible_Study_Q{q}.pdf'
    xml = subprocess.check_output(['pdftohtml', '-xml', '-hidden', '-i', '-stdout', str(pdf)])
    root = ET.fromstring(xml)
    bbox = subprocess.check_output(['pdftotext', '-bbox', str(pdf), '-'])
    bbox_root = ET.fromstring(bbox)
    bbox_pages = [el for el in bbox_root.iter() if el.tag.endswith('}page')]
    fonts = {el.get('id'): dict(el.attrib) for el in root.iter('fontspec')}
    blocks = []
    month = None
    for page in root.iter('page'):
        n = int(page.get('number'))
        # Covers and contents are represented by the web page title and navigation.
        if n < 3: continue
        page_start = len(blocks)
        els = get_elements(page, fonts)
        words = []
        for word in bbox_pages[n - 1]:
            if not word.tag.endswith('}word'):
                continue
            left, right = float(word.get('xMin')) * 1.5, float(word.get('xMax')) * 1.5
            words.append({'top': round(float(word.get('yMin')) * 1.5), 'left': round(left), 'width': round(right - left), 'text': clean(word.text or '')})
        tables = find_tables(q, n, els)
        for top, bottom, cols, kind in tables:
            table_elements = [e for e in els if top <= e['top'] <= bottom]
            table = make_table(table_elements, words, cols, kind, top, bottom)
            if table['rows']:
                # Insert tables into the text stream by vertical position.
                first_index = next(i for i, e in enumerate(els) if top <= e['top'] <= bottom)
                els = [e for e in els if not (top <= e['top'] <= bottom)]
                els.insert(first_index, {'table': table, 'top': top})
        run = []
        def flush():
            nonlocal run
            if run:
                blocks.extend(lines_to_blocks(make_lines(run)))
                run = []
        for el in els:
            if 'table' in el:
                flush(); blocks.append(el['table'])
            else:
                run.append(el)
        flush()
        if page_start and page_start < len(blocks):
            previous, first = blocks[page_start - 1], blocks[page_start]
            if (previous['type'] in ('paragraph', 'item') and first['type'] in ('paragraph', 'item')
                    and not re.search(r'[.!?:;”]$', previous['text'])
                    and (re.match(r'^[a-z]', first['text']) or (previous['text'].endswith(('–', '-')) and re.match(r'^\d', first['text'])))):
                previous['text'] = append_line(previous['text'], first['text'])
                del blocks[page_start]
    # Attach stable in-page anchors for the three monthly sections and their lessons.
    for block in blocks:
        if block['type'] != 'heading': continue
        text = block['text']
        match = re.match(r'^(January|February|March|April|May|June|July|August|September|October|November|December)\s*\|', text, re.I)
        if match:
            month = match.group(1).lower()
            block['id'] = month
        elif month and re.fullmatch(r'Week\s+[1-4]', text, re.I):
            block['id'] = f"{month}-week-{text.split()[-1]}"
        elif text.startswith('Quarter Introduction'):
            block['id'] = 'introduction'
        elif text.startswith('Character Deep Dive'):
            block['id'] = 'character'
        elif text.startswith('Quarter Conclusion'):
            block['id'] = 'conclusion'
    return {'quarter': q, 'pageCount': len(list(root.iter('page'))), 'blocks': blocks}

if __name__ == '__main__':
    source = Path(sys.argv[1])
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for quarter in range(1, 5):
        data = build(quarter, source)
        output = OUTPUT / f'q{quarter}.json'
        output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f"Q{quarter}: {data['pageCount']} PDF pages, {len(data['blocks'])} blocks, {sum(b['type']=='table' for b in data['blocks'])} tables, {sum('id' in b and '-week-' in b['id'] for b in data['blocks'])} week anchors")
