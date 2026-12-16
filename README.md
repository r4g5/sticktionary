# Sticktionary

Visual English vocabulary app by Lingevo — learn words with die-cut vinyl stickers, then spot & peel them from overlapping sticker piles.

## Quick Start

```bash
npm install
npm start
```

Press `w` for web, `a` for Android, or scan the QR code with Expo Go.

## Adding New Sticker Packs

1. Generate a 3×3 or 4×4 die-cut sticker sheet on a flat `#FF00FF` magenta background.
2. Slice it into transparent PNGs + 32×32 pixel-accurate hitmasks:

```bash
python scripts/slice_stickers.py \
  --input path/to/sheet.jpg \
  --style indie-vinyl \
  --pack fruit-and-veg \
  --words apple,banana,carrot,broccoli,strawberry,avocado,grapes,corn,watermelon \
  --cols 3
```

3. Register the pack in `src/data/packs.ts`.
