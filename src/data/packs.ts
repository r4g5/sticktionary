import type { ImageSource } from 'expo-image';
import type {
  StickerManifestEntry,
  VocabCategory,
  VocabPack,
  VocabWord,
} from '@/types/vocab';
import cafeBakeryManifestRaw from '../../assets/stickers/indie-vinyl/cafe-and-bakery/manifest.json';
import fruitVegManifestRaw from '../../assets/stickers/indie-vinyl/fruit-and-veg/manifest.json';
import kitchenGearManifestRaw from '../../assets/stickers/indie-vinyl/kitchen-gear/manifest.json';
import mealsManifestRaw from '../../assets/stickers/indie-vinyl/meals-and-street-food/manifest.json';

type ManifestMap = Record<string, StickerManifestEntry>;

const fruitVegManifest = fruitVegManifestRaw as ManifestMap;
const cafeBakeryManifest = cafeBakeryManifestRaw as ManifestMap;
const mealsManifest = mealsManifestRaw as ManifestMap;
const kitchenGearManifest = kitchenGearManifestRaw as ManifestMap;

function buildWord(
  manifest: ManifestMap,
  id: string,
  word: string,
  phonetic: string,
  example: string,
  image: ImageSource | number,
): VocabWord {
  const m = manifest[id];
  return {
    id,
    word,
    phonetic,
    partOfSpeech: 'noun',
    example,
    image,
    width: m.width,
    height: m.height,
    hitmaskSize: m.hitmaskSize,
    hitmaskHex: m.hitmaskHex,
  };
}

const FRUIT_VEG_WORDS: VocabWord[] = [
  buildWord(fruitVegManifest, 'apple', 'Apple', '/ˈæp.əl/', 'She packed a crisp red apple for lunch.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/apple.png')),
  buildWord(fruitVegManifest, 'banana', 'Banana', '/bəˈnɑː.nə/', 'I slice a banana onto my morning oats.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/banana.png')),
  buildWord(fruitVegManifest, 'carrot', 'Carrot', '/ˈkær.ət/', 'Chop the carrot into thin rounds for the soup.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/carrot.png')),
  buildWord(fruitVegManifest, 'broccoli', 'Broccoli', '/ˈbrɒk.əl.i/', 'Steamed broccoli goes great with garlic.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/broccoli.png')),
  buildWord(fruitVegManifest, 'strawberry', 'Strawberry', '/ˈstrɔː.bər.i/', 'Each strawberry was sweet and juicy.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/strawberry.png')),
  buildWord(fruitVegManifest, 'avocado', 'Avocado', '/ˌæv.əˈkɑː.dəʊ/', 'Spread ripe avocado on warm toast.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/avocado.png')),
  buildWord(fruitVegManifest, 'grapes', 'Grapes', '/ɡreɪps/', 'He snacked on a cold bunch of purple grapes.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/grapes.png')),
  buildWord(fruitVegManifest, 'corn', 'Corn', '/kɔːn/', 'We grilled sweet corn at the picnic.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/corn.png')),
  buildWord(fruitVegManifest, 'watermelon', 'Watermelon', '/ˈwɔː.tə.mel.ən/', 'Nothing beats cold watermelon in summer.', require('../../assets/stickers/indie-vinyl/fruit-and-veg/watermelon.png')),
];

const CAFE_BAKERY_WORDS: VocabWord[] = [
  buildWord(cafeBakeryManifest, 'coffee', 'Coffee', '/ˈkɒf.i/', 'I grabbed a hot coffee on the way to work.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/coffee.png')),
  buildWord(cafeBakeryManifest, 'tea', 'Tea', '/tiː/', 'Would you like a cup of green tea?', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/tea.png')),
  buildWord(cafeBakeryManifest, 'croissant', 'Croissant', '/ˈkwæs.ɒ̃/', 'The bakery sells warm butter croissants.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/croissant.png')),
  buildWord(cafeBakeryManifest, 'donut', 'Donut', '/ˈdəʊ.nʌt/', 'She chose a pink donut with sprinkles.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/donut.png')),
  buildWord(cafeBakeryManifest, 'cupcake', 'Cupcake', '/ˈkʌp.keɪk/', 'There is a cherry on top of the cupcake.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/cupcake.png')),
  buildWord(cafeBakeryManifest, 'milk', 'Milk', '/mɪlk/', 'We need a fresh carton of milk from the shop.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/milk.png')),
  buildWord(cafeBakeryManifest, 'juice', 'Juice', '/dʒuːs/', 'Fresh orange juice is my favorite breakfast drink.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/juice.png')),
  buildWord(cafeBakeryManifest, 'bread', 'Bread', '/bred/', 'The smell of freshly baked bread filled the room.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/bread.png')),
  buildWord(cafeBakeryManifest, 'cheese', 'Cheese', '/tʃiːz/', 'Add a slice of yellow cheese to the sandwich.', require('../../assets/stickers/indie-vinyl/cafe-and-bakery/cheese.png')),
];

const MEALS_WORDS: VocabWord[] = [
  buildWord(mealsManifest, 'pizza', 'Pizza', '/ˈpiːt.sə/', 'Let us share a pepperoni pizza tonight.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/pizza.png')),
  buildWord(mealsManifest, 'burger', 'Burger', '/ˈbɜː.ɡər/', 'He ordered a cheeseburger with extra lettuce.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/burger.png')),
  buildWord(mealsManifest, 'sushi', 'Sushi', '/ˈsuː.ʃi/', 'Salmon and avocado sushi is delicious.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/sushi.png')),
  buildWord(mealsManifest, 'taco', 'Taco', '/ˈtæk.əʊ/', 'We tried crunchy street tacos at the market.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/taco.png')),
  buildWord(mealsManifest, 'noodles', 'Noodles', '/ˈnuː.dəlz/', 'She ate a steaming bowl of ramen noodles.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/noodles.png')),
  buildWord(mealsManifest, 'salad', 'Salad', '/ˈsæl.əd/', 'A crisp green salad makes a light lunch.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/salad.png')),
  buildWord(mealsManifest, 'sandwich', 'Sandwich', '/ˈsæn.wɪdʒ/', 'I cut the club sandwich into triangles.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/sandwich.png')),
  buildWord(mealsManifest, 'soup', 'Soup', '/suːp/', 'Warm tomato soup is perfect on a rainy day.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/soup.png')),
  buildWord(mealsManifest, 'fries', 'Fries', '/fraɪz/', 'The golden fries came hot and salty.', require('../../assets/stickers/indie-vinyl/meals-and-street-food/fries.png')),
];

const KITCHEN_GEAR_WORDS: VocabWord[] = [
  buildWord(kitchenGearManifest, 'fork', 'Fork', '/fɔːk/', 'Place the fork on the left side of the plate.', require('../../assets/stickers/indie-vinyl/kitchen-gear/fork.png')),
  buildWord(kitchenGearManifest, 'spoon', 'Spoon', '/spuːn/', 'Use a spoon to stir the hot soup.', require('../../assets/stickers/indie-vinyl/kitchen-gear/spoon.png')),
  buildWord(kitchenGearManifest, 'knife', 'Knife', '/naɪf/', 'Be careful with that sharp chef knife.', require('../../assets/stickers/indie-vinyl/kitchen-gear/knife.png')),
  buildWord(kitchenGearManifest, 'mug', 'Mug', '/mʌɡ/', 'My favorite teal mug keeps drinks warm.', require('../../assets/stickers/indie-vinyl/kitchen-gear/mug.png')),
  buildWord(kitchenGearManifest, 'teapot', 'Teapot', '/ˈtiː.pɒt/', 'She poured tea from a red ceramic teapot.', require('../../assets/stickers/indie-vinyl/kitchen-gear/teapot.png')),
  buildWord(kitchenGearManifest, 'pan', 'Pan', '/pæn/', 'Heat a little oil in the frying pan.', require('../../assets/stickers/indie-vinyl/kitchen-gear/pan.png')),
  buildWord(kitchenGearManifest, 'blender', 'Blender', '/ˈblen.dər/', 'Toss fruit and yogurt into the blender.', require('../../assets/stickers/indie-vinyl/kitchen-gear/blender.png')),
  buildWord(kitchenGearManifest, 'kettle', 'Kettle', '/ˈket.əl/', 'The kettle whistled when the water boiled.', require('../../assets/stickers/indie-vinyl/kitchen-gear/kettle.png')),
  buildWord(kitchenGearManifest, 'whisk', 'Whisk', '/wɪsk/', 'Beat the eggs quickly with a metal whisk.', require('../../assets/stickers/indie-vinyl/kitchen-gear/whisk.png')),
];

const ALL_FOOD_WORDS: VocabWord[] = [
  ...FRUIT_VEG_WORDS,
  ...CAFE_BAKERY_WORDS,
  ...MEALS_WORDS,
  ...KITCHEN_GEAR_WORDS,
];

export const VOCAB_PACKS: VocabPack[] = [
  {
    id: 'fruit-and-veg',
    categoryId: 'food',
    title: 'Fruit & Veg',
    subtitle: '9 everyday produce staples',
    level: 'A1',
    accentColor: '#EF5350',
    availableNow: true,
    words: FRUIT_VEG_WORDS,
  },
  {
    id: 'cafe-and-bakery',
    categoryId: 'food',
    title: 'Café & Bakery',
    subtitle: '9 drinks, pastries & breakfast items',
    level: 'A1',
    accentColor: '#D97706',
    availableNow: true,
    words: CAFE_BAKERY_WORDS,
  },
  {
    id: 'meals-and-street-food',
    categoryId: 'food',
    title: 'Meals & Street Food',
    subtitle: '9 restaurant & takeaway favorites',
    level: 'A1',
    accentColor: '#F97316',
    availableNow: true,
    words: MEALS_WORDS,
  },
  {
    id: 'kitchen-gear',
    categoryId: 'food',
    title: 'Kitchen Gear',
    subtitle: '9 utensils, cookware & appliances',
    level: 'A2',
    accentColor: '#0EA5E9',
    availableNow: true,
    words: KITCHEN_GEAR_WORDS,
  },
  {
    id: 'food-mega-pile',
    categoryId: 'food',
    title: 'Food Mega Pile',
    subtitle: 'Boss Challenge • All 36 food stickers at once!',
    level: 'A2',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: ALL_FOOD_WORDS,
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
    description: '36 stickers across 4 packs + Mega Pile',
    emoji: '🍎',
    accentColor: '#FF6B4A',
    packIds: [
      'fruit-and-veg',
      'cafe-and-bakery',
      'meals-and-street-food',
      'kitchen-gear',
      'food-mega-pile',
    ],
  },
  {
    id: 'animals',
    title: 'Animals & Nature',
    description: 'Pets, wildlife, ocean & weather',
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
