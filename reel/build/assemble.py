"""Builds the scenes: src/c*.html -> film/compositions/*.html (shared CSS, Lucide icons, X and Telegram glyphs)."""
import re, glob, os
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
os.makedirs(R + 'film/compositions', exist_ok=True)
for src in sorted(glob.glob(R + 'src/c*.html')):
    s = open(src).read()
    s = s.replace('{{BASECSS}}', open(R + 'src/_base.css').read())
    s = re.sub(r'\{\{ICON:([\w-]+):(\d+):([\w-]*)\}\}', lambda m: icon(m.group(1), m.group(2), m.group(3)), s)
    s = re.sub(r'\{\{GLYPH:(\w+):(\d+)\}\}', lambda m: glyph(m.group(1), m.group(2)), s)
    open(R + 'film/compositions/' + os.path.basename(src), 'w').write(s)
    print('wrote', os.path.basename(src))
