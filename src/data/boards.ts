export type BoardThemeId = 'notebook' | 'oak' | 'cork' | 'midnight';

export interface BoardThemeMeta {
  id: BoardThemeId;
  name: string;
  tagline: string;
  background: string;
  border: string;
  dotColor: string;
  isDark: boolean;
  unlockStars: number;
}

export const BOARD_THEMES: BoardThemeMeta[] = [
  {
    id: 'notebook',
    name: 'Dot-Grid Notebook',
    tagline: 'Warm cream stationery paper',
    background: '#F6EFE2',
    border: '#E5DAC8',
    dotColor: '#DDD0BC',
    isDark: false,
    unlockStars: 0,
  },
  {
    id: 'oak',
    name: 'Oak Desk',
    tagline: 'Cozy study table surface',
    background: '#DFC3A0',
    border: '#C8A780',
    dotColor: '#CFAF89',
    isDark: false,
    unlockStars: 3,
  },
  {
    id: 'cork',
    name: 'Pin Corkboard',
    tagline: 'Textured studio board feel',
    background: '#D7B287',
    border: '#BF976B',
    dotColor: '#C59E72',
    isDark: false,
    unlockStars: 6,
  },
  {
    id: 'midnight',
    name: 'Midnight Mat',
    tagline: 'High-contrast dark cutting mat',
    background: '#1E2430',
    border: '#333C4D',
    dotColor: '#2D3546',
    isDark: true,
    unlockStars: 9,
  },
];

export function getBoardTheme(id: BoardThemeId): BoardThemeMeta {
  return BOARD_THEMES.find((b) => b.id === id) ?? BOARD_THEMES[0];
}
