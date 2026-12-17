"""
Sticktionary Sticker Sheet Slicer & Hitmask Exporter

Usage:
  python scripts/slice_stickers.py \
    --input path/to/sheet.jpg \
    --style indie-vinyl \
    --pack fruit-and-veg \
    --words apple,banana,carrot,broccoli,strawberry,avocado,grapes,corn,watermelon \
    --cols 3

Outputs:
  assets/stickers/<style>/<pack>/<word>.png   (transparent despilled die-cut PNG)
  assets/stickers/<style>/<pack>/manifest.json (dimensions + 32x32 1-bit hitmask hex)
"""

import argparse
import json
import os
import cv2
import numpy as np
from PIL import Image


def remove_magenta_background(img_rgb: np.ndarray) -> np.ndarray:
    h, w, _ = img_rgb.shape
    r = img_rgb[:, :, 0].astype(np.float32)
    g = img_rgb[:, :, 1].astype(np.float32)
    b = img_rgb[:, :, 2].astype(np.float32)

    magenta_excess = np.minimum(r, b) - g
    bg_candidate = ((magenta_excess > 18) & (r > 180) & (b > 180)).astype(np.uint8)

    _, labels = cv2.connectedComponents(bg_candidate, connectivity=4)
    border_labels = set(np.unique(np.concatenate([
        labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]
    ])))
    # Also include enclosed interior holes containing definite neon #FF00FF magenta
    # (e.g., donut hole, mug handle) while never touching pink frosting or purple grapes.
    pure_magenta_holes = (magenta_excess > 150) & (r > 210) & (b > 210) & (g < 60)
    hole_labels = set(np.unique(labels[pure_magenta_holes]))
    bg_labels = (border_labels | hole_labels)
    bg_labels.discard(0)
    is_bg_region = np.isin(labels, list(bg_labels))

    alpha = np.full((h, w), 255.0, dtype=np.float32)
    bg_g = g[is_bg_region]
    bg_alpha = np.clip((bg_g - 25.0) / (235.0 - 25.0), 0.0, 1.0) * 255.0
    alpha[is_bg_region] = bg_alpha

    out_rgb = img_rgb.copy()
    fringe = is_bg_region & (alpha > 0)
    out_rgb[fringe] = [255, 255, 255]

    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    near_bg = cv2.dilate(is_bg_region.astype(np.uint8), kernel, iterations=1).astype(bool)
    inner_pink = near_bg & (~is_bg_region) & (magenta_excess > 6) & (r > 215) & (b > 215) & (g > 195)
    out_rgb[inner_pink] = [255, 255, 255]

    out_rgb[alpha == 0] = [0, 0, 0]
    return np.dstack([out_rgb, np.round(alpha).astype(np.uint8)])


def make_hitmask(alpha_crop: np.ndarray, size: int = 32) -> str:
    small = cv2.resize(alpha_crop, (size, size), interpolation=cv2.INTER_AREA)
    bits = (small >= 128).astype(np.uint8).flatten()
    return np.packbits(bits).tobytes().hex()


def main():
    parser = argparse.ArgumentParser(description="Slice a chroma-keyed die-cut sticker sheet.")
    parser.add_argument("--input", required=True, help="Path to raw sticker sheet image")
    parser.add_argument("--style", default="indie-vinyl", help="Art style folder slug")
    parser.add_argument("--pack", required=True, help="Vocab pack slug (e.g. fruit-and-veg)")
    parser.add_argument("--words", required=True, help="Comma-separated word IDs in reading order")
    parser.add_argument("--cols", type=int, default=3, help="Number of columns in the sheet grid")
    parser.add_argument("--pad", type=int, default=6, help="Transparent padding around each sticker")
    parser.add_argument("--grid", action="store_true", help="Group multi-part stickers by grid cell (keeps detached droplets/stars)")
    args = parser.parse_args()

    words = [w.strip().lower() for w in args.words.split(",") if w.strip()]
    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_dir = os.path.join(repo_root, "assets", "stickers", args.style, args.pack)
    os.makedirs(out_dir, exist_ok=True)

    img_rgb = np.array(Image.open(args.input).convert("RGB"))
    rgba = remove_magenta_background(img_rgb)
    alpha = rgba[:, :, 3]
    h_img, w_img = alpha.shape

    fg_mask = (alpha > 128).astype(np.uint8)
    num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(fg_mask, connectivity=8)

    if args.grid:
        num_rows = max(1, (len(words) + args.cols - 1) // args.cols)
        cell_w = w_img / args.cols
        cell_h = h_img / num_rows
        cells: dict[tuple[int, int], list[dict]] = {}
        for i in range(1, num_labels):
            area = int(stats[i, cv2.CC_STAT_AREA])
            if area < 250:
                continue
            cx, cy = float(centroids[i][0]), float(centroids[i][1])
            c_idx = min(args.cols - 1, max(0, int(cx / cell_w)))
            r_idx = min(num_rows - 1, max(0, int(cy / cell_h)))
            cells.setdefault((r_idx, c_idx), []).append({
                "label": i,
                "x": int(stats[i, cv2.CC_STAT_LEFT]),
                "y": int(stats[i, cv2.CC_STAT_TOP]),
                "w": int(stats[i, cv2.CC_STAT_WIDTH]),
                "h": int(stats[i, cv2.CC_STAT_HEIGHT]),
            })
        ordered = []
        for r_idx in range(num_rows):
            for c_idx in range(args.cols):
                group = cells.get((r_idx, c_idx), [])
                if not group:
                    continue
                x0 = min(g["x"] for g in group)
                y0 = min(g["y"] for g in group)
                x1 = max(g["x"] + g["w"] for g in group)
                y1 = max(g["y"] + g["h"] for g in group)
                ordered.append({
                    "labels": [g["label"] for g in group],
                    "x": x0,
                    "y": y0,
                    "w": x1 - x0,
                    "h": y1 - y0,
                })
    else:
        components = []
        for i in range(1, num_labels):
            area = int(stats[i, cv2.CC_STAT_AREA])
            if area < 4000:
                continue
            components.append({
                "labels": [i],
                "x": int(stats[i, cv2.CC_STAT_LEFT]),
                "y": int(stats[i, cv2.CC_STAT_TOP]),
                "w": int(stats[i, cv2.CC_STAT_WIDTH]),
                "h": int(stats[i, cv2.CC_STAT_HEIGHT]),
                "cx": float(centroids[i][0]),
                "cy": float(centroids[i][1]),
            })

        if len(components) != len(words):
            print(f"WARNING: Detected {len(components)} stickers but {len(words)} words were provided.")

        components.sort(key=lambda c: c["cy"])
        rows = [components[i:i + args.cols] for i in range(0, len(components), args.cols)]
        ordered = []
        for row in rows:
            row.sort(key=lambda c: c["cx"])
            ordered.extend(row)

    manifest = {}
    for idx, comp in enumerate(ordered):
        word_id = words[idx] if idx < len(words) else f"sticker_{idx + 1}"
        x0 = max(0, comp["x"] - args.pad)
        y0 = max(0, comp["y"] - args.pad)
        x1 = min(rgba.shape[1], comp["x"] + comp["w"] + args.pad)
        y1 = min(rgba.shape[0], comp["y"] + comp["h"] + args.pad)

        crop = rgba[y0:y1, x0:x1].copy()
        comp_mask = np.isin(labels[y0:y1, x0:x1], comp["labels"])
        keep_mask = cv2.dilate(comp_mask.astype(np.uint8), np.ones((7, 7), np.uint8), iterations=1).astype(bool)
        crop[~keep_mask] = [0, 0, 0, 0]

        pil_img = Image.fromarray(crop, mode="RGBA")
        out_file = os.path.join(out_dir, f"{word_id}.webp")
        pil_img.save(out_file, format="WEBP", quality=90, method=4)

        manifest[word_id] = {
            "width": pil_img.width,
            "height": pil_img.height,
            "hitmaskSize": 32,
            "hitmaskHex": make_hitmask(crop[:, :, 3], size=32),
        }
        print(f"  [OK] {word_id}.webp ({pil_img.width}x{pil_img.height})")

    manifest_path = os.path.join(out_dir, "manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print(f"Manifest saved: {manifest_path}")


if __name__ == "__main__":
    main()
