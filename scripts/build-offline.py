"""Build a portable offline copy with embedded images and sounds."""
from base64 import b64encode
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
game = root / 'games/anda-pakdo'
output = root / 'exports/Anda-Pakdo.html'


def embed(path):
    kind = 'image/png' if path.suffix == '.png' else 'audio/mpeg'
    return f'data:{kind};base64,' + b64encode(path.read_bytes()).decode()


html = (game / 'index.html').read_text()
html = html.replace('<link rel="icon" href="../../assets/icons/sprout.svg">', '')
audio = (root / 'shared/js/audio.js').read_text()
html = html.replace('<script src="../../shared/js/audio.js"></script>', '<script>'+audio+'</script>')
css = (game / 'css/game.css').read_text()
css = re.sub(r'\.\./assets/images/[a-z]+\.png', lambda m: embed(game / 'css' / m[0]), css)
js = (game / 'js/game.js').read_text()
js = re.sub(r'assets/(images|sprites)/[a-z]+\.png', lambda m: embed(game / m[0]), js)
sounds = {path.stem: embed(path) for base in (root, game)
          for path in sorted((base / 'assets/sounds').glob('*.mp3'))}
source = "new Audio((['theme','courtyard'].includes(name)?'../../assets/sounds/':'assets/sounds/')+name+'.mp3')"
if source not in js:
    raise ValueError('Game audio source changed. Check offline packaging.')
js = js.replace(source, 'new Audio((' + str(sounds) + ')[name])')
html = html.replace('<link rel="stylesheet" href="css/game.css">', '<style>'+css+'</style>')
html = html.replace('<script src="js/game.js"></script>', '<script>'+js+'</script>')
output.parent.mkdir(exist_ok=True)
output.write_text(html)
