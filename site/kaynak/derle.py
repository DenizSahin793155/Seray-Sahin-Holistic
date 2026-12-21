#!/usr/bin/env python3
# Siteyi derler: kaynak/ -> index.html + site.js
import pathlib
k=pathlib.Path(__file__).parent; s=k.parent
js='{\nconst WA="https://wa.me/905425406842";\n'+(k/'T.js').read_text()+(k/'ek.js').read_text()+(k/'ek2.js').read_text()+(k/'mantik.js').read_text()+'}\n'
(s/'site.js').write_text(js)
(s/'index.html').write_text((k/'sablon.html').read_text())
print('ok')
