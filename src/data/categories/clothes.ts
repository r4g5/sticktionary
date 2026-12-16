import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import everydayWearManifestRaw from '../../../assets/stickers/indie-vinyl/everyday-wear/manifest.json';
import partsClothingManifestRaw from '../../../assets/stickers/indie-vinyl/parts-of-clothing/manifest.json';
import accessoriesManifestRaw from '../../../assets/stickers/indie-vinyl/weather-and-accessories/manifest.json';

const everydayManifest = everydayWearManifestRaw as ManifestMap;
const accessoriesManifest = accessoriesManifestRaw as ManifestMap;
const partsManifest = partsClothingManifestRaw as ManifestMap;

const EVERYDAY_WEAR_WORDS: VocabWord[] = [
  buildWord(everydayManifest, 'shirt', 'Shirt', '/ʃɜːt/', 'He put on a clean coral shirt for the trip.', require('../../../assets/stickers/indie-vinyl/everyday-wear/shirt.png')),
  buildWord(everydayManifest, 'jeans', 'Jeans', '/dʒiːnz/', 'Blue denim jeans go with almost everything.', require('../../../assets/stickers/indie-vinyl/everyday-wear/jeans.png')),
  buildWord(everydayManifest, 'dress', 'Dress', '/dres/', 'She wore a bright yellow floral dress in summer.', require('../../../assets/stickers/indie-vinyl/everyday-wear/dress.png')),
  buildWord(everydayManifest, 'jacket', 'Jacket', '/ˈdʒæk.ɪt/', 'Zip up your green jacket before going outside.', require('../../../assets/stickers/indie-vinyl/everyday-wear/jacket.png')),
  buildWord(everydayManifest, 'sweater', 'Sweater', '/ˈswet.ər/', 'A cozy knit sweater keeps you warm in autumn.', require('../../../assets/stickers/indie-vinyl/everyday-wear/sweater.png')),
  buildWord(everydayManifest, 'shorts', 'Shorts', '/ʃɔːts/', 'Pack a pair of light shorts for the beach.', require('../../../assets/stickers/indie-vinyl/everyday-wear/shorts.png')),
  buildWord(everydayManifest, 'skirt', 'Skirt', '/skɜːt/', 'The navy pleated skirt matched her white top.', require('../../../assets/stickers/indie-vinyl/everyday-wear/skirt.png')),
  buildWord(everydayManifest, 'socks', 'Socks', '/sɒks/', 'I always lose one of my striped socks in the wash.', require('../../../assets/stickers/indie-vinyl/everyday-wear/socks.png')),
  buildWord(everydayManifest, 'sneakers', 'Sneakers', '/ˈsniː.kərz/', 'Lace up your blue sneakers for a long walk.', require('../../../assets/stickers/indie-vinyl/everyday-wear/sneakers.png')),
];

const ACCESSORIES_WORDS: VocabWord[] = [
  buildWord(accessoriesManifest, 'hat', 'Hat', '/hæt/', 'Wear a red cap hat to block the afternoon sun.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/hat.png')),
  buildWord(accessoriesManifest, 'scarf', 'Scarf', '/skɑːf/', 'Wrap a warm wool scarf around your neck.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/scarf.png')),
  buildWord(accessoriesManifest, 'gloves', 'Gloves', '/ɡlʌvz/', 'Put on your knit gloves before building a snowman.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/gloves.png')),
  buildWord(accessoriesManifest, 'boots', 'Boots', '/buːts/', 'Sturdy brown boots are essential for muddy trails.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/boots.png')),
  buildWord(accessoriesManifest, 'sunglasses', 'Sunglasses', '/ˈsʌn.ɡlɑː.sɪz/', 'She reached for her sunglasses as the clouds cleared.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/sunglasses.png')),
  buildWord(accessoriesManifest, 'watch', 'Watch', '/wɒtʃ/', 'He glanced at his silver watch to check the time.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/watch.png')),
  buildWord(accessoriesManifest, 'umbrella', 'Umbrella', '/ʌmˈbrel.ə/', 'Open your yellow umbrella before the rain starts.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/umbrella.png')),
  buildWord(accessoriesManifest, 'belt', 'Belt', '/belt/', 'Tighten the brown leather belt one more notch.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/belt.png')),
  buildWord(accessoriesManifest, 'backpack', 'Backpack', '/ˈbæk.pæk/', 'My teal backpack fits a laptop and water bottle.', require('../../../assets/stickers/indie-vinyl/weather-and-accessories/backpack.png')),
];

const PARTS_OF_CLOTHING_WORDS: VocabWord[] = [
  buildWord(partsManifest, 'zipper', 'Zipper', '/ˈzɪp.ər/', 'The metal zipper on my jacket got stuck.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/zipper.png')),
  buildWord(partsManifest, 'button', 'Button', '/ˈbʌt.ən/', 'A red button popped off the front of her coat.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/button.png')),
  buildWord(partsManifest, 'collar', 'Collar', '/ˈkɒl.ər/', 'Straighten your white shirt collar before the photo.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/collar.png')),
  buildWord(partsManifest, 'pocket', 'Pocket', '/ˈpɒk.ɪt/', 'Check your back denim pocket for the keys.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/pocket.png')),
  buildWord(partsManifest, 'sleeve', 'Sleeve', '/sliːv/', 'Roll up your shirt sleeve before washing the dishes.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/sleeve.png')),
  buildWord(partsManifest, 'shoelace', 'Shoelace', '/ˈʃuː.leɪs/', 'Tie your shoelace tightly so you do not trip.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/shoelace.png')),
  buildWord(partsManifest, 'buckle', 'Buckle', '/ˈbʌk.əl/', 'The brass belt buckle gleamed in the light.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/buckle.png')),
  buildWord(partsManifest, 'hood', 'Hood', '/hʊd/', 'Pull your gray hood up when the wind gets cold.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/hood.png')),
  buildWord(partsManifest, 'heel', 'Heel', '/hiːl/', 'Those red shoes have a very tall curved heel.', require('../../../assets/stickers/indie-vinyl/parts-of-clothing/heel.png')),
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
