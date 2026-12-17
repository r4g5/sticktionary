import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import everydayWearManifestRaw from '../../../assets/stickers/indie-vinyl/everyday-wear/manifest.json';
import partsClothingManifestRaw from '../../../assets/stickers/indie-vinyl/parts-of-clothing/manifest.json';
import accessoriesManifestRaw from '../../../assets/stickers/indie-vinyl/weather-and-accessories/manifest.json';

const everydayManifest = everydayWearManifestRaw as ManifestMap;
const accessoriesManifest = accessoriesManifestRaw as ManifestMap;
const partsManifest = partsClothingManifestRaw as ManifestMap;

const EVERYDAY_WEAR_WORDS: VocabWord[] = [
  buildWord(everydayManifest, 'shirt', 'Shirt', '/ʃɜːt/', 'He put on a clean coral shirt for the trip.', require('../../../assets/stickers/indie-vinyl/everyday-wear/shirt.webp')),
  buildWord(everydayManifest, 'jeans', 'Jeans', '/dʒiːnz/', 'Blue denim jeans go with almost everything.', require('../../../assets/stickers/indie-vinyl/everyday-wear/jeans.webp')),
  buildWord(everydayManifest, 'dress', 'Dress', '/dres/', 'She wore a bright yellow floral dress in summer.', require('../../../assets/stickers/indie-vinyl/everyday-wear/dress.webp')),
  buildWord(everydayManifest, 'jacket', 'Jacket', '/ˈdʒæk.ɪt/', 'Zip up your green jacket before going outside.', require('../../../assets/stickers/indie-vinyl/everyday-wear/jacket.webp')),
  buildWord(everydayManifest, 'sweater', 'Sweater', '/ˈswet.ər/', 'A cozy knit sweater keeps you warm in autumn.', require('../../../assets/stickers/indie-vinyl/everyday-wear/sweater.webp')),
  buildWord(everydayManifest, 'shorts', 'Shorts', '/ʃɔːts/', 'Pack a pair of light shorts for the beach.', require('../../../assets/stickers/indie-vinyl/everyday-wear/shorts.webp')),
  buildWord(everydayManifest, 'skirt', 'Skirt', '/skɜːt/', 'The navy pleated skirt matched her white top.', require('../../../assets/stickers/indie-vinyl/everyday-wear/skirt.webp')),
  buildWord(everydayManifest, 'socks', 'Socks', '/sɒks/', 'I always lose one of my striped socks in the wash.', require('../../../assets/stickers/indie-vinyl/everyday-wear/socks.webp')),
  buildWord(everydayManifest, 'sneakers', 'Sneakers', '/ˈsniː.kərz/', 'Lace up your blue sneakers for a long walk.', require('../../../assets/stickers/indie-vinyl/everyday-wear/sneakers.webp')),
];

const ACCESSORIES_WORDS: VocabWord[] = [
  buildWord(accessoriesManifest, 'hat', 'Hat', '/hæt/', 'Wear a red cap hat to block the afternoon sun.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/hat.webp')),
  buildWord(accessoriesManifest, 'scarf', 'Scarf', '/skɑːf/', 'Wrap a warm wool scarf around your neck.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/scarf.webp')),
  buildWord(accessoriesManifest, 'gloves', 'Gloves', '/ɡlʌvz/', 'Put on your knit gloves before building a snowman.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/gloves.webp')),
  buildWord(accessoriesManifest, 'boots', 'Boots', '/buːts/', 'Sturdy brown boots are essential for muddy trails.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/boots.webp')),
  buildWord(accessoriesManifest, 'sunglasses', 'Sunglasses', '/ˈsʌn.ɡlɑː.sɪz/', 'She reached for her sunglasses as the clouds cleared.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/sunglasses.webp')),
  buildWord(accessoriesManifest, 'watch', 'Watch', '/wɒtʃ/', 'He glanced at his silver watch to check the time.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/watch.webp')),
  buildWord(accessoriesManifest, 'umbrella', 'Umbrella', '/ʌmˈbrel.ə/', 'Open your yellow umbrella before the rain starts.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/umbrella.webp')),
  buildWord(accessoriesManifest, 'belt', 'Belt', '/belt/', 'Tighten the brown leather belt one more notch.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/belt.webp')),
  buildWord(accessoriesManifest, 'backpack', 'Backpack', '/ˈbæk.pæk/', 'My teal backpack fits a laptop and water bottle.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/backpack.webp')),
];

const PARTS_OF_CLOTHING_WORDS: VocabWord[] = [
  buildWord(partsManifest, 'zipper', 'Zipper', '/ˈzɪp.ər/', 'The metal zipper on my jacket got stuck.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/zipper.webp')),
  buildWord(partsManifest, 'button', 'Button', '/ˈbʌt.ən/', 'A red button popped off the front of her coat.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/button.webp')),
  buildWord(partsManifest, 'collar', 'Collar', '/ˈkɒl.ər/', 'Straighten your white shirt collar before the photo.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/collar.webp')),
  buildWord(partsManifest, 'pocket', 'Pocket', '/ˈpɒk.ɪt/', 'Check your back denim pocket for the keys.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/pocket.webp')),
  buildWord(partsManifest, 'sleeve', 'Sleeve', '/sliːv/', 'Roll up your shirt sleeve before washing the dishes.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/sleeve.webp')),
  buildWord(partsManifest, 'shoelace', 'Shoelace', '/ˈʃuː.leɪs/', 'Tie your shoelace tightly so you do not trip.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/shoelace.webp')),
  buildWord(partsManifest, 'buckle', 'Buckle', '/ˈbʌk.əl/', 'The brass belt buckle gleamed in the light.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/buckle.webp')),
  buildWord(partsManifest, 'hood', 'Hood', '/hʊd/', 'Pull your gray hood up when the wind gets cold.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/hood.webp')),
  buildWord(partsManifest, 'heel', 'Heel', '/hiːl/', 'Those red shoes have a very tall curved heel.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/heel.webp')),
];

export const CLOTHES_PACKS: VocabPack[] = [
  {
    id: 'everyday-wear',
    categoryId: 'clothes',
    title: 'Everyday Wear',
    subtitle: '9 core wardrobe staples',
    level: 'A1',
    accentColor: '#6366F1',
    availableNow: true,
    words: EVERYDAY_WEAR_WORDS,
  },
  {
    id: 'weather-and-accessories',
    categoryId: 'clothes',
    title: 'Accessories & Cold Gear',
    subtitle: '9 hats, scarves, bags & weather gear',
    level: 'A1',
    accentColor: '#0EA5E9',
    availableNow: true,
    words: ACCESSORIES_WORDS,
  },
  {
    id: 'parts-of-clothing',
    categoryId: 'clothes',
    title: 'Parts of Clothing',
    subtitle: '9 close-up garment details',
    level: 'B1',
    accentColor: '#EC4899',
    availableNow: true,
    isBonusAdvanced: true,
    words: PARTS_OF_CLOTHING_WORDS,
  },
  {
    id: 'clothes-mega-pile',
    categoryId: 'clothes',
    title: 'Clothes Mega Pile',
    subtitle: 'Boss Challenge • All 27 clothing stickers at once!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [...EVERYDAY_WEAR_WORDS, ...ACCESSORIES_WORDS, ...PARTS_OF_CLOTHING_WORDS],
  },
];
