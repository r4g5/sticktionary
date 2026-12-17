import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import bodyFaceManifestRaw from '../../../assets/stickers/indie-vinyl/body-and-face/manifest.json';
import healthMedicalManifestRaw from '../../../assets/stickers/indie-vinyl/health-and-medical/manifest.json';

const bodyManifest = bodyFaceManifestRaw as ManifestMap;
const healthManifest = healthMedicalManifestRaw as ManifestMap;

const BODY_FACE_WORDS: VocabWord[] = [
  buildWord(bodyManifest, 'eye', 'Eye', '/aɪ/', 'She blinked her bright blue eye in the sunlight.', require('../../../assets/stickers/indie-vinyl/body-and-face/eye.webp')),
  buildWord(bodyManifest, 'ear', 'Ear', '/ɪər/', 'Cup your hand behind your ear to hear the distant music.', require('../../../assets/stickers/indie-vinyl/body-and-face/ear.webp')),
  buildWord(bodyManifest, 'nose', 'Nose', '/nəʊz/', 'He sniffed the fresh bread with his nose.', require('../../../assets/stickers/indie-vinyl/body-and-face/nose.webp')),
  buildWord(bodyManifest, 'hand', 'Hand', '/hænd/', 'Raise your hand when you know the answer.', require('../../../assets/stickers/indie-vinyl/body-and-face/hand.webp')),
  buildWord(bodyManifest, 'foot', 'Foot', '/fʊt/', 'Slip your bare foot into the warm sand.', require('../../../assets/stickers/indie-vinyl/body-and-face/foot.webp')),
  buildWord(bodyManifest, 'tooth', 'Tooth', '/tuːθ/', 'Brush every tooth carefully before going to bed.', require('../../../assets/stickers/indie-vinyl/body-and-face/tooth.webp')),
  buildWord(bodyManifest, 'heart', 'Heart', '/hɑːt/', 'Your heart beats faster when you sprint up the stairs.', require('../../../assets/stickers/indie-vinyl/body-and-face/heart.webp')),
  buildWord(bodyManifest, 'brain', 'Brain', '/breɪn/', 'Learning new words every day keeps your brain sharp.', require('../../../assets/stickers/indie-vinyl/body-and-face/brain.webp')),
  buildWord(bodyManifest, 'bone', 'Bone', '/bəʊn/', 'Milk and exercise help every bone stay strong.', require('../../../assets/stickers/indie-vinyl/body-and-face/bone.webp')),
];

const HEALTH_MEDICAL_WORDS: VocabWord[] = [
  buildWord(healthManifest, 'stethoscope', 'Stethoscope', '/ˈsteθ.ə.skəʊp/', 'The doctor listened to her heartbeat with a stethoscope.', require('../../../assets/stickers/indie-vinyl/health-and-medical/stethoscope.webp')),
  buildWord(healthManifest, 'bandage', 'Bandage', '/ˈbæn.dɪdʒ/', 'Put a clean bandage over the scraped knee.', require('../../../assets/stickers/indie-vinyl/health-and-medical/bandage.webp')),
  buildWord(healthManifest, 'syringe', 'Syringe', '/sɪˈrɪndʒ/', 'The nurse prepared the vaccine in a sterile syringe.', require('../../../assets/stickers/indie-vinyl/health-and-medical/syringe.webp')),
  buildWord(healthManifest, 'firstaid', 'First Aid Kit', '/ˌfɜːst ˈeɪd kɪt/', 'Keep a white first aid kit handy in the car trunk.', require('../../../assets/stickers/indie-vinyl/health-and-medical/firstaid.webp')),
  buildWord(healthManifest, 'crutch', 'Crutch', '/krʌtʃ/', 'He used an aluminum crutch while his ankle healed.', require('../../../assets/stickers/indie-vinyl/health-and-medical/crutch.webp')),
  buildWord(healthManifest, 'wheelchair', 'Wheelchair', '/ˈwiːl.tʃeər/', 'The museum entrance has a smooth ramp for a wheelchair.', require('../../../assets/stickers/indie-vinyl/health-and-medical/wheelchair.webp')),
  buildWord(healthManifest, 'capsule', 'Capsule', '/ˈkæp.sjuːl/', 'Swallow one red-and-white capsule with a glass of water.', require('../../../assets/stickers/indie-vinyl/health-and-medical/capsule.webp')),
  buildWord(healthManifest, 'ambulance', 'Ambulance', '/ˈæm.bjʊ.ləns/', 'Cars pulled over as the siren of the ambulance approached.', require('../../../assets/stickers/indie-vinyl/health-and-medical/ambulance.webp')),
  buildWord(healthManifest, 'mask', 'Mask', '/mɑːsk/', 'The dentist put on a blue medical mask before starting.', require('../../../assets/stickers/indie-vinyl/health-and-medical/mask.webp')),
];

export const BODY_HEALTH_PACKS: VocabPack[] = [
  {
    id: 'body-and-face',
    categoryId: 'body-health',
    title: 'Body & Face',
    subtitle: '9 everyday human body & anatomy words',
    level: 'A1',
    accentColor: '#EC4899',
    availableNow: true,
    words: BODY_FACE_WORDS,
  },
  {
    id: 'health-and-medical',
    categoryId: 'body-health',
    title: 'Doctor & First Aid',
    subtitle: '9 clinic, care & emergency medical items',
    level: 'B1',
    accentColor: '#EF4444',
    availableNow: true,
    isBonusAdvanced: true,
    words: HEALTH_MEDICAL_WORDS,
  },
  {
    id: 'body-health-mega-pile',
    categoryId: 'body-health',
    title: 'Body & Health Mega Pile',
    subtitle: 'Boss Challenge • All 18 body & medical stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...BODY_FACE_WORDS,
      ...HEALTH_MEDICAL_WORDS,
    ],
  },
];
