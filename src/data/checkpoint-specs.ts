export interface CheckpointSpec {
  id: string;
  worldIndex: number;
  insertAfterIndex: number; // 0-based index in world.packIds (e.g. 2 = right after 3rd pack)
  title: string;
  subtitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  accentColor: string;
  sourcePackIds: string[];
}

/**
 * Mid-world mixed review challenges that pull 4 stickers from each of the
 * preceding 3 packs (12 stickers total) for snappy interleaved recall.
 */
export const CHECKPOINT_SPECS: CheckpointSpec[] = [
  {
    id: 'world-1-checkpoint',
    worldIndex: 0,
    insertAfterIndex: 2,
    title: 'First Words Mix',
    subtitle: 'Mixed Review • 12 stickers from your first 3 packs!',
    level: 'A1',
    accentColor: '#FF6B4A',
    sourcePackIds: ['fruit-and-veg', 'pets-and-farm', 'everyday-wear'],
  },
  {
    id: 'world-2-checkpoint',
    worldIndex: 1,
    insertAfterIndex: 2,
    title: 'Daily Life Mix',
    subtitle: 'Mixed Review • 12 stickers from Café, Bath & School!',
    level: 'A1',
    accentColor: '#0D9488',
    sourcePackIds: ['cafe-and-bakery', 'bathroom-and-care', 'desk-and-school'],
  },
  {
    id: 'world-3-checkpoint',
    worldIndex: 2,
    insertAfterIndex: 2,
    title: 'Out & About Mix',
    subtitle: 'Mixed Review • 12 stickers from Meals, Vehicles & Gear!',
    level: 'A2',
    accentColor: '#0284C7',
    sourcePackIds: ['meals-and-street-food', 'vehicles', 'weather-and-accessories'],
  },
  {
    id: 'world-4-checkpoint',
    worldIndex: 3,
    insertAfterIndex: 2,
    title: 'Wild & Harvest Mix',
    subtitle: 'Mixed Review • 12 stickers from Forest, Veg & Safari!',
    level: 'A2',
    accentColor: '#16A34A',
    sourcePackIds: ['wild-and-forest', 'fruit-and-veg-2', 'safari-and-zoo'],
  },
  {
    id: 'world-5-checkpoint',
    worldIndex: 4,
    insertAfterIndex: 2,
    title: 'Explorers Mix',
    subtitle: 'Mixed Review • 12 stickers from Harvest, Music & Verbs!',
    level: 'B1',
    accentColor: '#6366F1',
    sourcePackIds: ['fruit-and-veg-3', 'music-and-art', 'outdoor-actions'],
  },
  {
    id: 'world-6-checkpoint',
    worldIndex: 5,
    insertAfterIndex: 2,
    title: 'Master Vault Mix',
    subtitle: 'Mixed Review • 12 stickers from Exotic Fruit, Wildlife & Lab!',
    level: 'B1',
    accentColor: '#D97706',
    sourcePackIds: ['exotic-fruit', 'exotic-wildlife', 'science-lab'],
  },
];
