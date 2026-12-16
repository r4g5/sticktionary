import type { PlacedSticker } from '@/types/vocab';

const decodedMaskCache = new Map<string, Uint8Array>();

/**
 * Decodes a hex-encoded 1-bit alpha mask into a Uint8Array of 0/1 values.
 */
function getDecodedMask(wordId: string, hex: string, size: number): Uint8Array {
  const cached = decodedMaskCache.get(wordId);
  if (cached) return cached;

  const totalBits = size * size;
  const bits = new Uint8Array(totalBits);
  for (let byteIndex = 0; byteIndex < hex.length / 2; byteIndex++) {
    const byteVal = parseInt(hex.slice(byteIndex * 2, byteIndex * 2 + 2), 16);
    for (let bit = 0; bit < 8; bit++) {
      const idx = byteIndex * 8 + bit;
      if (idx < totalBits) {
        bits[idx] = (byteVal >> (7 - bit)) & 1;
      }
    }
  }

  decodedMaskCache.set(wordId, bits);
  return bits;
}

/**
 * Checks whether a board tap (tapX, tapY) hits an opaque pixel of a rotated sticker.
 */
export function hitTestSticker(
  sticker: PlacedSticker,
  tapX: number,
  tapY: number,
  forgivenessCells = 1,
): boolean {
  if (sticker.collected) return false;

  // Translate tap into sticker-centered coordinates
  const dx = tapX - sticker.cx;
  const dy = tapY - sticker.cy;

  // Quick bounding-circle reject
  const halfW = sticker.renderWidth / 2;
  const halfH = sticker.renderHeight / 2;
  const maxRadiusSq = halfW * halfW + halfH * halfH;
  if (dx * dx + dy * dy > maxRadiusSq) return false;

  // Inverse rotate by -sticker.rotation
  const rad = (-sticker.rotation * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const localX = dx * cos - dy * sin;
  const localY = dx * sin + dy * cos;

  // Normalized UV in [0, 1]
  const u = (localX + halfW) / sticker.renderWidth;
  const v = (localY + halfH) / sticker.renderHeight;
  if (u < 0 || u > 1 || v < 0 || v > 1) return false;

  const size = sticker.word.hitmaskSize;
  const mask = getDecodedMask(sticker.wordId, sticker.word.hitmaskHex, size);
  const gx = Math.min(size - 1, Math.max(0, Math.floor(u * size)));
  const gy = Math.min(size - 1, Math.max(0, Math.floor(v * size)));

  // Exact hit
  if (mask[gy * size + gx] === 1) return true;

  // Tiny 1-cell forgiveness for thin stems/tips so touch feels crisp and fair
  if (forgivenessCells > 0) {
    for (let oy = -forgivenessCells; oy <= forgivenessCells; oy++) {
      for (let ox = -forgivenessCells; ox <= forgivenessCells; ox++) {
        const nx = gx + ox;
        const ny = gy + oy;
        if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
          if (mask[ny * size + nx] === 1) return true;
        }
      }
    }
  }

  return false;
}

/**
 * Finds the topmost (highest zIndex) sticker hit at board coordinates (tapX, tapY).
 */
export function findTopHitSticker(
  stickers: PlacedSticker[],
  tapX: number,
  tapY: number,
): PlacedSticker | null {
  // Sort descending by zIndex so topmost overlapping sticker wins
  const sorted = [...stickers].sort((a, b) => b.zIndex - a.zIndex);
  for (const sticker of sorted) {
    if (hitTestSticker(sticker, tapX, tapY, 1)) {
      return sticker;
    }
  }
  return null;
}
