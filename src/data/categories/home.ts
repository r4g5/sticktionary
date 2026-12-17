import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import bathroomManifestRaw from '../../../assets/stickers/indie-vinyl/bathroom-and-care/manifest.json';
import livingManifestRaw from '../../../assets/stickers/indie-vinyl/living-and-bedroom/manifest.json';
import toolsManifestRaw from '../../../assets/stickers/indie-vinyl/tools-and-diy/manifest.json';

const livingManifest = livingManifestRaw as ManifestMap;
const bathroomManifest = bathroomManifestRaw as ManifestMap;
const toolsManifest = toolsManifestRaw as ManifestMap;

const LIVING_BEDROOM_WORDS: VocabWord[] = [
  buildWord(livingManifest, 'sofa', 'Sofa', '/ˈsəʊ.fə/', 'We relaxed on the cozy teal sofa after dinner.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/sofa.webp')),
  buildWord(livingManifest, 'bed', 'Bed', '/bed/', 'Make your bed right after you wake up.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/bed.webp')),
  buildWord(livingManifest, 'lamp', 'Lamp', '/læmp/', 'Switch on the bedside lamp so you can read.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/lamp.webp')),
  buildWord(livingManifest, 'chair', 'Chair', '/tʃeər/', 'Pull up a wooden chair to the dining table.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/chair.webp')),
  buildWord(livingManifest, 'pillow', 'Pillow', '/ˈpɪl.əʊ/', 'Fluff the striped pillow before lying down.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/pillow.webp')),
  buildWord(livingManifest, 'clock', 'Clock', '/klɒk/', 'The mint alarm clock rang loudly at seven.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/clock.webp')),
  buildWord(livingManifest, 'rug', 'Rug', '/rʌɡ/', 'A colorful woven rug warms up the whole room.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/rug.webp')),
  buildWord(livingManifest, 'bookshelf', 'Bookshelf', '/ˈbʊk.ʃelf/', 'Her wooden bookshelf is packed with novels.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/bookshelf.webp')),
  buildWord(livingManifest, 'candle', 'Candle', '/ˈkæn.dəl/', 'Light a warm candle when the power goes out.', require('../../../assets/stickers/indie-vinyl/living-and-bedroom/candle.webp')),
];

const BATHROOM_CARE_WORDS: VocabWord[] = [
  buildWord(bathroomManifest, 'toothbrush', 'Toothbrush', '/ˈtuːθ.brʌʃ/', 'Remember to pack your blue toothbrush for the trip.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/toothbrush.webp')),
  buildWord(bathroomManifest, 'soap', 'Soap', '/səʊp/', 'Wash your hands thoroughly with warm water and soap.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/soap.webp')),
  buildWord(bathroomManifest, 'towel', 'Towel', '/taʊəl/', 'Grab a clean coral towel from the bathroom stack.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/towel.webp')),
  buildWord(bathroomManifest, 'comb', 'Comb', '/kəʊm/', 'Use a wide comb to tidy your hair after showering.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/comb.webp')),
  buildWord(bathroomManifest, 'mirror', 'Mirror', '/ˈmɪr.ər/', 'She checked her reflection in the brass hand mirror.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/mirror.webp')),
  buildWord(bathroomManifest, 'bathtub', 'Bathtub', '/ˈbɑːθ.tʌb/', 'He filled the white bathtub with hot foamy bubbles.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/bathtub.webp')),
  buildWord(bathroomManifest, 'shampoo', 'Shampoo', '/ʃæmˈpuː/', 'We need a new bottle of shampoo for the shower.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/shampoo.webp')),
  buildWord(bathroomManifest, 'sponge', 'Sponge', '/spʌndʒ/', 'Rinse out the yellow bath sponge when you finish.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/sponge.webp')),
  buildWord(bathroomManifest, 'hairdryer', 'Hairdryer', '/ˈheə.draɪ.ər/', 'Plug in the coral hairdryer to dry your hair quickly.', require('../../../assets/stickers/indie-vinyl/bathroom-and-care/hairdryer.webp')),
];

const TOOLS_DIY_WORDS: VocabWord[] = [
  buildWord(toolsManifest, 'hammer', 'Hammer', '/ˈhæm.ər/', 'Use a claw hammer to tap the nail straight in.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/hammer.webp')),
  buildWord(toolsManifest, 'wrench', 'Wrench', '/rentʃ/', 'Tighten the loose bolt with a silver wrench.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/wrench.webp')),
  buildWord(toolsManifest, 'screwdriver', 'Screwdriver', '/ˈskruː.draɪ.vər/', 'Grab the red screwdriver to fix the cabinet hinge.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/screwdriver.webp')),
  buildWord(toolsManifest, 'saw', 'Saw', '/sɔː/', 'Measure twice before cutting the board with a saw.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/saw.webp')),
  buildWord(toolsManifest, 'ladder', 'Ladder', '/ˈlæd.ər/', 'Climb the wooden ladder carefully to change the bulb.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/ladder.webp')),
  buildWord(toolsManifest, 'flashlight', 'Flashlight', '/ˈflæʃ.laɪt/', 'Keep a yellow flashlight handy for camping nights.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/flashlight.webp')),
  buildWord(toolsManifest, 'padlock', 'Padlock', '/ˈpæd.lɒk/', 'Snap the brass padlock shut on the garden shed.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/padlock.webp')),
  buildWord(toolsManifest, 'drill', 'Drill', '/drɪl/', 'A cordless power drill makes hanging shelves easy.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/drill.webp')),
  buildWord(toolsManifest, 'paintroller', 'Paint Roller', '/ˈpeɪnt ˌrəʊ.lər/', 'Coat the wall smoothly using a wide paint roller.', require('../../../assets/stickers/indie-vinyl/tools-and-diy/paintroller.webp')),
];

export const HOME_PACKS: VocabPack[] = [
  {
    id: 'living-and-bedroom',
    categoryId: 'home',
    title: 'Living & Bedroom',
    subtitle: '9 cozy furniture & room essentials',
    level: 'A1',
    accentColor: '#14B8A6',
    availableNow: true,
    words: LIVING_BEDROOM_WORDS,
  },
  {
    id: 'bathroom-and-care',
    categoryId: 'home',
    title: 'Bathroom & Self-Care',
    subtitle: '9 daily hygiene & bath items',
    level: 'A1',
    accentColor: '#0EA5E9',
    availableNow: true,
    words: BATHROOM_CARE_WORDS,
  },
  {
    id: 'tools-and-diy',
    categoryId: 'home',
    title: 'Tools & DIY',
    subtitle: '9 workshop & home-repair tools',
    level: 'B1',
    accentColor: '#F59E0B',
    availableNow: true,
    isBonusAdvanced: true,
    words: TOOLS_DIY_WORDS,
  },
  {
    id: 'home-mega-pile',
    categoryId: 'home',
    title: 'Home Mega Pile',
    subtitle: 'Boss Challenge • All 27 home & tool stickers at once!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [...LIVING_BEDROOM_WORDS, ...BATHROOM_CARE_WORDS, ...TOOLS_DIY_WORDS],
  },
];
