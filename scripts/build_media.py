"""Rebuild the Studio frame cache from bundled GIFs. Requires Pillow with WebP."""
import base64
import io
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]

def encode(frame):
    stream = io.BytesIO()
    frame.save(stream, 'WEBP', lossless=True, method=2)
    return 'data:image/webp;base64,' + base64.b64encode(stream.getvalue()).decode()

def frames(path):
    with Image.open(path) as gif:
        result = []
        palette = gif.getpalette()[:768]
        palette += [0] * (768 - len(palette))
        for i in range(gif.n_frames):
            gif.seek(i)
            if gif.disposal_method not in (0, 1):
                raise ValueError(f'Unsupported frame disposal in {path}')
            frame = gif.convert('RGB')
            area = gif.dispose_extent
            result.append([area[:2], encode(frame.crop(area))] if i else encode(frame))
        return [gif.info['duration'], None, result, palette]

if __name__ == '__main__':
    paths = [ROOT / 'examples' / (n+'.gif') for n in ('aarhus','milan','london','paris')]
    paths += [ROOT / 'assets' / (n+'.gif') for n in ('minimal','editorial','blueprint','pixel','horizon')]
    media = [frames(p) for p in paths]
    flow = (ROOT / 'assets/agent-flow.svg').read_text(encoding='utf-8')
    js = 'const data=' + json.dumps(media) + ';\nconst flowSvg=' + json.dumps(flow) + ';\n'
    (ROOT / 'studio/media.js').write_text(js,encoding='utf-8')
