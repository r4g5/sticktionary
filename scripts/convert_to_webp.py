"""
Convert all sticker PNGs under assets/stickers/ to compact alpha WebP (quality=90, method=6),
update src/data/categories/*.ts require() paths from .png -> .webp, and remove the old PNGs.
"""

import glob
import os
from PIL import Image

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STICKERS_DIR = os.path.join(REPO_ROOT, "assets", "stickers")
CATEGORIES_DIR = os.path.join(REPO_ROOT, "src", "data", "categories")


def main():
    png_files = glob.glob(os.path.join(STICKERS_DIR, "**", "*.png"), recursive=True)
    if not png_files:
        print("No PNG files found under assets/stickers/.")
        return

    before_bytes = 0
    after_bytes = 0
    for png_path in png_files:
        before_bytes += os.path.getsize(png_path)
        webp_path = os.path.splitext(png_path)[0] + ".webp"
        with Image.open(png_path) as im:
            im.convert("RGBA").save(webp_path, format="WEBP", quality=90, method=6)
        after_bytes += os.path.getsize(webp_path)
        os.remove(png_path)

    # Update require('.../*.png') -> require('.../*.webp') in category files
    ts_files = glob.glob(os.path.join(CATEGORIES_DIR, "*.ts"))
    updated_ts = 0
    for ts_path in ts_files:
        with open(ts_path, "r", encoding="utf-8") as f:
            content = f.read()
        if ".png')" in content:
            new_content = content.replace(".png')", ".webp')")
            with open(ts_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            updated_ts += 1

    saved_pct = (1 - after_bytes / max(1, before_bytes)) * 100
    print(
        f"Converted {len(png_files)} PNGs -> WebP: "
        f"{before_bytes / (1024*1024):.2f} MB -> {after_bytes / (1024*1024):.2f} MB "
        f"({saved_pct:.1f}% smaller). Updated {updated_ts} TS files."
    )


if __name__ == "__main__":
    main()
