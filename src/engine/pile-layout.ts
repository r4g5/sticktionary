import type { PlacedSticker, VocabWord } from '@/types/vocab';

/**
 * Generates an organic, overlapping sticker pile inside a board of (boardWidth x boardHeight).
 * Uses jittered golden-angle spiral + minimum center-distance enforcement so stickers
 * overlap naturally like a real vinyl sticker pile without completely burying any target.
 */
export function generateStickerPile(
  words: VocabWord[],
  boardWidth: number,
  boardHeight: number,
  options?: {
    /** Extra distractor copies mixed into the pile (0 = 1 of each word, 1 = 2 of each word, etc.) */
    copiesPerWord?: number;
    seed?: number;
  },
): PlacedSticker[] {
  const copiesPerWord = options?.copiesPerWord ?? 2;
  const safeW = Math.max(boardWidth, 300);
  const safeH = Math.max(boardHeight, 360);

  // Build shuffled deck of sticker instances
  const deck: { word: VocabWord; copyIndex: number }[] = [];
  for (let c = 0; c < copiesPerWord; c++) {
    for (const word of words) {
      deck.push({ word, copyIndex: c });
    }
  }

  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  // Compute responsive target sticker size based on board area and sticker count
  const boardArea = safeW * safeH;
  const idealMaxDim = Math.max(
    84,
    Math.min(132, Math.sqrt(boardArea / (deck.length * 1.18))),
  );

  const marginX = idealMaxDim * 0.56;
  const marginY = idealMaxDim * 0.56;
  const usableW = Math.max(80, safeW - marginX * 2);
  const usableH = Math.max(80, safeH - marginY * 2);

  // Minimum distance between any two sticker centers so none are 100% buried
  const minCenterDist = idealMaxDim * 0.58;

  const placed: PlacedSticker[] = [];
  const cxBoard = safeW / 2;
  const cyBoard = safeH / 2;

  deck.forEach(({ word, copyIndex }, idx) => {
    const scaleFactor = 0.88 + Math.random() * 0.22;
    const targetMax = idealMaxDim * scaleFactor;
    const aspect = word.width / word.height;
    const renderWidth = aspect >= 1 ? targetMax : targetMax * aspect;
    const renderHeight = aspect >= 1 ? targetMax / aspect : targetMax;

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
        const rx = (usableW * 0.5) * (0.2 + 0.82 * t);
        const ry = (usableH * 0.5) * (0.2 + 0.82 * t);
        candX = cxBoard + Math.cos(angle) * rx + (Math.random() - 0.5) * 34;
        candY = cyBoard + Math.sin(angle) * ry + (Math.random() - 0.5) * 34;
      } else {
        // Uniform fallback across the board
        candX = marginX + Math.random() * usableW;
        candY = marginY + Math.random() * usableH;
      }

      candX = Math.max(marginX, Math.min(safeW - marginX, candX));
      candY = Math.max(marginY, Math.min(safeH - marginY, candY));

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

    const rotation = (Math.random() - 0.5) * 64; // -32° to +32°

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
