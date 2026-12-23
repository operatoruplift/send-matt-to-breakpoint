"""Builds the scenes of both films: shared CSS, Lucide icons, X and Telegram glyphs.

  src/c*.html          -> film/compositions/          the 78-second reel
  upright/src/u*.html  -> upright/film/compositions/  the 32-second upright version, which also gets the reel's libraries
                                                      and its globe, redrawn for a tall page with cues of its own

Usage: python3 build/assemble.py [reel|upright]     (default: both)
"""
import re, glob, os, shutil, sys
R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '')
LUCIDE = R + 'node_modules/lucide-static/icons/'
GLYPH = {
  'x': 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z',
  'tg': 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
}
def icon(name, size, cls):
    raw = open(LUCIDE + name + '.svg').read()
    inner = raw[raw.index('>', raw.index('<svg')) + 1: raw.rindex('</svg>')]
    inner = re.sub(r'<!--.*?-->', '', inner, flags=re.S).strip()
    return (f'<svg class="ic {cls}" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            f'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{inner}</svg>')
def glyph(name, size):
    return f'<svg class="gl" width="{size}" height="{size}" viewBox="0 0 24 24"><path fill="currentColor" d="{GLYPH[name]}"/></svg>'
def scenes(src, out, *css):
    base = ''.join(open(R + f).read() for f in css)
    os.makedirs(R + out, exist_ok=True)
    for path in sorted(glob.glob(R + src)):
        s = open(path).read().replace('{{BASECSS}}', base)
        s = re.sub(r'\{\{ICON:([\w-]+):(\d+):([\w-]*)\}\}', lambda m: icon(m.group(1), m.group(2), m.group(3)), s)
        s = re.sub(r'\{\{GLYPH:(\w+):(\d+)\}\}', lambda m: glyph(m.group(1), m.group(2)), s)
        open(R + out + os.path.basename(path), 'w').write(s)
        print('wrote', out + os.path.basename(path))

def upright_world():
    s = open(R + 'film/compositions/world.html').read()
    a, b = s.index('        // ---------- c0 '), s.index('        tl.eventCallback("onUpdate"')
    s = s[:a] + open(R + 'upright/src/_world.js').read() + s[b:]
    for old, new, times in [
        ('width: 1920px; height: 1080px', 'width: 1080px; height: 1920px', 3),
        ('width=1920, height=1080', 'width=1080, height=1920', 1),
        ('data-width="1920" data-height="1080"', 'data-width="1080" data-height="1920"', 1),
        ('data-duration="77.7"', 'data-duration="32.2667"', 2),
        ('c.width = 1920; c.height = 1080;', 'c.width = 1080; c.height = 1920;', 1),
        ('const W = 1920, H = 1080;', 'const W = 1080, H = 1920;', 1),
        ('vec2(160. + fi * 400., -160.)', 'vec2(60. + fi * 240., -160.)', 1),   # five beams across a narrower page
    ]:
        assert s.count(old) == times, (old, s.count(old))
        s = s.replace(old, new)
    open(R + 'upright/film/compositions/world.html', 'w').write(s)
    print('wrote upright/film/compositions/world.html')

which = sys.argv[1] if len(sys.argv) > 1 else 'both'
if which in ('reel', 'both'):
    scenes('src/c*.html', 'film/compositions/', 'src/_base.css')
if which in ('upright', 'both'):
    scenes('upright/src/u*.html', 'upright/film/compositions/', 'src/_base.css', 'upright/src/_base.css')
    upright_world()
    os.makedirs(R + 'upright/film/lib', exist_ok=True)
    for name in os.listdir(R + 'film/lib'):
        shutil.copy(R + 'film/lib/' + name, R + 'upright/film/lib/' + name)
