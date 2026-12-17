import type { ImageSource } from 'expo-image';
import type { ArtStyleId, VocabWord } from '@/types/vocab';

export type StickerImageAsset = ImageSource | number;

const CUTE_KAWAII_SKINS: Record<string, StickerImageAsset> = {
  // Fruit & Veg (Part 1)
  apple: require('../../assets/stickers/cute-kawaii/fruit-and-veg/apple.webp'),
  banana: require('../../assets/stickers/cute-kawaii/fruit-and-veg/banana.webp'),
  carrot: require('../../assets/stickers/cute-kawaii/fruit-and-veg/carrot.webp'),
  broccoli: require('../../assets/stickers/cute-kawaii/fruit-and-veg/broccoli.webp'),
  strawberry: require('../../assets/stickers/cute-kawaii/fruit-and-veg/strawberry.webp'),
  avocado: require('../../assets/stickers/cute-kawaii/fruit-and-veg/avocado.webp'),
  grapes: require('../../assets/stickers/cute-kawaii/fruit-and-veg/grapes.webp'),
  corn: require('../../assets/stickers/cute-kawaii/fruit-and-veg/corn.webp'),
  watermelon: require('../../assets/stickers/cute-kawaii/fruit-and-veg/watermelon.webp'),

  // Fruit & Veg (Part 2)
  orange: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/orange.webp'),
  lemon: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/lemon.webp'),
  tomato: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/tomato.webp'),
  potato: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/potato.webp'),
  onion: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/onion.webp'),
  pepper: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/pepper.webp'),
  cucumber: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/cucumber.webp'),
  mushroom: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/mushroom.webp'),
  pear: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/pear.webp'),

  // Fruit & Veg (Part 3)
  cherry: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/cherry.webp'),
  peach: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/peach.webp'),
  pumpkin: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/pumpkin.webp'),
  eggplant: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/eggplant.webp'),
  garlic: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/garlic.webp'),
  lettuce: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/lettuce.webp'),
  radish: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/radish.webp'),
  pea: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/pea.webp'),
  celery: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/celery.webp'),

  // Café & Bakery
  coffee: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/coffee.webp'),
  tea: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/tea.webp'),
  croissant: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/croissant.webp'),
  donut: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/donut.webp'),
  cupcake: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/cupcake.webp'),
  milk: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/milk.webp'),
  juice: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/juice.webp'),
  bread: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/bread.webp'),
  cheese: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/cheese.webp'),

  // Meals & Street Food
  pizza: require('../../assets/stickers/cute-kawaii/meals-and-street-food/pizza.webp'),
  burger: require('../../assets/stickers/cute-kawaii/meals-and-street-food/burger.webp'),
  sushi: require('../../assets/stickers/cute-kawaii/meals-and-street-food/sushi.webp'),
  taco: require('../../assets/stickers/cute-kawaii/meals-and-street-food/taco.webp'),
  noodles: require('../../assets/stickers/cute-kawaii/meals-and-street-food/noodles.webp'),
  salad: require('../../assets/stickers/cute-kawaii/meals-and-street-food/salad.webp'),
  sandwich: require('../../assets/stickers/cute-kawaii/meals-and-street-food/sandwich.webp'),
  soup: require('../../assets/stickers/cute-kawaii/meals-and-street-food/soup.webp'),
  fries: require('../../assets/stickers/cute-kawaii/meals-and-street-food/fries.webp'),

  // Kitchen Gear
  fork: require('../../assets/stickers/cute-kawaii/kitchen-gear/fork.webp'),
  spoon: require('../../assets/stickers/cute-kawaii/kitchen-gear/spoon.webp'),
  knife: require('../../assets/stickers/cute-kawaii/kitchen-gear/knife.webp'),
  mug: require('../../assets/stickers/cute-kawaii/kitchen-gear/mug.webp'),
  teapot: require('../../assets/stickers/cute-kawaii/kitchen-gear/teapot.webp'),
  pan: require('../../assets/stickers/cute-kawaii/kitchen-gear/pan.webp'),
  blender: require('../../assets/stickers/cute-kawaii/kitchen-gear/blender.webp'),
  kettle: require('../../assets/stickers/cute-kawaii/kitchen-gear/kettle.webp'),
  whisk: require('../../assets/stickers/cute-kawaii/kitchen-gear/whisk.webp'),

  // Desserts & Sweets
  cake: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/cake.webp'),
  icecream: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/icecream.webp'),
  cookie: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/cookie.webp'),
  pancake: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/pancake.webp'),
  waffle: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/waffle.webp'),
  chocolate: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/chocolate.webp'),
  lollipop: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/lollipop.webp'),
  honey: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/honey.webp'),
  popcorn: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/popcorn.webp'),

  // Exotic Fruit
  dragonfruit: require('../../assets/stickers/cute-kawaii/exotic-fruit/dragonfruit.webp'),
  pomegranate: require('../../assets/stickers/cute-kawaii/exotic-fruit/pomegranate.webp'),
  papaya: require('../../assets/stickers/cute-kawaii/exotic-fruit/papaya.webp'),
  kiwi: require('../../assets/stickers/cute-kawaii/exotic-fruit/kiwi.webp'),
  mango: require('../../assets/stickers/cute-kawaii/exotic-fruit/mango.webp'),
  pineapple: require('../../assets/stickers/cute-kawaii/exotic-fruit/pineapple.webp'),
  coconut: require('../../assets/stickers/cute-kawaii/exotic-fruit/coconut.webp'),
  fig: require('../../assets/stickers/cute-kawaii/exotic-fruit/fig.webp'),
  lychee: require('../../assets/stickers/cute-kawaii/exotic-fruit/lychee.webp'),
};

/**
 * Per-style sticker image overrides (`wordId -> require('...webp')`).
 * Any word not yet skinned in a secondary style gracefully falls back to `indie-vinyl`.
 */
const STYLE_IMAGE_OVERRIDES: Partial<Record<ArtStyleId, Record<string, StickerImageAsset>>> = {
  'cute-kawaii': CUTE_KAWAII_SKINS,
  'anime-cel': {},
  illustrated: {},
};

/**
 * Resolves the display image for a vocabulary word in the currently active art style,
 * falling back seamlessly to the default `indie-vinyl` sticker when a secondary style
 * does not yet include that word.
 */
export function resolveStickerImage(
  word: Pick<VocabWord, 'id' | 'image'>,
  activeStyle: ArtStyleId,
): StickerImageAsset {
  if (activeStyle === 'indie-vinyl') return word.image;
  return STYLE_IMAGE_OVERRIDES[activeStyle]?.[word.id] ?? word.image;
}

/**
 * Returns how many stickers are currently skinned for a given ArtStyleId.
 */
export function getSkinnedCount(styleId: ArtStyleId, totalLiveWords: number): number {
  if (styleId === 'indie-vinyl') return totalLiveWords;
  return Object.keys(STYLE_IMAGE_OVERRIDES[styleId] ?? {}).length;
}
