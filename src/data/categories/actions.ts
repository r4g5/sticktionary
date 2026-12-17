import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import everydayManifestRaw from '../../../assets/stickers/indie-vinyl/everyday-actions/manifest.json';
import outdoorManifestRaw from '../../../assets/stickers/indie-vinyl/outdoor-actions/manifest.json';

const everydayManifest = everydayManifestRaw as ManifestMap;
const outdoorManifest = outdoorManifestRaw as ManifestMap;

const EVERYDAY_ACTIONS_WORDS: VocabWord[] = [
  buildWord(everydayManifest, 'run', 'Run', '/rʌn/', 'He likes to run two miles in the park every morning.', require('../../../assets/stickers/indie-vinyl/everyday-actions/run.png')),
  buildWord(everydayManifest, 'jump', 'Jump', '/dʒʌmp/', 'She can jump high enough to touch the top branch.', require('../../../assets/stickers/indie-vinyl/everyday-actions/jump.png')),
  buildWord(everydayManifest, 'swim', 'Swim', '/swɪm/', 'Put on your goggles and swim across the cool pool.', require('../../../assets/stickers/indie-vinyl/everyday-actions/swim.png')),
  buildWord(everydayManifest, 'cook', 'Cook', '/kʊk/', 'We love to cook fresh vegetables together on Sundays.', require('../../../assets/stickers/indie-vinyl/everyday-actions/cook.png')),
  buildWord(everydayManifest, 'read', 'Read', '/riːd/', 'He sat quietly to read a chapter of his favorite book.', require('../../../assets/stickers/indie-vinyl/everyday-actions/read.png')),
  buildWord(everydayManifest, 'sleep', 'Sleep', '/sliːp/', 'After a long hike, it is easy to sleep peacefully.', require('../../../assets/stickers/indie-vinyl/everyday-actions/sleep.png')),
  buildWord(everydayManifest, 'paint', 'Paint', '/peɪnt/', 'She used bright colors to paint a sunset on canvas.', require('../../../assets/stickers/indie-vinyl/everyday-actions/paint.png')),
  buildWord(everydayManifest, 'sing', 'Sing', '/sɪŋ/', 'Everyone stood up to sing the chorus together.', require('../../../assets/stickers/indie-vinyl/everyday-actions/sing.png')),
  buildWord(everydayManifest, 'dance', 'Dance', '/dɑːns/', 'They began to dance as soon as the music started.', require('../../../assets/stickers/indie-vinyl/everyday-actions/dance.png')),
];

const OUTDOOR_ACTIONS_WORDS: VocabWord[] = [
  buildWord(outdoorManifest, 'climb', 'Climb', '/klaɪm/', 'Wear a sturdy helmet before you climb the rocky cliff.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/climb.png')),
  buildWord(outdoorManifest, 'ski', 'Ski', '/skiː/', 'In winter, families travel to the mountains to ski.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/ski.png')),
  buildWord(outdoorManifest, 'surf', 'Surf', '/sɜːf/', 'She learned to surf the morning waves at the beach.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/surf.png')),
  buildWord(outdoorManifest, 'juggle', 'Juggle', '/ˈdʒʌɡ.əl/', 'The street performer can juggle three bright balls effortlessly.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/juggle.png')),
  buildWord(outdoorManifest, 'kayak', 'Kayak', '/ˈkaɪ.æk/', 'We paddled a yellow kayak along the quiet river.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/kayak.png')),
  buildWord(outdoorManifest, 'hike', 'Hike', '/haɪk/', 'Pack water and snacks before you hike up the ridge.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/hike.png')),
  buildWord(outdoorManifest, 'skate', 'Skate', '/skeɪt/', 'She loves to skate smoothly along the sunny boardwalk.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/skate.png')),
  buildWord(outdoorManifest, 'knit', 'Knit', '/nɪt/', 'He is learning to knit a warm striped wool scarf.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/knit.png')),
  buildWord(outdoorManifest, 'garden', 'Garden', '/ˈɡɑː.dən/', 'Every weekend she goes outside to garden and water sprouts.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/garden.png')),
];

export const ACTIONS_PACKS: VocabPack[] = [
  {
    id: 'everyday-actions',
    categoryId: 'actions',
    title: 'Everyday Actions',
    subtitle: '9 essential daily movement & hobby verbs',
    level: 'A1',
    accentColor: '#EF4444',
    availableNow: true,
    words: EVERYDAY_ACTIONS_WORDS,
  },
  {
    id: 'outdoor-actions',
    categoryId: 'actions',
    title: 'Active Verbs',
    subtitle: '9 outdoor, adventure & craft action verbs',
    level: 'B1',
    accentColor: '#F97316',
    availableNow: true,
    isBonusAdvanced: true,
    words: OUTDOOR_ACTIONS_WORDS,
  },
  {
    id: 'actions-mega-pile',
    categoryId: 'actions',
    title: 'Action Verbs Mega Pile',
    subtitle: 'Boss Challenge • All 18 action verb stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...EVERYDAY_ACTIONS_WORDS,
      ...OUTDOOR_ACTIONS_WORDS,
    ],
  },
];
