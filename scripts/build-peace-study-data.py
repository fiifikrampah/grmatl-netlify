#!/usr/bin/env python3
"""Build the 2027 PEACE Bible study web data from the study's Markdown source.

The Markdown in GRM_2027_PEACE/12_Bible_Study/src/ is the same source the PDFs are printed from, so the
web pages keep every field, list, bold label, memory verse and table exactly.

Usage:  python3 scripts/build-peace-study-data.py        (needs `pip install markdown`)
Writes: src/data/bible-study-2027/q1.json … q4.json and overview.json
"""
from __future__ import annotations
import html, json, re
from pathlib import Path
import markdown

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'GRM_2027_PEACE/12_Bible_Study/src'
OUT = ROOT / 'src/data/bible-study-2027'

FIELDS = {
    'Objective': 'objective', 'Scriptures': 'scriptures', 'Word Study': 'wordStudy', 'Teaching Points': 'teaching',
    'Discussion Questions': 'discussion', 'Reflection and Application': 'reflection', 'Going Deeper': 'deeper',
    'Memory Verse': 'memory', 'Prayer Points': 'prayer',
}


def md(text: str) -> str:
    return markdown.markdown(text.strip(), extensions=['tables', 'sane_lists', 'smarty'], output_format='html5')


def inline(text: str) -> str:
    """Markdown for a heading: no wrapping <p>."""
    return re.sub(r'^<p>(.*)</p>$', r'\1', md(text), flags=re.S)


def plain(text: str) -> str:
    return html.unescape(re.sub(r'<[^>]+>', '', inline(text)))


def slug(text: str) -> str:
    return re.sub(r'[^a-z0-9]+', '-', plain(text).lower().replace('’', '').replace("'", '')).strip('-')


def split(text: str, level: int):
    """Split on headings of exactly `level` hashes -> (preamble, [(title, body), ...])."""
    parts = re.split(rf'^{"#" * level} (.+)$', text, flags=re.M)
    return parts[0], [(parts[i].strip(), parts[i + 1]) for i in range(1, len(parts), 2)]


def sections(body: str, prefix: str):
    pre, secs = split(body, 2)
    return {'leadHtml': md(pre) if pre.strip() else '',
            'sections': [{'id': f'{prefix}-{slug(t)}', 'title': plain(t), 'titleHtml': inline(t), 'html': md(b)} for t, b in secs]}


def lesson(month_id: str, n: int, title: str, body: str):
    _, fields = split(body, 3)
    w = {'n': n, 'id': f'{month_id}-week-{n}', 'title': plain(title), 'titleHtml': inline(title)}
    for name, content in fields:
        m = re.match(r'Background Lens \((.+)\)', name)
        if m:
            w['backgroundLabel'] = m.group(1); w['background'] = md(content); continue
        key = FIELDS[name]
        if key == 'memory':
            mm = re.match(r'\s*\*\*(.+?)\s*\(NIV\):\*\*\s*"(.+)"\s*$', content.strip(), flags=re.S)
            assert mm, f'memory verse format: {month_id} week {n}'
            w['memory'] = {'ref': mm.group(1).strip(), 'text': inline(f'"{mm.group(2).strip()}"')}
        else:
            w[key] = md(content)
    missing = {'objective', 'scriptures', 'background', 'teaching', 'discussion', 'reflection', 'deeper', 'memory', 'prayer'} - set(w)
    assert not missing, (month_id, n, missing)
    return w


def month(path: Path):
    text = path.read_text()
    m = re.match(r'# Month (\d): (\w+) \| (.+)\n', text)
    num, name, theme = int(m.group(1)), m.group(2), m.group(3).strip()
    mid = name.lower()
    pre, secs = split(text[m.end():], 2)
    meta = dict(re.findall(r'^\*\*(Study Title|Monthly Scripture|Focus):\*\*\s*(.+)$', pre, flags=re.M))
    out = {'id': mid, 'num': num, 'name': name, 'theme': theme, 'studyTitle': plain(meta['Study Title']),
           'scripture': plain(meta['Monthly Scripture']), 'focus': inline(meta['Focus']), 'weeks': []}
    for title, body in secs:
        wk = re.match(r'Week (\d): (.+)', title)
        if wk: out['weeks'].append(lesson(mid, int(wk.group(1)), wk.group(2), body))
        elif title == 'How This Month Connects': out['connects'] = md(body)
        elif title == 'Four-Week Reading Plan': out['readingPlan'] = md(body)
        elif title == 'Optional Fifth Week': out['fifth'] = md(body)
        else: raise ValueError(f'unexpected section {title!r} in {path.name}')
    assert len(out['weeks']) == 4 and 'fifth' in out and 'connects' in out and 'readingPlan' in out, path.name
    return out


def quarter(q: int):
    intro = (SRC / f'q{q}_1_intro.md').read_text()
    _, parts = split(intro, 1)
    (t1, b1), (t2, b2) = parts
    assert t1 == 'Quarter Introduction' and t2.startswith('Character Deep Dive: ')
    concl = (SRC / f'q{q}_5_conclusion.md').read_text()
    _, [(t3, b3)] = split(concl, 1)
    return {
        'quarter': q,
        'introduction': {'id': 'introduction', 'title': t1, **sections(b1, 'introduction')},
        'character': {'id': 'character', 'title': t2, 'name': t2.split(': ', 1)[1], **sections(b2, 'character')},
        'months': [month(SRC / f'q{q}_{i}_month{i - 1}.md') for i in (2, 3, 4)],
        'conclusion': {'id': 'conclusion', 'title': t3, **sections(b3, 'conclusion')},
    }


def overview():
    text = (SRC / '00_overview.md').read_text()
    rows = re.findall(r'^\| (January|February|March|April|May|June|July|August|September|October|November|December) \| \*\*(.+?)\*\* \| (.+?) \| (.+?) \|$', text, flags=re.M)
    assert len(rows) == 12
    notice = re.search(r'^\*(Scripture quotations .+)\*$', text, flags=re.M).group(1)
    return {'months': [{'month': m, 'theme': t, 'connection': c, 'scripture': s} for m, t, c, s in rows], 'copyright': notice}


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for q in (1, 2, 3, 4):
        (OUT / f'q{q}.json').write_text(json.dumps(quarter(q), ensure_ascii=False, indent=1))
    (OUT / 'overview.json').write_text(json.dumps(overview(), ensure_ascii=False, indent=1))
    print('wrote', ', '.join(sorted(p.name for p in OUT.glob('*.json'))))
