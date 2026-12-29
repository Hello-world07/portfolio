"""Optimize user-provided project screenshots. Requires ImageMagick.
Usage: python3 scripts/prepare-project-images.py [Desktop directory]
Only processed, stripped WebP output is written into the repository.
Redaction boxes use the visually reviewed 450x1000 phone preview coordinates.
"""
import json
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
desktop = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else Path.home() / 'Desktop'
report = []
def convert(source, destination, boxes=(), phone=False):
    dimensions = subprocess.check_output(['magick', 'identify', '-format', '%w %h', str(source)], text=True)
    width, height = map(int, dimensions.split())
    args = ['magick', str(source)]
    for x, y, w, h in boxes:
        # Large blur radius relative to the original text; coordinates include margins.
        geometry = f'{round(w*width/450)}x{round(h*height/1000)}+{round(x*width/450)}+{round(y*height/1000)}'
        args += ['-region', geometry, '-blur', '0x28', '+region']
    if not phone:
        # Remove the supplied desktop browser toolbar before adding the UI browser frame.
        args += ['-gravity', 'North', '-chop', '0x180']
    args += ['-resize', 'x900>' if phone else '1600x>', '-strip', '-quality', '82', str(destination)]
    destination.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(args, check=True)
    report.append({'file': str(destination.relative_to(root)), 'source': source.name, 'redactedRegions': len(boxes), 'bytes': destination.stat().st_size})

for name, second in [('home','20'),('about','28'),('menu','37'),('gallery','44'),('contact','51')]:
    convert(desktop / f'Screenshot 2026-12-29 at 10.23.{second}.png', root / f'src/assets/projects/aranyam/{name}.webp')

shots = [
    ('home', '10.54.14', [(65, 897, 200, 28)]),
    ('emis', '10.54.23', [(25, 320, 220, 27), (25, 365, 200, 27), (18, 703, 235, 43), (18, 805, 230, 43)]),
    ('money', '10.54.30', [(20, 456, 240, 27), (22, 488, 33, 32), (20, 607, 235, 29), (22, 640, 33, 30), (20, 710, 235, 29), (22, 744, 33, 32), (20, 812, 235, 29), (22, 847, 33, 32)]),
    ('bills', '10.54.52', []),
    ('ask-ai', '10.54.57', [(24, 393, 390, 27), (43, 449, 210, 27), (24, 661, 280, 27)]),
    ('actions', '10.55.06', []),
    ('new-emi', '10.55.12', [(25, 320, 220, 27), (25, 365, 200, 27), (16, 805, 420, 41)]),
]
for name, time, boxes in shots:
    source = desktop / 'images' / f'Pasted 29-12-2026 at {time}.heic'
    convert(source, root / f'src/assets/projects/fynara/{name}.webp', boxes, phone=True)
print(json.dumps(report, indent=2))
