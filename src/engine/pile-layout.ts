import { resolveStickerWord } from '@/data/style-skins';
import type { ArtStyleId, PlacedSticker, VocabWord } from '@/types/vocab';

const EDGE_SAFE_PAD = 10;

/**
 * Computes the axis-aligned half-width and half-height of a rotated rectangle
 * so stickers stay 100% inside the visible board with zero edge clipping.
 */
function rotatedHalfExtents(w: number, h: number, deg: number): { hx: number; hy: number } {
  const rad = (Math.abs(deg) * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return {
    hx: (w * c + h * s) / 2,
    hy: (w * s + h * c) / 2,
  };
}

/**
 * Clamps an existing pile into updated board dimensions (e.g. when a HUD bar mounts
 * and shrinks the board height) so no sticker can ever sit off-screen.
 */
export function clampPileToBoard(
  pile: PlacedSticker[],
  boardWidth: number,
  boardHeight: number,
): PlacedSticker[] {
  if (boardWidth <= 0 || boardHeight <= 0) return pile;
  return pile.map((s) => {
    const { hx, hy } = rotatedHalfExtents(s.renderWidth, s.renderHeight, s.rotation);
    const minX = Math.min(boardWidth / 2, hx + EDGE_SAFE_PAD);
    const maxX = Math.max(boardWidth / 2, boardWidth - hx - EDGE_SAFE_PAD);
    const minY = Math.min(boardHeight / 2, hy + EDGE_SAFE_PAD);
    const maxY = Math.max(boardHeight / 2, boardHeight - hy - EDGE_SAFE_PAD);
    const cx = Math.max(minX, Math.min(maxX, s.cx));
    const cy = Math.max(minY, Math.min(maxY, s.cy));
    if (cx === s.cx && cy === s.cy) return s;
    return { ...s, cx, cy };
  });
}

/** Sizes a sticker box to the art's aspect ratio with the given longest side. */
function fitToAspect(word: VocabWord, maxDim: number) {
  const aspect = word.width / word.height;
  return {
    renderWidth: aspect >= 1 ? maxDim : maxDim * aspect,
    renderHeight: aspect >= 1 ? maxDim / aspect : maxDim,
  };
}

/**
 * Re-fits a live pile to another art style, keeping positions and collected state.
 * `words` must be the original (unstyled) words the pile was built from.
 */
export function restylePile(
  pile: PlacedSticker[],
  words: VocabWord[],
  style: ArtStyleId,
  boardWidth: number,
  boardHeight: number,
): PlacedSticker[] {
  const byId = new Map(words.map((w) => [w.id, w]));
  const restyled = pile.map((s) => {
    const base = byId.get(s.wordId);
    if (!base) return s;
    const word = resolveStickerWord(base, style);
    return { ...s, word, ...fitToAspect(word, Math.max(s.renderWidth, s.renderHeight)) };
  });
  return clampPileToBoard(restyled, boardWidth, boardHeight);
}

/**
 * Generates an organic, overlapping sticker pile strictly inside (boardWidth x boardHeight).
 * Uses jittered golden-angle spiral + minimum center-distance enforcement + per-sticker
 * rotated bounding-box clamping so every sticker is 100% visible and tappable.
 */
export function generateStickerPile(
  words: VocabWord[],
  boardWidth: number,
  boardHeight: number,
  options: {
    /** Art style the pile will be drawn in; sets each sticker's shape and tap mask */
    style: ArtStyleId;
    /** Extra distractor copies mixed into the pile (1 = 1 of each word, 2 = 2 of each word, etc.) */
    copiesPerWord?: number;
    seed?: number;
  },
): PlacedSticker[] {
  const copiesPerWord = options.copiesPerWord ?? 2;
  const safeW = boardWidth > 0 ? boardWidth : 300;
  const safeH = boardHeight > 0 ? boardHeight : 360;

  // Build shuffled deck of sticker instances
  const deck: { word: VocabWord; copyIndex: number }[] = [];
  for (let c = 0; c < copiesPerWord; c++) {
    for (const word of words) {
      deck.push({ word: resolveStickerWord(word, options.style), copyIndex: c });
    }
  }

  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  // Compute responsive target sticker size based on actual board area and sticker count
  const boardArea = safeW * safeH;
  const idealMaxDim = Math.max(
    76,
    Math.min(126, Math.sqrt(boardArea / (Math.max(1, deck.length) * 1.24))),
  );

  // Minimum distance between any two sticker centers so none are 100% buried
  const minCenterDist = idealMaxDim * 0.56;

  const placed: PlacedSticker[] = [];
  const cxBoard = safeW / 2;
  const cyBoard = safeH / 2;

  deck.forEach(({ word, copyIndex }, idx) => {
    const scaleFactor = 0.88 + Math.random() * 0.18;
    const targetMax = idealMaxDim * scaleFactor;
    const { renderWidth, renderHeight } = fitToAspect(word, targetMax);
    const rotation = (Math.random() - 0.5) * 56; // -28° to +28°

    const { hx, hy } = rotatedHalfExtents(renderWidth, renderHeight, rotation);
    const minX = Math.min(cxBoard, hx + EDGE_SAFE_PAD);
    const maxX = Math.max(cxBoard, safeW - hx - EDGE_SAFE_PAD);
    const minY = Math.min(cyBoard, hy + EDGE_SAFE_PAD);
    const maxY = Math.max(cyBoard, safeH - hy - EDGE_SAFE_PAD);
    const usableW = Math.max(10, maxX - minX);
    const usableH = Math.max(10, maxY - minY);

    let bestX = cxBoard;
    let bestY = cyBoard;
    let bestMinDist = -1;

    // Sample candidate points and pick the first valid or best-spaced organic spot
    const attempts = 28;
    for (let a = 0; a < attempts; a++) {
      let candX: number;
      let candY: number;

      if (a < 10) {
        // Golden-angle spiral biased toward a cohesive pile in the middle
        const angle = (idx + a * 0.37) * 2.39996 + (Math.random() - 0.5) * 0.6;
        const t = Math.sqrt((idx + 0.5) / deck.length);
        const rx = (usableW * 0.5) * (0.2 + 0.78 * t);
        const ry = (usableH * 0.5) * (0.2 + 0.78 * t);
        candX = cxBoard + Math.cos(angle) * rx + (Math.random() - 0.5) * 28;
        candY = cyBoard + Math.sin(angle) * ry + (Math.random() - 0.5) * 28;
      } else {
        // Uniform fallback strictly inside safe bounds
        candX = minX + Math.random() * usableW;
        candY = minY + Math.random() * usableH;
      }

      candX = Math.max(minX, Math.min(maxX, candX));
      candY = Math.max(minY, Math.min(maxY, candY));

      let nearest = Infinity;
      for (const other of placed) {
        const d = Math.hypot(candX - other.cx, candY - other.cy);
        if (d < nearest) nearest = d;
      }

      if (nearest >= minCenterDist) {
        bestX = candX;
        bestY = candY;
        break;
      }
      if (nearest > bestMinDist) {
        bestMinDist = nearest;
        bestX = candX;
        bestY = candY;
      }
    }

    placed.push({
      instanceId: `${word.id}_${copyIndex}_${idx}`,
      wordId: word.id,
      word,
      cx: bestX,
      cy: bestY,
      renderWidth,
      renderHeight,
      rotation,
      zIndex: idx + 1,
      collected: false,
    });
  });

  return placed;
}
