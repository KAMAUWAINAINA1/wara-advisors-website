"""Regenerate WARA brand assets from the two source photos."""
from PIL import Image, ImageChops, ImageDraw

SRC_LOGO = '/Users/kamau/Downloads/WhatsApp Image 2026-08-31 at 16.15.46.jpeg'
SRC_PORTRAIT = '/Users/kamau/Downloads/WhatsApp Image 2026-08-31 at 15.59.29.jpeg'
OUT = '/Users/kamau/Dev/WARA/assets/img'

CHARCOAL = (58, 58, 60)      # source jpeg background
BRAND_INK = (33, 26, 18)     # --ink, target background


def recolor_bg(img, old, new, lo=14, hi=60):
    """Replace `old` background with `new`, feathering anti-aliased edges."""
    rgb = img.convert('RGB')
    dist = ImageChops.difference(rgb, Image.new('RGB', rgb.size, old)).convert('L')
    # t: 0 => pure background (use new), 1 => foreground (keep original)
    t = dist.point(lambda p: 0 if p <= lo else (255 if p >= hi else int((p - lo) / (hi - lo) * 255)))
    base = Image.new('RGB', rgb.size, new)
    return Image.composite(rgb, base, t)


def alpha_from_bg(img, bg, lo=16, hi=58):
    rgb = img.convert('RGB')
    dist = ImageChops.difference(rgb, Image.new('RGB', rgb.size, bg)).convert('L')
    alpha = dist.point(lambda p: 0 if p <= lo else (255 if p >= hi else int((p - lo) / (hi - lo) * 255)))
    out = rgb.convert('RGBA')
    out.putalpha(alpha)
    return out


logo = Image.open(SRC_LOGO).convert('RGB')
w, h = logo.size

# ---- 1. Header wordmark: full logo, background recoloured to brand ink ----
pad = 46
full = logo.crop((261 - pad, 221 - pad, 2300 + pad, 1316 + pad))
full = recolor_bg(full, CHARCOAL, BRAND_INK)
scale = 1100 / full.width
full = full.resize((1100, round(full.height * scale)), Image.LANCZOS)
full.save(f'{OUT}/wara-logo.png')
print('wara-logo.png', full.size)

# ---- isolate the lion emblem (paint out the wordmark) ----
clean = logo.copy()
d = ImageDraw.Draw(clean)
d.rectangle([0, 0, 1300, h], fill=CHARCOAL)
d.rectangle([1290, 530, 1545, 895], fill=CHARCOAL)   # leftover "A" + serif speck
d.rectangle([1300, 850, 1560, h], fill=CHARCOAL)      # descriptor pill + tagline
bb = ImageChops.difference(clean, Image.new('RGB', clean.size, CHARCOAL)).convert('L') \
    .point(lambda p: 255 if p > 40 else 0).getbbox()
x0, y0, x1, y1 = bb
cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
half = max(x1 - x0, y1 - y0) // 2 + 24
emblem = clean.crop((cx - half, cy - half, cx + half, cy + half))

def save_png(img, path, colors=64):
    """8-bit-palette PNG keeps these flat-colour marks small."""
    img.quantize(colors=colors, dither=Image.NONE).save(path, optimize=True)

# ---- 2. Favicons: emblem on brand ink ----
emblem_ink = recolor_bg(emblem, CHARCOAL, BRAND_INK)
for size, name in [(64, 'favicon.png'), (180, 'apple-touch-icon.png'), (512, 'favicon-512.png')]:
    save_png(emblem_ink.resize((size, size), Image.LANCZOS), f'{OUT}/{name}')
print('favicons written')

# ---- 3. Header wordmark PNG (re-save small) ----
save_png(full, f'{OUT}/wara-logo.png')

# ---- 4. Hero lion mark: emblem, background knocked out to transparent ----
lm = alpha_from_bg(emblem, CHARCOAL)
lm = lm.crop(lm.getbbox())
s = 600 / lm.width
lm = lm.resize((600, round(lm.height * s)), Image.LANCZOS)
save_png(lm, f'{OUT}/lion-mark.png')
print('lion-mark.png', lm.size)

# ---- 5. Team portrait: tight square crop framed on head + shoulders ----
p = Image.open(SRC_PORTRAIT).convert('RGB')
p = p.crop((120, 120, 720, 720)).resize((720, 720), Image.LANCZOS)
p.save(f'{OUT}/team-mahamar.jpg', quality=82, optimize=True)
print('team-mahamar.jpg', p.size)
