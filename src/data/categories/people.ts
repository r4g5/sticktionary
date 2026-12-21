import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import emotionsManifestRaw from '../../../assets/stickers/indie-vinyl/emotions-and-feelings/manifest.json';
import jobsManifestRaw from '../../../assets/stickers/indie-vinyl/jobs-and-uniforms/manifest.json';
import adjectivesManifestRaw from '../../../assets/stickers/indie-vinyl/visual-adjectives/manifest.json';

const jobsManifest = jobsManifestRaw as ManifestMap;
const emotionsManifest = emotionsManifestRaw as ManifestMap;
const adjectivesManifest = adjectivesManifestRaw as ManifestMap;

const JOBS_UNIFORMS_WORDS: VocabWord[] = [
  buildWord(jobsManifest, 'chef', 'Chef', '/ʃef/', 'The smiling chef tasted the sauce with a wooden spoon.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/chef.webp')),
  buildWord(jobsManifest, 'doctor', 'Doctor', '/ˈdɒk.tər/', 'The doctor checked her patient chart before the exam.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/doctor.webp')),
  buildWord(jobsManifest, 'firefighter', 'Firefighter', '/ˈfaɪə.faɪ.tər/', 'A brave firefighter aimed the water hose at the flames.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/firefighter.webp')),
  buildWord(jobsManifest, 'pilot', 'Pilot', '/ˈpaɪ.lət/', 'The airline pilot welcomed every passenger on board.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/pilot.webp')),
  buildWord(jobsManifest, 'detective', 'Detective', '/dɪˈtek.tɪv/', 'A clever detective inspected the clues with a magnifying glass.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/detective.webp')),
  buildWord(jobsManifest, 'farmer', 'Farmer', '/ˈfɑː.mər/', 'The farmer woke at dawn to harvest fresh vegetables.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/farmer.webp')),
  buildWord(jobsManifest, 'teacher', 'Teacher', '/ˈtiː.tʃər/', 'Our English teacher explained the new grammar clearly.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/teacher.webp')),
  buildWord(jobsManifest, 'police', 'Police Officer', '/pəˈliːs ˈɒf.ɪ.sər/', 'A friendly police officer helped the children cross safely.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/police.webp')),
  buildWord(jobsManifest, 'mechanic', 'Mechanic', '/məˈkæn.ɪk/', 'The mechanic tightened the engine bolt with a silver wrench.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/mechanic.webp')),
];

const EMOTIONS_FEELINGS_WORDS: VocabWord[] = [
  buildWord(emotionsManifest, 'happy', 'Happy', '/ˈhæp.i/', 'She felt happy after passing her driving test.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/happy.webp')),
  buildWord(emotionsManifest, 'sad', 'Sad', '/sæd/', 'He looked sad when his favorite team lost the match.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/sad.webp')),
  buildWord(emotionsManifest, 'angry', 'Angry', '/ˈæŋ.ɡri/', 'Take a deep breath whenever you start to feel angry.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/angry.webp')),
  buildWord(emotionsManifest, 'surprised', 'Surprised', '/səˈpraɪzd/', 'Everyone was surprised by the sudden birthday party.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/surprised.webp')),
  buildWord(emotionsManifest, 'scared', 'Scared', '/skeəd/', 'The puppy looked scared during the loud thunderstorm.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/scared.webp')),
  buildWord(emotionsManifest, 'sleepy', 'Sleepy', '/ˈsliː.pi/', 'He yawned because he was sleepy after a long flight.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/sleepy.webp')),
  buildWord(emotionsManifest, 'proud', 'Proud', '/praʊd/', 'She felt proud when she finished her first marathon.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/proud.webp')),
  buildWord(emotionsManifest, 'confused', 'Confused', '/kənˈfjuːzd/', 'He looked confused while reading the tricky map.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/confused.webp')),
  buildWord(emotionsManifest, 'excited', 'Excited', '/ɪkˈsaɪ.tɪd/', 'The kids were excited to open their holiday gifts.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/excited.webp')),
];

const VISUAL_ADJECTIVES_WORDS: VocabWord[] = [
  buildWord(adjectivesManifest, 'hot', 'Hot', '/hɒt/', 'Be careful, the soup is still piping hot.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/hot.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'cold', 'Cold', '/kəʊld/', 'Put on a warm coat because it is freezing cold.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/cold.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'heavy', 'Heavy', '/ˈhev.i/', 'That metal suitcase is too heavy to lift alone.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/heavy.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'empty', 'Empty', '/ˈemp.ti/', 'The cookie jar is completely empty now.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/empty.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'full', 'Full', '/fʊl/', 'She poured the glass until it was full.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/full.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'wet', 'Wet', '/wet/', 'My shoes got soaked and wet in the rain.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/wet.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'broken', 'Broken', '/ˈbrəʊ.kən/', 'He glued the broken mug back together.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/broken.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'dirty', 'Dirty', '/ˈdɜː.ti/', 'Please take off your dirty boots by the door.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/dirty.webp'), 'adjective'),
  buildWord(adjectivesManifest, 'sharp', 'Sharp', '/ʃɑːp/', 'Use a sharp knife to slice the tomatoes cleanly.', require('../../../assets/stickers/indie-vinyl/visual-adjectives/sharp.webp'), 'adjective'),
];

export const PEOPLE_PACKS: VocabPack[] = [
  {
    id: 'jobs-and-uniforms',
    categoryId: 'people',
    title: 'Jobs & Uniforms',
    subtitle: '9 everyday careers & community helpers',
    level: 'A1',
    accentColor: '#F59E0B',
    availableNow: true,
    words: JOBS_UNIFORMS_WORDS,
  },
  {
    id: 'emotions-and-feelings',
    categoryId: 'people',
    title: 'Emotions & Feelings',
    subtitle: '9 expressive mood & feeling words',
    level: 'A1',
    accentColor: '#EC4899',
    availableNow: true,
    words: EMOTIONS_FEELINGS_WORDS,
  },
  {
    id: 'visual-adjectives',
    categoryId: 'people',
    title: 'Visual Adjectives',
    subtitle: '9 expressive everyday states & opposites',
    level: 'A1',
    accentColor: '#EF4444',
    availableNow: true,
    words: VISUAL_ADJECTIVES_WORDS,
  },
  {
    id: 'people-mega-pile',
    categoryId: 'people',
    title: 'People & Feelings Mega Pile',
    subtitle: 'Boss Challenge • All 27 jobs, feelings & states stickers!',
    level: 'A2',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...JOBS_UNIFORMS_WORDS,
      ...EMOTIONS_FEELINGS_WORDS,
      ...VISUAL_ADJECTIVES_WORDS,
    ],
  },
];
