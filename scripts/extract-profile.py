"""Extract original OOXML text and media without modifying the source file."""
from pathlib import Path
import json
import zipfile
import xml.etree.ElementTree as ET

BASE = Path(__file__).resolve().parents[1]
SOURCE = BASE / 'Nexgen Company profile 2026.docx'
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'a': 'http://schemas.openxmlformats.org/drawingml/2006/main', 'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}

def text(paragraph):
    return ''.join(t.text or '' for t in paragraph.findall('.//w:t', NS))

with zipfile.ZipFile(SOURCE) as archive:
    docs = BASE / 'docs'
    assets = BASE / 'frontend/public/images/profile'
    docs.mkdir(exist_ok=True)
    assets.mkdir(parents=True, exist_ok=True)
    root = ET.fromstring(archive.read('word/document.xml'))
    paragraphs = root.findall('.//w:p', NS)
    (docs / 'profile-extracted.txt').write_text('\n'.join(map(text, paragraphs)), encoding='utf-8')
    relationships = ET.fromstring(archive.read('word/_rels/document.xml.rels'))
    lookup = {r.attrib['Id']: r.attrib['Target'] for r in relationships}
    references = []
    for i, paragraph in enumerate(paragraphs):
        for blip in paragraph.findall('.//a:blip', NS):
            rid = blip.attrib.get('{' + NS['r'] + '}embed')
            references.append({'asset': lookup.get(rid), 'nearby_text': [text(p) for p in paragraphs[max(0, i-2):i+4]]})
    (docs / 'asset-provenance.json').write_text(json.dumps(references, indent=2, ensure_ascii=False), encoding='utf-8')
    count = 0
    for name in archive.namelist():
        if name.startswith('word/media/'):
            (assets / Path(name).name).write_bytes(archive.read(name))
            count += 1
    print(f'Extracted {len(paragraphs)} paragraphs, {count} media files, {len(references)} image references.')
