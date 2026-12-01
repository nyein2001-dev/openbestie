"""Generate FELVERN brand assets from FELVERN.png. One-shot build helper."""

from __future__ import annotations

import base64
import io
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "brand"
BRAND.mkdir(parents=True, exist_ok=True)


def remove_white_bg(im: Image.Image) -> Image.Image:
    arr = np.array(im.convert("RGBA"))
    r = arr[:, :, 0].astype(np.float32)
    g = arr[:, :, 1].astype(np.float32)
    b = arr[:, :, 2].astype(np.float32)
    dist = ((255 - r) ** 2 + (255 - g) ** 2 + (255 - b) ** 2) ** 0.5
    alpha = np.clip((dist - 6) / 30, 0, 1)
    new_a = (alpha * 255).astype(np.uint8)
    out = arr.copy()
    out[:, :, 3] = new_a
    fringe = (new_a > 0) & (new_a < 245)
    for c in range(3):
        ch = out[:, :, c].astype(np.float32)
        out[:, :, c] = np.where(fringe, np.clip(ch - (255 - ch) * 0.2, 0, 255), out[:, :, c]).astype(
            np.uint8
        )
    ys, xs = np.where(out[:, :, 3] > 8)
    y0, y1 = max(0, ys.min() - 2), min(out.shape[0], ys.max() + 3)
    x0, x1 = max(0, xs.min() - 2), min(out.shape[1], xs.max() + 3)
    mark = Image.fromarray(out[y0:y1, x0:x1], "RGBA")
    side = max(mark.size)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(mark, ((side - mark.size[0]) // 2, (side - mark.size[1]) // 2), mark)
    return sq


def with_backing(
    img: Image.Image,
    size: int,
    *,
    radius_ratio: float = 0.22,
    pad_ratio: float = 0.1,
    bg: tuple[int, int, int, int] = (10, 14, 23, 255),
) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    backing = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(backing)
    radius = int(size * radius_ratio)
    draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=bg)
    canvas = Image.alpha_composite(canvas, backing)
    pad = int(size * pad_ratio)
    inner = size - pad * 2
    icon = img.resize((inner, inner), Image.Resampling.LANCZOS)
    canvas.paste(icon, (pad, pad), icon)
    return canvas


def save_scaled(master: Image.Image, height: int, stem: str) -> None:
    width = max(1, int(round(master.width * (height / master.height))))
    resized = master.resize((width, height), Image.Resampling.LANCZOS)
    png = BRAND / f"{stem}-{height}.png"
    webp = BRAND / f"{stem}-{height}.webp"
    resized.save(png, optimize=True)
    resized.save(webp, "WEBP", quality=92, method=6)
    print(png.name, resized.size, png.stat().st_size, webp.stat().st_size)


def make_og(master: Image.Image) -> None:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), (10, 14, 23))
    draw = ImageDraw.Draw(img, "RGBA")
    # Soft mint ambient glow
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse([620, -80, 1280, 520], fill=(108, 242, 208, 28))
    gdraw.ellipse([-120, 280, 520, 780], fill=(108, 195, 255, 18))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Logo
    logo_size = 168
    logo = master.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    img.paste(logo, (72, 96), logo)

    # Bestie preview if present
    preview = PUBLIC / "preview" / "front-720.webp"
    if preview.exists():
        bestie = Image.open(preview).convert("RGBA")
        target_h = 520
        scale = target_h / bestie.height
        bestie = bestie.resize((int(bestie.width * scale), target_h), Image.Resampling.LANCZOS)
        # Soft sky glow behind bestie
        halo = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        hdraw = ImageDraw.Draw(halo)
        bx = w - bestie.width - 40
        by = h - bestie.height + 20
        hdraw.ellipse([bx - 40, by + 40, bx + bestie.width + 40, by + bestie.height], fill=(108, 195, 255, 36))
        img = Image.alpha_composite(img.convert("RGBA"), halo)
        img.paste(bestie, (bx, by), bestie)
        img = img.convert("RGB")
        draw = ImageDraw.Draw(img)

    # Wordmark + tagline
    font_paths = [
        Path(r"C:\Windows\Fonts\arialbd.ttf"),
        Path(r"C:\Windows\Fonts\seguiemj.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
    ]
    font_file = next((p for p in font_paths if p.exists()), None)
    title_font = ImageFont.truetype(str(font_file), 72) if font_file else ImageFont.load_default()
    tag_font = ImageFont.truetype(str(font_file), 34) if font_file else ImageFont.load_default()
    draw.text((72, 300), "FELVERN", fill=(243, 246, 251), font=title_font)
    draw.text((72, 392), "Character packs for AI video", fill=(169, 180, 201), font=tag_font)
    # Mint underline accent
    draw.rectangle([72, 460, 280, 464], fill=(108, 242, 208))

    out = PUBLIC / "preview" / "og.png"
    img.save(out, "PNG", optimize=True)
    # Compress under 200KB if needed
    quality = 90
    while out.stat().st_size > 200_000 and quality > 50:
        img.save(out, "PNG", optimize=True, compress_level=9)
        # If still large, downshift via intermediate JPEG-like webp then png is wrong; use quantized
        q = img.quantize(colors=256, method=Image.Quantize.MEDIANCUT)
        q.save(out, "PNG", optimize=True)
        break
    # Prefer webp-backed png size control via resize if still big
    if out.stat().st_size > 200_000:
        smaller = img.resize((1200, 630), Image.Resampling.LANCZOS)
        # Save as optimized PNG with palette
        smaller = smaller.convert("P", palette=Image.Palette.ADAPTIVE, colors=220)
        smaller.save(out, "PNG", optimize=True)
    print("og.png", out.stat().st_size)


def main() -> None:
    master = remove_white_bg(Image.open(ROOT / "FELVERN.png"))
    master.save(BRAND / "felvern-mark.png", optimize=True)
    print("master", master.size)

    for height in (24, 32, 48, 64):
        save_scaled(master, height, "felvern")

    # Favicons with navy backing for light browser chrome
    for size, name in (
        (32, "favicon-32.png"),
        (180, "apple-touch-icon.png"),
        (192, "icon-192.png"),
        (512, "icon-512.png"),
    ):
        icon = with_backing(master, size, pad_ratio=0.08 if size >= 180 else 0.1)
        icon.save(PUBLIC / name, optimize=True)
        print(name, (PUBLIC / name).stat().st_size)

    maskable = Image.new("RGBA", (512, 512), (10, 14, 23, 255))
    pad = int(512 * 0.2)
    inner = 512 - pad * 2
    icon = master.resize((inner, inner), Image.Resampling.LANCZOS)
    maskable.paste(icon, (pad, pad), icon)
    maskable.save(PUBLIC / "icon-512-maskable.png", optimize=True)

    with_backing(master, 32).save(PUBLIC / "favicon.ico", format="ICO")

    buf = io.BytesIO()
    with_backing(master, 64).save(buf, format="PNG", optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        "<title>FELVERN</title>"
        f'<image href="data:image/png;base64,{b64}" width="64" height="64"/>'
        "</svg>\n"
    )
    (PUBLIC / "favicon.svg").write_text(svg, encoding="utf-8")

    manifest = {
        "name": "FELVERN",
        "short_name": "FELVERN",
        "description": "Character packs for AI video",
        "start_url": "/",
        "display": "standalone",
        "background_color": "#0A0E17",
        "theme_color": "#0A0E17",
        "icons": [
            {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"},
            {
                "src": "/icon-512-maskable.png",
                "sizes": "512x512",
                "type": "image/png",
                "purpose": "maskable",
            },
        ],
    }
    import json

    (PUBLIC / "site.webmanifest").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    make_og(master)
    print("brand assets ready")


if __name__ == "__main__":
    main()
