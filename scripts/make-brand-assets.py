"""Generate FELVERN PNGs and ICO from FELVERN_4K.png (Pillow and NumPy)."""

from __future__ import annotations

import argparse
import hashlib
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parents[1]
MASTER = ROOT / "FELVERN_4K.png"
LANCZOS = Image.Resampling.LANCZOS
SAFE_RADIUS = 204
FRAMES = (16, 32, 48)


def centered_square(side: int, inner: int) -> tuple[int, int, int, int]:
    start = (side - inner) // 2
    return (start, start, start + inner, start + inner)


def largest_opaque_square(alpha: Image.Image) -> tuple[int, int, int, int]:
    low, high = 0, alpha.width // 2
    while low < high:
        half = (low + high + 1) // 2
        box = centered_square(alpha.width, 2 * half)
        if alpha.crop(box).getextrema() == (255, 255):
            low = half
        else:
            high = half - 1
    if not low:
        raise ValueError("The master has no centered opaque square.")
    return centered_square(alpha.width, 2 * low)


def mark_matte(crop: Image.Image) -> Image.Image:
    # In this master, blue ≥59 encloses the colored shapes and center halo.
    # The terminal 3% of the crop corners can also catch the tile's own rim.
    blue = np.array(crop.getchannel("B"))
    corner = round(crop.width * 0.03)
    for rows in (slice(0, corner), slice(-corner, None)):
        for columns in (slice(0, corner), slice(-corner, None)):
            blue[rows, columns] = 0
    return Image.fromarray((blue >= 59).astype(np.uint8) * 255)


def full_bleed(crop: Image.Image, canvas_side: int, feather: int) -> Image.Image:
    rgb = np.asarray(crop, dtype=np.float32)
    inset = round(crop.width * 0.03)
    right = crop.width - inset - 1
    top_left, top_right = rgb[inset, inset], rgb[inset, right]
    bottom_left, bottom_right = rgb[right, inset], rgb[right, right]
    across = np.linspace(0, 1, canvas_side, dtype=np.float32)[:, None]
    top = top_left + (top_right - top_left) * across
    bottom = bottom_left + (bottom_right - bottom_left) * across
    gradient = top[None, :, :] + (bottom - top)[None, :, :] * across[:, None, :]

    left, upper, right, lower = centered_square(canvas_side, crop.width)
    region = gradient[upper:lower, left:right]
    steps = np.arange(crop.width, dtype=np.float32)
    edge_distance = np.minimum(steps, crop.width - 1 - steps)
    blend = np.minimum(edge_distance[:, None], edge_distance[None, :])
    blend = np.clip(blend / feather, 0, 1)
    weight = (blend * blend * (3 - 2 * blend))[:, :, None]
    region += (rgb - region) * weight
    return Image.fromarray(np.rint(gradient).astype(np.uint8))


def verify_maskable(matte: Image.Image, canvas_side: int, size: int) -> float:
    matte_canvas = Image.new("L", (canvas_side, canvas_side))
    # Include a two-source-pixel allowance around the detected artwork.
    matte_canvas.paste(matte.filter(ImageFilter.MaxFilter(5)), centered_square(canvas_side, matte.width))
    coverage = matte_canvas.resize((size, size), Image.Resampling.BOX)
    # Cover the full Lanczos footprint, plus rounding at the pixel boundaries.
    coverage = coverage.filter(ImageFilter.MaxFilter(9))
    y, x = np.nonzero(np.asarray(coverage))
    outer_x = np.abs(x + 0.5 - size / 2) + 0.5
    outer_y = np.abs(y + 0.5 - size / 2) + 0.5
    farthest = float(np.hypot(outer_x, outer_y).max())
    if farthest > SAFE_RADIUS:
        raise ValueError(f"Maskable artwork can reach {farthest:.2f} px outside the {SAFE_RADIUS} px circle.")
    return farthest


def masked_preview(icon: Image.Image, radius: int) -> Image.Image:
    size = icon.width * 4
    mask = Image.new("L", (size, size))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius=radius * 4, fill=255)
    preview = icon.copy()
    preview.putalpha(mask.resize(icon.size, LANCZOS))
    return preview


def contact_sheet(
    path: Path, master: Image.Image, frames: dict[int, Image.Image], assets: dict[str, Image.Image]
) -> None:
    paper = "#101521"
    mat = "#262f40"
    ink = "#eff3fa"
    subdued = "#b0bed2"
    sheet = Image.new("RGB", (2020, 2620), paper)
    draw = ImageDraw.Draw(sheet)
    title = ImageFont.load_default(size=32)
    label_font = ImageFont.load_default(size=22)
    small = ImageFont.load_default(size=18)

    def place(icon: Image.Image, x: int, y: int) -> None:
        draw.rectangle((x - 8, y - 8, x + icon.width + 7, y + icon.height + 7), fill=mat)
        alpha = icon.getchannel("A") if icon.mode == "RGBA" else None
        sheet.paste(icon, (x, y), alpha)

    def pair(name: str, icon: Image.Image, x: int, y: int, enlarged: int, gap: int) -> None:
        draw.text((x, y), name, font=label_font, fill=ink)
        draw.text((x, y + 30), f"{icon.width} px actual", font=small, fill=subdued)
        draw.text((x + gap, y + 30), f"{enlarged} px enlarged", font=small, fill=subdued)
        place(icon, x, y + 65)
        place(icon.resize((enlarged, enlarged), Image.Resampling.NEAREST), x + gap, y + 65)

    draw.text((36, 24), "FELVERN logo approval", font=title, fill=ink)
    draw.text((36, 67), "View the sheet at 100% for native pixel sizes.", font=small, fill=subdued)
    draw.text((36, 119), "4096 x 4096 master", font=label_font, fill=ink)
    draw.text((36, 150), "448 px reference with original framing", font=small, fill=subdued)
    place(master.resize((448, 448), LANCZOS), 36, 188)

    small_icons = [(f"favicon.ico · {size} px frame", frames[size]) for size in FRAMES]
    small_icons += [(name, assets[name]) for name in ("favicon-32.png", "logo-40.png", "logo-80.png", "logo-120.png")]
    for index, (name, icon) in enumerate(small_icons):
        x = 534 + index % 3 * 462
        y = 119 + index // 3 * 231
        scale = max(2, (144 + icon.width - 1) // icon.width)
        pair(name, icon, x, y, icon.width * scale, 147)

    pair("icon-192.png", assets["icon-192.png"], 36, 915, 288, 225)
    apple = assets["apple-touch-icon.png"]
    pair("apple-touch-icon.png", apple, 600, 915, 270, 214)
    pair("Apple rounded-square preview", masked_preview(apple, 40), 1150, 915, 270, 214)

    for name, x in (("icon-512.png", 36), ("icon-512-maskable.png", 745)):
        icon = assets[name]
        draw.text((x, 1308), name, font=label_font, fill=ink)
        draw.text((x, 1341), "512 px actual", font=small, fill=subdued)
        place(icon, x, 1376)
        draw.text((x, 1910), "640 px enlarged", font=small, fill=subdued)
        place(icon.resize((640, 640), Image.Resampling.NEAREST), x, 1944)

    # Keep the actual Android circle preview and safe-zone guide distinct.
    x, y = 1460, 1376
    maskable = assets["icon-512-maskable.png"]
    draw.text((x, 1308), "Android circle preview", font=label_font, fill=ink)
    draw.text((x, 1341), "512 px actual", font=small, fill=subdued)
    place(masked_preview(maskable, 256), x, y)
    draw.text((x, 1910), "204 px radius safe-zone guide", font=small, fill=subdued)
    place(maskable, x, 1944)
    inset = 256 - SAFE_RADIUS
    draw.ellipse((x + inset, 1944 + inset, x + 511 - inset, 2455 - inset), outline="#cbd7e8", width=2)
    path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(path, compress_level=9)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", type=Path, default=ROOT / "test-results" / "felvern-logo-approval")
    parser.add_argument("--contact-sheet", type=Path, help="Optional contact sheet PNG path")
    args = parser.parse_args()

    with MASTER.open("rb") as source:
        sha_before = hashlib.file_digest(source, "sha256").hexdigest()
    with Image.open(MASTER) as master:
        if (master.format, master.size, master.mode) != ("PNG", (4096, 4096), "RGBA"):
            raise ValueError("Expected the original 4096 × 4096 RGBA PNG master.")
        alpha = master.getchannel("A")
        tile_bounds = alpha.getbbox()
        if tile_bounds is None or tile_bounds[2] - tile_bounds[0] != tile_bounds[3] - tile_bounds[1]:
            raise ValueError("The visible tile must have square bounds for proportional output.")
        tile = master.crop(tile_bounds)
        opaque_bounds = largest_opaque_square(alpha)
        opaque = master.crop(opaque_bounds).convert("RGB")
        matte = mark_matte(opaque)
        mark = matte.getbbox()
        if mark is None:
            raise ValueError("The artwork could not be located in the opaque crop.")
        mark_bounds = tuple(mark[i] + opaque_bounds[i % 2] for i in range(4))
        margin = min(mark[0], mark[1], opaque.width - mark[2], opaque.height - mark[3])
        feather = round(opaque.width * 0.07)
        if margin <= feather + 2:
            raise ValueError("The master does not leave a clear margin for the 7% feather.")

        mark_width = mark[2] - mark[0]
        apple_canvas = 2 * round(mark_width / 0.73 / 2)
        maskable_canvas = 4160
        if apple_canvas < opaque.width or maskable_canvas < opaque.width:
            raise ValueError("Full-bleed framing requires a canvas at least as large as the opaque crop.")
        farthest = verify_maskable(matte, maskable_canvas, 512)
        frames = {size: tile.resize((size, size), LANCZOS) for size in FRAMES}
        assets = {"favicon-32.png": frames[32]}
        assets.update({f"logo-{size}.png": tile.resize((size, size), LANCZOS) for size in (40, 80, 120)})
        assets.update({f"icon-{size}.png": master.resize((size, size), LANCZOS) for size in (192, 512)})
        assets["apple-touch-icon.png"] = full_bleed(opaque, apple_canvas, feather).resize((180, 180), LANCZOS)
        assets["icon-512-maskable.png"] = full_bleed(opaque, maskable_canvas, feather).resize((512, 512), LANCZOS)

        counts = alpha.histogram()
        print(f"Master: {master.width}×{master.height} {master.mode} PNG")
        print(f"Alpha: {counts[0]:,} transparent, {sum(counts[1:255]):,} partial, {counts[255]:,} opaque pixels")
        print(f"Visible tile bounds (right/bottom exclusive): {tile_bounds}")
        print(f"Artwork bounds including antialiasing and center halo: {mark_bounds}")
        print(f"Largest centered opaque crop: {opaque_bounds}, {opaque.width}×{opaque.height}")
        print(f"Closest mark-to-crop edge: {margin} px; edge feather: {feather} px (7%)")
        print(f"Apple framing: {mark_width / apple_canvas:.2%} mark width; {apple_canvas}×{apple_canvas} source canvas")
        print(f"Maskable safe circle: conservative artwork plus Lanczos footprint reaches {farthest:.2f} of {SAFE_RADIUS} px")

        args.output_dir.mkdir(parents=True, exist_ok=True)
        for name, icon in assets.items():
            path = args.output_dir / name
            icon.save(path, compress_level=9)
            with Image.open(path) as saved:
                if (saved.format, saved.size, saved.mode) != ("PNG", icon.size, icon.mode):
                    raise ValueError(f"Unexpected encoding in {name}.")
                if saved.mode == "RGBA" and saved.getchannel("A").getextrema() != (0, 255):
                    raise ValueError(f"Expected both transparent and opaque pixels in {name}.")
                print(f"{name}: {saved.width}×{saved.height} {saved.mode}")

        ico = args.output_dir / "favicon.ico"
        sizes = {(size, size) for size in FRAMES}
        frames[48].save(ico, sizes=sorted(sizes), append_images=[frames[16], frames[32]])
        with Image.open(ico) as saved:
            if saved.ico.sizes() != sizes:
                raise ValueError("Unexpected favicon frame sizes.")
            for size, direct in frames.items():
                frame = saved.ico.getimage((size, size))
                if frame.mode != "RGBA" or frame.tobytes() != direct.tobytes():
                    raise ValueError(f"The {size} px favicon differs from the direct Lanczos export.")
                print(f"favicon.ico: {size}×{size} {frame.mode}")

        if args.contact_sheet:
            contact_sheet(args.contact_sheet, master, frames, assets)
            print(f"Contact sheet: {args.contact_sheet.resolve()}")

    with MASTER.open("rb") as source:
        sha_after = hashlib.file_digest(source, "sha256").hexdigest()
    if sha_after != sha_before:
        raise ValueError("Master SHA-256 changed during generation.")
    print(f"Master SHA-256 before and after: {sha_after}")


if __name__ == "__main__":
    main()
