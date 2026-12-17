import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import dailyRoutineManifestRaw from '../../../assets/stickers/indie-vinyl/daily-routine-verbs/manifest.json';
import everydayManifestRaw from '../../../assets/stickers/indie-vinyl/everyday-actions/manifest.json';
import outdoorManifestRaw from '../../../assets/stickers/indie-vinyl/outdoor-actions/manifest.json';

const everydayManifest = everydayManifestRaw as ManifestMap;
const dailyRoutineManifest = dailyRoutineManifestRaw as ManifestMap;
const outdoorManifest = outdoorManifestRaw as ManifestMap;

const EVERYDAY_ACTIONS_WORDS: VocabWord[] = [
  buildWord(everydayManifest, 'run', 'Run', '/rʌn/', 'He likes to run two miles in the park every morning.', require('../../../assets/stickers/indie-vinyl/everyday-actions/run.webp')),
  buildWord(everydayManifest, 'jump', 'Jump', '/dʒʌmp/', 'She can jump high enough to touch the top branch.', require('../../../assets/stickers/indie-vinyl/everyday-actions/jump.webp')),
  buildWord(everydayManifest, 'swim', 'Swim', '/swɪm/', 'Put on your goggles and swim across the cool pool.', require('../../../assets/stickers/indie-vinyl/everyday-actions/swim.webp')),
  buildWord(everydayManifest, 'cook', 'Cook', '/kʊk/', 'We love to cook fresh vegetables together on Sundays.', require('../../../assets/stickers/indie-vinyl/everyday-actions/cook.webp')),
  buildWord(everydayManifest, 'read', 'Read', '/riːd/', 'He sat quietly to read a chapter of his favorite book.', require('../../../assets/stickers/indie-vinyl/everyday-actions/read.webp')),
  buildWord(everydayManifest, 'sleep', 'Sleep', '/sliːp/', 'After a long hike, it is easy to sleep peacefully.', require('../../../assets/stickers/indie-vinyl/everyday-actions/sleep.webp')),
  buildWord(everydayManifest, 'paint', 'Paint', '/peɪnt/', 'She used bright colors to paint a sunset on canvas.', require('../../../assets/stickers/indie-vinyl/everyday-actions/paint.webp')),
  buildWord(everydayManifest, 'sing', 'Sing', '/sɪŋ/', 'Everyone stood up to sing the chorus together.', require('../../../assets/stickers/indie-vinyl/everyday-actions/sing.webp')),
  buildWord(everydayManifest, 'dance', 'Dance', '/dɑːns/', 'They began to dance as soon as the music started.', require('../../../assets/stickers/indie-vinyl/everyday-actions/dance.webp')),
];

const DAILY_ROUTINE_WORDS: VocabWord[] = [
  buildWord(dailyRoutineManifest, 'brush', 'Brush', '/brʌʃ/', 'Remember to brush your teeth every morning and night.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/brush.webp')),
  buildWord(dailyRoutineManifest, 'wash', 'Wash', '/wɒʃ/', 'Always wash your hands with soap before dinner.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/wash.webp')),
  buildWord(dailyRoutineManifest, 'eat', 'Eat', '/iːt/', 'We sit down together to eat pasta at seven.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/eat.webp')),
  buildWord(dailyRoutineManifest, 'drink', 'Drink', '/drɪŋk/', 'She likes to drink fresh orange juice with breakfast.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/drink.webp')),
  buildWord(dailyRoutineManifest, 'write', 'Write', '/raɪt/', 'Use a pencil to write the new words in your notebook.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/write.webp')),
  buildWord(dailyRoutineManifest, 'draw', 'Draw', '/drɔː/', 'He loves to draw colorful stars and shapes with crayons.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/draw.webp')),
  buildWord(dailyRoutineManifest, 'laugh', 'Laugh', '/lɑːf/', 'Her funny joke made the whole classroom laugh.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/laugh.webp')),
  buildWord(dailyRoutineManifest, 'cry', 'Cry', '/kraɪ/', 'Sad movies sometimes make people cry.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/cry.webp')),
  buildWord(dailyRoutineManifest, 'wave', 'Wave', '/weɪv/', 'Turn around and wave goodbye to your friends.', require('../../../assets/stickers/indie-vinyl/daily-routine-verbs/wave.webp')),
];

const OUTDOOR_ACTIONS_WORDS: VocabWord[] = [
  buildWord(outdoorManifest, 'climb', 'Climb', '/klaɪm/', 'Wear a sturdy helmet before you climb the rocky cliff.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/climb.webp')),
  buildWord(outdoorManifest, 'ski', 'Ski', '/skiː/', 'In winter, families travel to the mountains to ski.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/ski.webp')),
  buildWord(outdoorManifest, 'surf', 'Surf', '/sɜːf/', 'She learned to surf the morning waves at the beach.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/surf.webp')),
  buildWord(outdoorManifest, 'juggle', 'Juggle', '/ˈdʒʌɡ.əl/', 'The street performer can juggle three bright balls effortlessly.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/juggle.webp')),
  buildWord(outdoorManifest, 'kayak', 'Kayak', '/ˈkaɪ.æk/', 'We paddled a yellow kayak along the quiet river.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/kayak.webp')),
  buildWord(outdoorManifest, 'hike', 'Hike', '/haɪk/', 'Pack water and snacks before you hike up the ridge.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/hike.webp')),
  buildWord(outdoorManifest, 'skate', 'Skate', '/skeɪt/', 'She loves to skate smoothly along the sunny boardwalk.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/skate.webp')),
  buildWord(outdoorManifest, 'knit', 'Knit', '/nɪt/', 'He is learning to knit a warm striped wool scarf.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/knit.webp')),
  buildWord(outdoorManifest, 'garden', 'Garden', '/ˈɡɑː.dən/', 'Every weekend she goes outside to garden and water sprouts.', require('../../../assets/stickers/indie-vinyl/outdoor-actions/garden.webp')),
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
    id: 'daily-routine-verbs',
    categoryId: 'actions',
    title: 'Daily Routine Verbs',
    subtitle: '9 essential morning, study & social verbs',
    level: 'A1',
    accentColor: '#3B82F6',
    availableNow: true,
    words: DAILY_ROUTINE_WORDS,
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
    subtitle: 'Boss Challenge • All 27 action verb stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...EVERYDAY_ACTIONS_WORDS,
      ...DAILY_ROUTINE_WORDS,
      ...OUTDOOR_ACTIONS_WORDS,
    ],
  },
];
