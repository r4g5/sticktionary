import type { ArtStyleMeta } from '@/types/vocab';

export const ART_STYLES: ArtStyleMeta[] = [
  {
    id: 'indie-vinyl',
    name: 'Indie Vinyl',
    tagline: 'Bold outlines, glossy color & chunky white borders',
    accentColor: '#FF6B4A',
    badgeText: 'Default',
    unlockStars: 0,
    availableNow: true,
  },
  {
    id: 'cute-kawaii',
    name: 'Cute Kawaii',
    tagline: 'Pastel charm, warm brown outlines & blushing kawaii faces',
    accentColor: '#F472B6',
    badgeText: 'All 432 Live ✨',
    unlockStars: 0,
    availableNow: true,
  },
  {
    id: 'anime-cel',
    name: 'Anime Cel',
    tagline: 'Crisp anime linework & punchy highlights',
    accentColor: '#6366F1',
    badgeText: 'Fruit & Veg Preview (18)',
    unlockStars: 0,
    availableNow: true,
  },
  {
    id: 'illustrated',
    name: 'Illustrated',
    tagline: 'Editorial botanical & realistic object art',
    accentColor: '#10B981',
    badgeText: '18 Stars or Pro',
    unlockStars: 18,
    availableNow: false,
  },
];
