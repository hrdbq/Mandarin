import re
old = open('/home/claude/belajar-hsk.html', encoding='utf-8').read()
css = re.search(r'<style>(.*?)</style>', old, re.S).group(1)
js = re.search(r'<script>(.*)</script>', old, re.S).group(1)
data = js[js.index('const VOCAB='):js.index('const CHARS=')]
nada = js[js.index('function tonePath'):js.index('/* ---------- router')]
extra = open('extra.css', encoding='utf-8').read()
files = ['d1', 'd2', 'd3', 'e1', 'e2', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'g1', 'g2', 'g3', 'h1', 'h2', 'g4', 'g5']
d = ''.join(open(f + '.js', encoding='utf-8').read() for f in files)
app = open('app1.js', encoding='utf-8').read() + open('app2.js', encoding='utf-8').read().replace('%%NADA%%', nada)
head = '''<title>Belajar HSK</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;700&family=Source+Sans+3:wght@400;600;700&display=swap">
<style>''' + css + extra + '''</style>
'''
nav = [('beranda', '始', 'Beranda', ''), ('pengenalan', '引', 'Pengenalan', 'nada, pinyin, tulis'),
       ('hsk1', '一', 'HSK 1', '300 kata'), ('hsk2', '二', 'HSK 2', '198 entri'),
       ('hsk3', '三', 'HSK 3', '499 entri'), ('hsk4', '四', 'HSK 4', '487 entri')]
side = ''.join('<a href="#%s" data-r="%s"><span class="g" aria-hidden="true">%s</span><span>%s<small>%s</small></span></a>' % (h, h, g, t, s) for h, g, t, s in nav)
bot = ''.join('<a href="#%s" data-r="%s"><span class="g" aria-hidden="true">%s</span>%s</a>' % (h, h, g, t) for h, g, t, s in [n for n in nav if n[0] != 'beranda'])
body = '''<div class="app"><aside class="side"><a class="brand" href="#beranda"><span class="brand-hz" aria-hidden="true">汉</span><span>Belajar HSK</span></a><nav aria-label="Menu utama">''' + side + '''</nav><span class="count" id="count2"></span></aside><div style="min-width:0"><header class="top"><div class="wrap bar"><a class="brand" href="#beranda"><span class="brand-hz" aria-hidden="true">汉</span><span>Belajar HSK</span></a><span class="count" id="count"></span></div></header><main class="wrap" id="view"></main></div></div><nav class="bottom" aria-label="Menu utama"><div class="in">''' + bot + '''</div></nav>
'''
script = '<script>' + d + "(function(){'use strict';\n" + data + app + '\n})();</script>'
open('/home/claude/belajar-hsk-v2.html', 'w', encoding='utf-8').write(head + body + script)
open('/tmp/claude-0/-home-claude/b95c5460-81ae-5f0e-bd6d-c6b581adb005/scratchpad/v2.js', 'w', encoding='utf-8').write(d + "(function(){'use strict';\n" + data + app + '\n})();')
