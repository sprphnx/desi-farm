"""Build a portable offline copy with embedded images and sounds."""
from base64 import b64encode
from pathlib import Path
import json
import re

root = Path(__file__).resolve().parents[1]
game = root / 'games/anda-pakdo'
output = root / 'exports/Anda-Pakdo.html'


def embed(path):
    kind = 'image/webp' if path.suffix == '.webp' else 'audio/wav' if path.suffix == '.wav' else 'audio/mpeg'
    return f'data:{kind};base64,' + b64encode(path.read_bytes()).decode()


html = (game / 'index.html').read_text()
html = html.replace('<link rel="icon" href="../../assets/icons/sprout.svg">', '')


html = re.sub(r'<link rel="preload" [^>]+>', '', html)
html = html.replace('assets/images/farm.webp', embed(game / 'assets/images/farm.webp'))
loading = (root / 'shared/loading.css').read_text()
html = html.replace('<link rel="stylesheet" href="../../shared/loading.css">', '<style>'+loading+'</style>')


def inline_script(match):
    path = game / match[1]
    if path.name == 'game.js':
        return match[0]
    source = path.read_text()
    if path.name == 'share.js':
        source = (root / 'shared/vendor/qrcode.js').read_text() + '\n' + source
        source = source.replace('../../assets/images/farm.webp', embed(root / 'assets/images/farm.webp'))
    return '<script>'+source+'</script>'


html = re.sub(r'<script src="([^"]+)"></script>', inline_script, html)
css = (game / 'css/game.css').read_text()
css = re.sub(r'\.\./assets/images/[a-z]+\.webp', lambda m: embed(game / 'css' / m[0]), css)
js = (game / 'js/game.js').read_text()
js = re.sub(r'assets/(images|sprites)/[a-z]+\.webp', lambda m: embed(game / m[0]), js)
sounds = {path.stem: embed(path) for base in (root, game)
          for path in sorted((base / 'assets/sounds').glob('*')) if path.suffix in ('.mp3', '.wav')}
start = js.index('const soundURLs=')
end = js.index('const effects=', start)
js = js[:start] + 'const soundURLs=' + json.dumps(sounds) + ';\n' + js[end:]
html = html.replace('<link rel="stylesheet" href="css/game.css">', '<style>'+css+'</style>')
html = html.replace('<script src="js/game.js"></script>', '<script>'+js+'</script>')
output.parent.mkdir(exist_ok=True)
output.write_text(html)
