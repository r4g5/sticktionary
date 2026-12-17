import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import emotionsManifestRaw from '../../../assets/stickers/indie-vinyl/emotions-and-feelings/manifest.json';
import jobsManifestRaw from '../../../assets/stickers/indie-vinyl/jobs-and-uniforms/manifest.json';

const jobsManifest = jobsManifestRaw as ManifestMap;
const emotionsManifest = emotionsManifestRaw as ManifestMap;

const JOBS_UNIFORMS_WORDS: VocabWord[] = [
  buildWord(jobsManifest, 'chef', 'Chef', '/ʃef/', 'The smiling chef tasted the sauce with a wooden spoon.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/chef.png')),
  buildWord(jobsManifest, 'doctor', 'Doctor', '/ˈdɒk.tər/', 'The doctor checked her patient chart before the exam.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/doctor.png')),
  buildWord(jobsManifest, 'firefighter', 'Firefighter', '/ˈfaɪə.faɪ.tər/', 'A brave firefighter aimed the water hose at the flames.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/firefighter.png')),
  buildWord(jobsManifest, 'pilot', 'Pilot', '/ˈpaɪ.lət/', 'The airline pilot welcomed every passenger on board.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/pilot.png')),
  buildWord(jobsManifest, 'detective', 'Detective', '/dɪˈtek.tɪv/', 'A clever detective inspected the clues with a magnifying glass.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/detective.png')),
  buildWord(jobsManifest, 'farmer', 'Farmer', '/ˈfɑː.mər/', 'The farmer woke at dawn to harvest fresh vegetables.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/farmer.png')),
  buildWord(jobsManifest, 'teacher', 'Teacher', '/ˈtiː.tʃər/', 'Our English teacher explained the new grammar clearly.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/teacher.png')),
  buildWord(jobsManifest, 'police', 'Police Officer', '/pəˈliːs ˈɒf.ɪ.sər/', 'A friendly police officer helped the children cross safely.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/police.png')),
  buildWord(jobsManifest, 'mechanic', 'Mechanic', '/məˈkæn.ɪk/', 'The mechanic tightened the engine bolt with a silver wrench.', require('../../../assets/stickers/indie-vinyl/jobs-and-uniforms/mechanic.png')),
];

const EMOTIONS_FEELINGS_WORDS: VocabWord[] = [
  buildWord(emotionsManifest, 'happy', 'Happy', '/ˈhæp.i/', 'She felt happy after passing her driving test.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/happy.png')),
  buildWord(emotionsManifest, 'sad', 'Sad', '/sæd/', 'He looked sad when his favorite team lost the match.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/sad.png')),
  buildWord(emotionsManifest, 'angry', 'Angry', '/ˈæŋ.ɡri/', 'Take a deep breath whenever you start to feel angry.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/angry.png')),
  buildWord(emotionsManifest, 'surprised', 'Surprised', '/səˈpraɪzd/', 'Everyone was surprised by the sudden birthday party.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/surprised.png')),
  buildWord(emotionsManifest, 'scared', 'Scared', '/skeəd/', 'The puppy looked scared during the loud thunderstorm.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/scared.png')),
  buildWord(emotionsManifest, 'sleepy', 'Sleepy', '/ˈsliː.pi/', 'He yawned because he was sleepy after a long flight.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/sleepy.png')),
  buildWord(emotionsManifest, 'proud', 'Proud', '/praʊd/', 'She felt proud when she finished her first marathon.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/proud.png')),
  buildWord(emotionsManifest, 'confused', 'Confused', '/kənˈfjuːzd/', 'He looked confused while reading the tricky map.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/confused.png')),
  buildWord(emotionsManifest, 'excited', 'Excited', '/ɪkˈsaɪ.tɪd/', 'The kids were excited to open their holiday gifts.', require('../../../assets/stickers/indie-vinyl/emotions-and-feelings/excited.png')),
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
    id: 'people-mega-pile',
    categoryId: 'people',
    title: 'People & Feelings Mega Pile',
    subtitle: 'Boss Challenge • All 18 jobs & emotions stickers!',
    level: 'A2',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...JOBS_UNIFORMS_WORDS,
      ...EMOTIONS_FEELINGS_WORDS,
    ],
  },
];
