#!/usr/bin/env python3
"""Pick a background color from a slide, the same way the Image prompt builder does.

Finds the slide's active color (its most saturated color family: data, photo or headline),
skipping its white, grey and black canvas. Returns a light tint and a deep shade of that color,
and picks the one with the most contrast against the slide.

Usage: python3 sample_color.py slide.png [Light|Dark]
Prints JSON ready to merge into a build_prompt.js selection.
"""
import sys, json, colorsys
from PIL import Image

def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def lum(r, g, b):
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

def contrast(a, b):
    return (max(a, b) + 0.05) / (min(a, b) + 0.05)

def hexof(rgb):
    return '#' + ''.join(f'{max(0, min(255, round(v))):02X}' for v in rgb)

def tone(rgb, t):
    h, l, s = colorsys.rgb_to_hls(*[v / 255 for v in rgb])
    if s < 0.08:
        s2, l2 = 0, (0.86 if t == 'Light' else 0.14)
    elif t == 'Light':
        s2, l2 = min(0.95, max(s, 0.6)), 0.74
    else:
        s2, l2 = min(0.75, max(s, 0.45)), 0.18
    return [v * 255 for v in colorsys.hls_to_rgb(h, l2, s2)]

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    im = Image.open(sys.argv[1]).convert('RGB')
    im.thumbnail((640, 640))
    raw = im.tobytes()
    px = [tuple(raw[i:i + 3]) for i in range(0, len(raw), 12)]
    bins = [[0, 0, 0, 0] for _ in range(24)]
    lsum = 0
    for r, g, b in px:
        lsum += lum(r, g, b)
        h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
        if s < 0.25 or l > 0.9 or l < 0.1:
            continue
        w = s * s * (1 - abs(l - 0.5))
        bn = bins[int(h * 24) % 24]
        bn[0] += w; bn[1] += r * w; bn[2] += g * w; bn[3] += b * w
    slide_l = lsum / len(px)
    top = max(bins, key=lambda x: x[0])
    base = [top[1] / top[0], top[2] / top[0], top[3] / top[0]] if top[0] else [128, 128, 128]
    tones = {t: tone(base, t) for t in ('Light', 'Dark')}
    best = max(tones, key=lambda t: contrast(lum(*tones[t]), slide_l))
    pick = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] in tones else best
    print(json.dumps({
        'ground': 'Sampled',
        'sampleHex': hexof(tones[pick]),
        'sampleBase': hexof(base),
        'sampleTone': pick,
        'note': f'best contrast with this slide: {best}; other tone: {hexof(tones["Dark" if pick == "Light" else "Light"])}'
                + ('' if top[0] else '; no strong color found, so this is a neutral grey'),
    }, indent=1))

if __name__ == '__main__':
    main()
