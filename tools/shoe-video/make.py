"""Make Jack's shoe-trick video: original drawings, a voice reading each step, captions.
Frames are SVG rendered with cairosvg and piped to ffmpeg. Narration comes from espeak-ng (mbrola us1).
Usage: python3 -I make.py OUTDIR"""
import math, os, subprocess, sys, wave
import cairosvg

OUT = sys.argv[1]
W, H, FPS = 1280, 720, 24
N = 220                         # points per lace when resampled
S, TX, TY = 2.0, 240, -62     # local 400x330 drawing -> screen

BL = 'M160 205 C175 200,190 195,200 190'
OR = 'M240 205 C225 200,210 195,200 190'
STATES = {
 'A': {'blue': 'M160 205 C120 215,80 240,62 290', 'orange': 'M240 205 C280 215,320 240,338 290'},
 'B': {'orange': 'M240 205 C210 180,160 140,100 95', 'blue': 'M160 205 C190 180,240 140,300 95'},
 'C': {'orange': OR + ' C185 170,140 130,90 105', 'blue': BL + ' C215 170,260 130,310 105'},
 'D': {'orange': OR + ' C175 160,110 120,105 90 C100 60,150 60,165 120 C170 150,162 185,160 205', 'blue': BL + ' C215 170,260 130,310 105'},
 'E': {'orange': OR + ' C175 160,110 120,105 90 C100 60,150 60,165 120 C170 150,162 185,160 205',
       'blue': BL + ' C225 160,290 120,295 90 C300 60,250 60,235 120 C230 150,238 185,240 205'},
 'F': {'orange': OR + ' C205 150,235 85,268 78 C300 72,285 115,215 150 C185 172,165 190,160 205',
       'blue': BL + ' C195 150,165 85,132 78 C100 72,115 115,185 150 C215 172,235 190,240 205'},
 'G': {'orange': OR + ' C205 150,235 85,268 78 C300 72,285 115,215 150 C185 172,165 190,160 205',
       'blue': BL + ' C180 215,150 255,128 244 C104 232,150 200,200 196 C220 200,235 200,240 205'},
 'H': {'orange': OR + ' C170 175,110 150,104 176 C98 205,168 200,190 194 C175 197,165 200,160 205',
       'blue': BL + ' C230 175,290 150,296 176 C302 205,232 200,210 194 C225 197,235 200,240 205'},
 'I': {'orange': OR + ' C170 175,110 150,104 176 C98 205,168 200,194 192 C180 215,150 250,125 275',
       'blue': BL + ' C230 175,290 150,296 176 C302 205,232 200,206 192 C220 215,250 250,275 275'},
}
# (from, to, which lace is on top, knot?, hands [(lace, fraction)], spoken, caption, badge)
STEPS = [
 ('A', 'A', 'blue', False, [], "Hi Jack! Here is a cool trick that makes the loops easy.", "Jack's Shoe Trick", 'title'),
 ('A', 'B', 'blue', False, [('blue', 1)], "First, cross the laces to make an X.", "Cross the laces to make an X.", 1),
 ('B', 'C', 'blue', True, [('blue', 1)], "Tuck one lace under the X, and pull it tight.", "Tuck one lace under the X and pull tight.", 2),
 ('C', 'D', 'blue', True, [('orange', 1)], "Here's the trick! Poke the tip of the orange lace into the hole on its side. Now it's a loop!", "The trick: poke the orange tip into its hole. A loop!", 3),
 ('D', 'E', 'blue', True, [('blue', 1)], "Now poke the blue tip into the hole on its side. Two loops, and no pinching!", "Poke the blue tip into its hole. Two loops!", 4),
 ('E', 'F', 'blue', True, [('blue', .45)], "Cross the two loops to make an X.", "Cross the two loops to make an X.", 5),
 ('F', 'G', 'blue', True, [('blue', .42)], "Tuck one loop under, and through the hole, just like before.", "Tuck one loop under and through the hole.", 6),
 ('G', 'H', 'blue', True, [('orange', .32), ('blue', .32)], "Pull both loops tight.", "Pull both loops tight.", 7),
 ('H', 'I', 'blue', True, [('orange', 1), ('blue', 1)], "Now pop the tips out of the holes. Ta-da! A bow!", "Pop the tips out of the holes. Ta-da!", 8),
 ('I', 'I', 'blue', True, [], "You did it, Jack! Now try it on your real shoe.", "You did it, Jack!", 'end'),
]

def parse(d):
    t = d.replace(',', ' ').replace('M', ' M ').replace('C', ' C ').split()
    pts, segs, i, cur = [], [], 0, None
    while i < len(t):
        if t[i] == 'M': cur = (float(t[i+1]), float(t[i+2])); i += 3
        elif t[i] == 'C':
            i += 1
            while i < len(t) and t[i] not in 'MC':
                p = [float(x) for x in t[i:i+6]]; segs.append((cur, (p[0], p[1]), (p[2], p[3]), (p[4], p[5]))); cur = (p[4], p[5]); i += 6
    return segs

def sample(d, n=N):
    dense = []
    for (a, b, c, e) in parse(d):
        for k in range(60):
            t = k / 60; u = 1 - t
            dense.append((u*u*u*a[0] + 3*u*u*t*b[0] + 3*u*t*t*c[0] + t*t*t*e[0], u*u*u*a[1] + 3*u*u*t*b[1] + 3*u*t*t*c[1] + t*t*t*e[1]))
    dense.append(parse(d)[-1][3])
    cum = [0]
    for p, q in zip(dense, dense[1:]): cum.append(cum[-1] + math.dist(p, q))
    out, j = [], 0
    for k in range(n):
        s = cum[-1] * k / (n - 1)
        while j < len(cum) - 2 and cum[j+1] < s: j += 1
        seg = cum[j+1] - cum[j] or 1; f = (s - cum[j]) / seg
        out.append((dense[j][0] + (dense[j+1][0] - dense[j][0]) * f, dense[j][1] + (dense[j+1][1] - dense[j][1]) * f))
    return out

SAMP = {k: {c: sample(d) for c, d in v.items()} for k, v in STATES.items()}
def ease(t): return 0 if t <= 0 else 1 if t >= 1 else (2*t*t if t < .5 else 1 - (-2*t + 2)**2 / 2)
def lerp(a, b, t): return [(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t) for p, q in zip(a, b)]
def pl(pts): return ' '.join('%.1f,%.1f' % p for p in pts)

SHOE = ('<path d="M92 340 L92 236 Q92 186 150 182 L250 182 Q308 186 308 236 L308 340 Z" fill="#ffffff" stroke="#9aa9bb" stroke-width="4"/>'
        '<rect x="170" y="168" width="60" height="180" rx="22" fill="#e8eef4" stroke="#9aa9bb" stroke-width="3"/>' +
        ''.join('<path d="%s" stroke="#1d2b45" stroke-width="14" stroke-linecap="round"/><path d="%s" stroke="#c9d3de" stroke-width="8" stroke-linecap="round"/>' % (d, d)
                for d in ['M160 285 L240 245', 'M240 285 L160 245', 'M160 245 L240 205', 'M240 245 L160 205']) +
        ''.join('<circle cx="%d" cy="%d" r="9" fill="#1d2b45"/>' % (x, y) for x in (160, 240) for y in (245, 285)))
COL = {'blue': '#2f63c9', 'orange': '#e07a2e'}

def lace(pts, c):
    return ('<polyline points="%s" fill="none" stroke="#1d2b45" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>'
            '<polyline points="%s" fill="none" stroke="%s" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'
            '<circle cx="%.1f" cy="%.1f" r="8" fill="#1d2b45"/>') % (pl(pts), pl(pts), COL[c], pts[-1][0], pts[-1][1])

def hand(x, y, flip=False):   # a simple pointing hand, fingertip at (x, y)
    sx = -1 if flip else 1
    return ('<g transform="translate(%.1f %.1f) scale(%d 1)" stroke="#8a5a3c" stroke-width="2.5" fill="#f6cfa8">'
            '<rect x="-6" y="-2" width="13" height="38" rx="6.5" transform="rotate(-28)"/>'
            '<path d="M8 30 Q2 52 18 64 Q40 76 54 60 Q64 46 56 30 Q50 20 36 24 L22 26 Q14 22 8 30 Z"/>'
            '<ellipse cx="4" cy="44" rx="7" ry="11" transform="rotate(-40 4 44)"/></g>') % (x + 3*sx, y + 2, sx)

def wrap(text, n=44):
    words, lines, cur = text.split(), [], ''
    for w in words:
        if len(cur) + len(w) + 1 > n and cur: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    lines.append(cur); return lines

def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace("'", '&#39;')

def frame(step, t, dur):
    fa, fb, top, knot, hands, _, cap, badge = step
    m = ease((t - .35) / 2.2) if fa != fb else 1
    ls = {c: lerp(SAMP[fa][c], SAMP[fb][c], m) for c in ('orange', 'blue')}
    order = [c for c in ('orange', 'blue') if c != top] + [top]
    g = SHOE + ''.join(lace(ls[c], c) for c in order)
    g += ''.join('<circle cx="%d" cy="205" r="10" fill="#1d2b45"/>' % x for x in (160, 240))   # top holes over the lace ends
    if knot: g += '<ellipse cx="200" cy="190" rx="15" ry="10" fill="#7d5aa6" stroke="#1d2b45" stroke-width="3"/>'
    show = 0 < t - .2 and m < 1 or (fa != fb and t < 2.9)
    for i, (c, f) in enumerate(hands if show else []):
        p = ls[c][min(N - 1, int(f * (N - 1)))]
        g += hand(p[0], p[1], flip=(len(hands) == 2 and i == 0))
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">' % (W, H, W, H),
           '<rect width="%d" height="%d" fill="#eaf4f6"/>' % (W, H),
           '<rect width="%d" height="16" fill="#e07a2e"/>' % W,
           '<g transform="translate(%d %d) scale(%.2f)">%s</g>' % (TX, TY, S, g)]
    if badge == 'end' and t > .4:
        for (x, y, r) in [(250, 120, 26), (1030, 140, 22), (190, 330, 18), (1090, 360, 26), (330, 470, 16), (960, 470, 18)]:
            k = min(1, (t - .4) * 2)
            svg.append('<polygon points="%s" fill="#f2b544" stroke="#c98a12" stroke-width="3"/>' %
                       ' '.join('%.1f,%.1f' % (x + r*k*(1 if j % 2 == 0 else .45)*math.sin(j*math.pi/5), y - r*k*(1 if j % 2 == 0 else .45)*math.cos(j*math.pi/5)) for j in range(10)))
    if isinstance(badge, int):
        svg.append('<circle cx="80" cy="84" r="46" fill="#2f63c9"/><text x="80" y="102" font-family="DejaVu Sans" font-weight="bold" font-size="50" fill="#fff" text-anchor="middle">%d</text>' % badge)
        svg.append('<text x="80" y="160" font-family="DejaVu Sans" font-weight="bold" font-size="22" fill="#5d6b82" text-anchor="middle">STEP</text>')
    lines = wrap(cap, 30 if badge in ('title', 'end') else 44)
    big = badge in ('title', 'end')
    fs = 68 if big else 44
    ph = 40 + fs * 1.25 * len(lines)
    y0 = H - 24 - ph
    svg.append('<rect x="40" y="%.0f" width="%d" height="%.0f" rx="28" fill="#fffaf0" stroke="#cfdce3" stroke-width="3"/>' % (y0, W - 80, ph))
    for i, ln in enumerate(lines):
        svg.append('<text x="%d" y="%.0f" font-family="DejaVu Sans" font-weight="bold" font-size="%d" fill="#1d2b45" text-anchor="middle">%s</text>' %
                   (W // 2, y0 + 20 + fs * 1.05 + i * fs * 1.25, fs, esc(ln)))
    svg.append('</svg>')
    return ''.join(svg).encode()

def say(text, path):
    subprocess.run(['espeak-ng', '-v', 'mb-us1', '-s', '128', '-p', '55', '-w', path, text], check=True)
    with wave.open(path) as w: return w.getnframes() / w.getframerate(), w.getframerate(), w.getnchannels(), w.getsampwidth()

os.makedirs(OUT, exist_ok=True)
durs, pcm, fmt = [], b'', None
for i, st in enumerate(STEPS):
    p = os.path.join(OUT, 'n%d.wav' % i)
    d, rate, ch, sw = say(st[5], p); fmt = (rate, ch, sw)
    lead = .3
    total = max(lead + d + .9, 3.4 if st[0] != st[1] else 2.6)
    if i == len(STEPS) - 1: total += 1.2
    nfr = round(total * FPS); durs.append(nfr)
    with wave.open(p) as w: data = w.readframes(w.getnframes())
    nbytes = round(nfr / FPS * rate) * ch * sw
    seg = b'\0' * (round(lead * rate) * ch * sw) + data
    pcm += seg[:nbytes] + b'\0' * max(0, nbytes - len(seg))
with wave.open(os.path.join(OUT, 'voice.wav'), 'wb') as w:
    w.setframerate(fmt[0]); w.setnchannels(fmt[1]); w.setsampwidth(fmt[2]); w.writeframes(pcm)

ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-',
                       '-i', os.path.join(OUT, 'voice.wav'), '-c:v', 'libx264', '-profile:v', 'main', '-pix_fmt', 'yuv420p',
                       '-crf', '26', '-preset', 'slow', '-c:a', 'aac', '-b:a', '64k', '-ar', '44100', '-shortest',
                       '-movflags', '+faststart', os.path.join(OUT, 'shoe-trick.mp4')], stdin=subprocess.PIPE)
for st, nfr in zip(STEPS, durs):
    for f in range(nfr):
        ff.stdin.write(cairosvg.svg2png(bytestring=frame(st, f / FPS, nfr / FPS)))
ff.stdin.close(); ff.wait()
# poster: the finished bow
cairosvg.svg2png(bytestring=frame(STEPS[0], 0, 1), write_to=os.path.join(OUT, 'poster.png'))
print('seconds', sum(durs) / FPS, 'exit', ff.returncode)
