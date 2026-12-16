import type {
  StickerManifestEntry,
  VocabCategory,
  VocabPack,
  VocabWord,
} from '@/types/vocab';
import fruitVegManifestRaw from '../../assets/stickers/indie-vinyl/fruit-and-veg/manifest.json';

const fruitVegManifest = fruitVegManifestRaw as Record<string, StickerManifestEntry>;

const FRUIT_VEG_IMAGES = {
  apple: require('../../assets/stickers/indie-vinyl/fruit-and-veg/apple.png'),
  banana: require('../../assets/stickers/indie-vinyl/fruit-and-veg/banana.png'),
  carrot: require('../../assets/stickers/indie-vinyl/fruit-and-veg/carrot.png'),
  broccoli: require('../../assets/stickers/indie-vinyl/fruit-and-veg/broccoli.png'),
  strawberry: require('../../assets/stickers/indie-vinyl/fruit-and-veg/strawberry.png'),
  avocado: require('../../assets/stickers/indie-vinyl/fruit-and-veg/avocado.png'),
  grapes: require('../../assets/stickers/indie-vinyl/fruit-and-veg/grapes.png'),
  corn: require('../../assets/stickers/indie-vinyl/fruit-and-veg/corn.png'),
  watermelon: require('../../assets/stickers/indie-vinyl/fruit-and-veg/watermelon.png'),
} as const;

type FruitVegId = keyof typeof FRUIT_VEG_IMAGES;

function makeFruitVegWord(
  id: FruitVegId,
  word: string,
  phonetic: string,
  example: string,
): VocabWord {
  const m = fruitVegManifest[id];
  return {
    id,
    word,
    phonetic,
    partOfSpeech: 'noun',
    example,
    image: FRUIT_VEG_IMAGES[id],
    width: m.width,
    height: m.height,
    hitmaskSize: m.hitmaskSize,
    hitmaskHex: m.hitmaskHex,
  };
}

export const VOCAB_PACKS: VocabPack[] = [
  {
    id: 'fruit-and-veg',
    categoryId: 'food',
    title: 'Fruit & Veg',
    subtitle: '9 everyday kitchen staples',
    level: 'A1',
    accentColor: '#EF5350',
    availableNow: true,
    words: [
      makeFruitVegWord('apple', 'Apple', '/ˈæp.əl/', 'She packed a crisp red apple for lunch.'),
      makeFruitVegWord('banana', 'Banana', '/bəˈnɑː.nə/', 'I slice a banana onto my morning oats.'),
      makeFruitVegWord('carrot', 'Carrot', '/ˈkær.ət/', 'Chop the carrot into thin rounds for the soup.'),
      makeFruitVegWord('broccoli', 'Broccoli', '/ˈbrɒk.əl.i/', 'Steamed broccoli goes great with garlic.'),
      makeFruitVegWord('strawberry', 'Strawberry', '/ˈstrɔː.bər.i/', 'Each strawberry was sweet and juicy.'),
      makeFruitVegWord('avocado', 'Avocado', '/ˌæv.əˈkɑː.dəʊ/', 'Spread ripe avocado on warm toast.'),
      makeFruitVegWord('grapes', 'Grapes', '/ɡreɪps/', 'He snacked on a cold bunch of purple grapes.'),
      makeFruitVegWord('corn', 'Corn', '/kɔːn/', 'We grilled sweet corn at the picnic.'),
      makeFruitVegWord('watermelon', 'Watermelon', '/ˈwɔː.tə.mel.ən/', 'Nothing beats cold watermelon in summer.'),
    ],
  },
  {
    id: 'drinks-and-cafes',
    categoryId: 'food',
    title: 'Drinks & Café',
    subtitle: 'Coffee, tea, smoothies & snacks',
    level: 'A1',
    accentColor: '#D97706',
    availableNow: false,
    words: [],
  },
  {
    id: 'kitchen-tools',
    categoryId: 'food',
    title: 'Kitchen Gear',
    subtitle: 'Pans, whisks, mugs & utensils',
    level: 'A2',
    accentColor: '#0EA5E9',
    availableNow: false,
    words: [],
  },
  {
    id: 'wild-animals',
    categoryId: 'animals',
    title: 'Wild & Forest',
    subtitle: 'Fox, owl, bear, raccoon & more',
    level: 'A1',
    accentColor: '#16A34A',
    availableNow: false,
    words: [],
  },
];

export const VOCAB_CATEGORIES: VocabCategory[] = [
  {
    id: 'food',
    title: 'Food & Drink',
    description: 'Produce, café orders & kitchen essentials',
    emoji: '🍎',
    accentColor: '#FF6B4A',
    packIds: ['fruit-and-veg', 'drinks-and-cafes', 'kitchen-tools'],
  },
  {
    id: 'animals',
    title: 'Animals & Nature',
    description: 'Pets, wildlife & outdoor discoveries',
    emoji: '🦊',
    accentColor: '#22C55E',
    packIds: ['wild-animals'],
  },
];

export function getPackById(packId: string): VocabPack | undefined {
  return VOCAB_PACKS.find((p) => p.id === packId);
}

export function getPacksForCategory(categoryId: string): VocabPack[] {
  return VOCAB_PACKS.filter((p) => p.categoryId === categoryId);
}
