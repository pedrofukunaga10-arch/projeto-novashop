from pathlib import Path
import cairosvg

ASSETS = Path(__file__).parent.parent / 'assets'
OUT = ASSETS / 'thumbs'
OUT.mkdir(parents=True, exist_ok=True)

svgs = list(ASSETS.glob('*.svg'))
if not svgs:
    print('No SVGs found in', ASSETS)

for svg in svgs:
    name = svg.stem
    out_png = OUT / f'{name}.png'
    try:
        cairosvg.svg2png(url=str(svg), write_to=str(out_png), output_width=800)
        print('Wrote', out_png)
    except Exception as e:
        print('FAILED', svg, e)
