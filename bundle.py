"""Build a portable offline copy with embedded images and sounds."""
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent / "games" / "anda-pakdo")
from base64 import b64encode
import re

def embed(name):
    kind = 'image/png' if name.endswith('.png') else 'audio/mpeg'
    return f'data:{kind};base64,' + b64encode(Path(name).read_bytes()).decode()

html = Path('index.html').read_text()
html = html.replace('<link rel="icon" href="../../sprout.svg">', "")
html = html.replace('<script src="../../farm-audio.js"></script>', '<script>'+Path('../../farm-audio.js').read_text()+'</script>')
css = Path('game.css').read_text()
js = Path('game.js').read_text()
js = js.replace("new Audio('sounds/'+name+'.mp3')", "new Audio((" + str({
    key:embed(f'sounds/{key}.mp3') for key in 'theme courtyard hen goldLay goldCatch catch crack tap record'.split()
}) + ")[name])")
html = html.replace('<link rel="stylesheet" href="game.css">', '<style>'+css+'</style>')
html = html.replace('<script src="game.js"></script>', '<script>'+js+'</script>')
html = re.sub(r'(art|concepts)/[a-z]+\.png',lambda m:embed(m[0]),html)
Path('../../Anda-Pakdo.html').write_text(html)
