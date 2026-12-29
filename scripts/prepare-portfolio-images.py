"""Optimize the eight supplied Portfolio Website screenshots without cropping.
Usage: python3 scripts/prepare-portfolio-images.py [Desktop directory]
Requires ImageMagick. Original files are left untouched.
"""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
desktop = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else Path.home() / 'Desktop'
destination = root / 'src/assets/projects/portfolio'
destination.mkdir(parents=True, exist_ok=True)
shots = [
    ('cli', '11.13.15'),
    ('home', '11.13.28'),
    ('skills', '11.13.37'),
    ('projects-featured', '11.13.46'),
    ('projects-grid', '11.13.53'),
    ('certificates', '11.14.06'),
    ('certificates-more', '11.14.14'),
    ('contact', '11.14.22'),
]
for name, time in shots:
    source = desktop / f'Screenshot 2026-12-29 at {time}.png'
    output = destination / f'{name}.webp'
    subprocess.run(['magick', str(source), '-resize', '1600x>', '-strip', '-quality', '82', str(output)], check=True)
    dimensions = subprocess.check_output(['magick', 'identify', '-format', '%wx%h', str(output)], text=True)
    print(f'{output.name}: {dimensions}, {output.stat().st_size:,} bytes')
