"""Build every site icon from Abdul's photo.

Usage (from the repo root):  python3 scripts/make-icons.py path/to/photo.jpg .

Writes app/favicon.ico, app/icon.png, app/apple-icon.png and public/icons/*.png.
Needs Pillow. Crop boxes are fractions of the photo, so any resolution of the same
shot works; adjust FACE / HEAD if the photo changes.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

src, repo = Path(sys.argv[1]), Path(sys.argv[2])
photo = ImageOps.exif_transpose(Image.open(src)).convert("RGB")

W, H = photo.size
box = lambda l, t, r, b: (round(l * W), round(t * H), round(r * W), round(b * H))
FACE = photo.crop(box(0.3091, 0.1617, 0.6974, 0.4528))   # tight on the face: tiny favicons
HEAD = photo.crop(box(0.2588, 0.1348, 0.7477, 0.5013))   # head and shoulders: large icons
ACCENT = (79, 195, 247, 255)                 # --color-accent
SS = 4                                       # supersample for smooth edges

def round_icon(size: int, source: Image.Image, ring: float) -> Image.Image:
    big = size * SS
    face = source.resize((big, big), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (big, big), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, big - 1, big - 1), fill=255)
    out = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    out.paste(face, (0, 0), mask)
    w = max(SS, round(big * ring))
    # PIL draws the outline inward from the box, so the ring sits flush with the circle's edge.
    ImageDraw.Draw(out).ellipse((0, 0, big - 1, big - 1), outline=ACCENT, width=w)
    return out.resize((size, size), Image.LANCZOS)


def palette_png(rgba: Image.Image) -> Image.Image:
    """8-bit PNG that keeps a smooth edge: 239 photo colours + 15 accent alpha levels + transparent.

    The only semi-transparent pixels are on the ring's outer edge, which is pure accent colour,
    so accent at a few alpha levels reproduces the anti-aliasing exactly.
    """
    alpha = rgba.getchannel("A")
    flat = Image.new("RGB", rgba.size, ACCENT[:3])
    flat.paste(rgba, mask=alpha)
    q = flat.quantize(colors=239, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)
    pal = q.getpalette()[: 239 * 3]
    pal += list(ACCENT[:3]) * 15 + [0, 0, 0] * 2
    level = lambda a: max(1, min(15, round(a / 17)))
    edge = alpha.point(lambda a: 255 if a == 0 else 238 + level(a) if a < 255 else 0)
    keep = alpha.point(lambda a: 255 if a < 255 else 0)
    idx = Image.composite(edge, Image.frombytes("L", q.size, q.tobytes()), keep)
    out = Image.frombytes("P", q.size, idx.tobytes())
    out.putpalette(pal)
    out.info["transparency"] = bytes([255] * 239 + [l * 17 for l in range(1, 16)] + [0, 0])
    return out


def opaque_png(rgb: Image.Image) -> Image.Image:
    return rgb.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)

def square_icon(size: int, source: Image.Image) -> Image.Image:
    return source.resize((size, size), Image.LANCZOS)

# Browser tab + search results: favicon.ico (16/32/48) and a 96px PNG (Google wants multiples of 48).
ico = [round_icon(s, FACE, 0.07 if s <= 32 else 0.055) for s in (16, 32, 48)]
ico[-1].save(repo / "app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=ico[:-1])
palette_png(round_icon(96, FACE, 0.05)).save(repo / "app/icon.png", optimize=True)

# iOS home screen: full-bleed square, iOS rounds the corners itself.
opaque_png(square_icon(180, HEAD)).save(repo / "app/apple-icon.png", optimize=True)

# PWA / Android: round "any" icons plus a full-bleed maskable one.
palette_png(round_icon(192, HEAD, 0.03)).save(repo / "public/icons/icon-192.png", optimize=True)
palette_png(round_icon(512, HEAD, 0.025)).save(repo / "public/icons/icon-512.png", optimize=True)
opaque_png(square_icon(512, HEAD)).save(repo / "public/icons/maskable-512.png", optimize=True)

for p in ["app/favicon.ico", "app/icon.png", "app/apple-icon.png", "public/icons/icon-192.png",
          "public/icons/icon-512.png", "public/icons/maskable-512.png"]:
    f = repo / p
    im = Image.open(f)
    print(f"{p:32} {im.size} {im.mode:5} {f.stat().st_size/1024:.1f} KiB exif={bool(im.getexif())}")
