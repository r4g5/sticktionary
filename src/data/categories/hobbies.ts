import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import musicArtManifestRaw from '../../../assets/stickers/indie-vinyl/music-and-art/manifest.json';
import rareInstrumentsManifestRaw from '../../../assets/stickers/indie-vinyl/rare-instruments/manifest.json';
import sportsGearManifestRaw from '../../../assets/stickers/indie-vinyl/sports-gear/manifest.json';

const sportsManifest = sportsGearManifestRaw as ManifestMap;
const musicArtManifest = musicArtManifestRaw as ManifestMap;
const rareManifest = rareInstrumentsManifestRaw as ManifestMap;

const SPORTS_GEAR_WORDS: VocabWord[] = [
  buildWord(sportsManifest, 'basketball', 'Basketball', '/ˈbɑː.skɪt.bɔːl/', 'He bounced the orange basketball across the court.', require('../../../assets/stickers/indie-vinyl/sports-gear/basketball.png')),
  buildWord(sportsManifest, 'football', 'Football', '/ˈfʊt.bɔːl/', 'She kicked the football straight into the top corner.', require('../../../assets/stickers/indie-vinyl/sports-gear/football.png')),
  buildWord(sportsManifest, 'tennis', 'Tennis', '/ˈten.ɪs/', 'Grab your racket for a quick game of tennis.', require('../../../assets/stickers/indie-vinyl/sports-gear/tennis.png')),
  buildWord(sportsManifest, 'skateboard', 'Skateboard', '/ˈskeɪt.bɔːd/', 'He practiced jumping curbs on his colorful skateboard.', require('../../../assets/stickers/indie-vinyl/sports-gear/skateboard.png')),
  buildWord(sportsManifest, 'helmet', 'Helmet', '/ˈhel.mɪt/', 'Always buckle your red helmet before riding a bike.', require('../../../assets/stickers/indie-vinyl/sports-gear/helmet.png')),
  buildWord(sportsManifest, 'trophy', 'Trophy', '/ˈtrəʊ.fi/', 'The winning team lifted the golden trophy together.', require('../../../assets/stickers/indie-vinyl/sports-gear/trophy.png')),
  buildWord(sportsManifest, 'dumbbell', 'Dumbbell', '/ˈdʌm.bel/', 'She lifted a light dumbbell during her morning workout.', require('../../../assets/stickers/indie-vinyl/sports-gear/dumbbell.png')),
  buildWord(sportsManifest, 'surfboard', 'Surfboard', '/ˈsɜːf.bɔːd/', 'Wax the surfboard before paddling out to the waves.', require('../../../assets/stickers/indie-vinyl/sports-gear/surfboard.png')),
  buildWord(sportsManifest, 'whistle', 'Whistle', '/ˈwɪs.əl/', 'The referee blew the silver whistle to end the match.', require('../../../assets/stickers/indie-vinyl/sports-gear/whistle.png')),
];

const MUSIC_ART_WORDS: VocabWord[] = [
  buildWord(musicArtManifest, 'guitar', 'Guitar', '/ɡɪˈtɑːr/', 'She strummed a warm chord on her acoustic guitar.', require('../../../assets/stickers/indie-vinyl/music-and-art/guitar.png')),
  buildWord(musicArtManifest, 'piano', 'Piano', '/piˈæn.əʊ/', 'A black grand piano stood at the center of the stage.', require('../../../assets/stickers/indie-vinyl/music-and-art/piano.png')),
  buildWord(musicArtManifest, 'drum', 'Drum', '/drʌm/', 'The drummer kept a steady rhythm on the red snare drum.', require('../../../assets/stickers/indie-vinyl/music-and-art/drum.png')),
  buildWord(musicArtManifest, 'violin', 'Violin', '/ˌvaɪ.əˈlɪn/', 'He tuned the four strings of his wooden violin.', require('../../../assets/stickers/indie-vinyl/music-and-art/violin.png')),
  buildWord(musicArtManifest, 'microphone', 'Microphone', '/ˈmaɪ.krə.fəʊn/', 'Speak clearly into the silver studio microphone.', require('../../../assets/stickers/indie-vinyl/music-and-art/microphone.png')),
  buildWord(musicArtManifest, 'palette', 'Palette', '/ˈpæl.ət/', 'The artist mixed blue and yellow paint on her palette.', require('../../../assets/stickers/indie-vinyl/music-and-art/palette.png')),
  buildWord(musicArtManifest, 'paintbrush', 'Paintbrush', '/ˈpeɪnt.brʌʃ/', 'Rinse the paintbrush in clean water after painting.', require('../../../assets/stickers/indie-vinyl/music-and-art/paintbrush.png')),
  buildWord(musicArtManifest, 'easel', 'Easel', '/ˈiː.zəl/', 'A bright canvas rested on the wooden studio easel.', require('../../../assets/stickers/indie-vinyl/music-and-art/easel.png')),
  buildWord(musicArtManifest, 'trumpet', 'Trumpet', '/ˈtrʌm.pɪt/', 'The jazz musician played a lively solo on his trumpet.', require('../../../assets/stickers/indie-vinyl/music-and-art/trumpet.png')),
];

const RARE_INSTRUMENTS_WORDS: VocabWord[] = [
  buildWord(rareManifest, 'accordion', 'Accordion', '/əˈkɔː.di.ən/', 'A street musician played folk tunes on a red accordion.', require('../../../assets/stickers/indie-vinyl/rare-instruments/accordion.png')),
  buildWord(rareManifest, 'harp', 'Harp', '/hɑːp/', 'Gentle golden notes echoed as she plucked the harp.', require('../../../assets/stickers/indie-vinyl/rare-instruments/harp.png')),
  buildWord(rareManifest, 'banjo', 'Banjo', '/ˈbæn.dʒəʊ/', 'The upbeat country song featured a bright banjo melody.', require('../../../assets/stickers/indie-vinyl/rare-instruments/banjo.png')),
  buildWord(rareManifest, 'saxophone', 'Saxophone', '/ˈsæk.sə.fəʊn/', 'Smooth brass tones floated from the golden saxophone.', require('../../../assets/stickers/indie-vinyl/rare-instruments/saxophone.png')),
  buildWord(rareManifest, 'xylophone', 'Xylophone', '/ˈzaɪ.lə.fəʊn/', 'Tap the rainbow bars of the xylophone with wooden mallets.', require('../../../assets/stickers/indie-vinyl/rare-instruments/xylophone.png')),
  buildWord(rareManifest, 'tambourine', 'Tambourine', '/ˌtæm.bəˈriːn/', 'She shook the tambourine in time with the chorus.', require('../../../assets/stickers/indie-vinyl/rare-instruments/tambourine.png')),
  buildWord(rareManifest, 'bagpipes', 'Bagpipes', '/ˈbæɡ.paɪps/', 'Traditional tartan bagpipes echoed across the highland valley.', require('../../../assets/stickers/indie-vinyl/rare-instruments/bagpipes.png')),
  buildWord(rareManifest, 'cello', 'Cello', '/ˈtʃel.əʊ/', 'The deep, warm voice of the cello filled the concert hall.', require('../../../assets/stickers/indie-vinyl/rare-instruments/cello.png')),
  buildWord(rareManifest, 'ukulele', 'Ukulele', '/ˌjuː.kəˈleɪ.li/', 'He learned three cheerful beach songs on a small ukulele.', require('../../../assets/stickers/indie-vinyl/rare-instruments/ukulele.png')),
];

export const HOBBIES_PACKS: VocabPack[] = [
  {
    id: 'sports-gear',
    categoryId: 'hobbies',
    title: 'Sports Gear',
    subtitle: '9 athletic balls, boards & training equipment',
    level: 'A1',
    accentColor: '#F59E0B',
    availableNow: true,
    words: SPORTS_GEAR_WORDS,
  },
  {
    id: 'music-and-art',
    categoryId: 'hobbies',
    title: 'Music & Art',
    subtitle: '9 studio instruments & creative painting tools',
    level: 'A2',
    accentColor: '#8B5CF6',
    availableNow: true,
    words: MUSIC_ART_WORDS,
  },
  {
    id: 'rare-instruments',
    categoryId: 'hobbies',
    title: 'Rare Instruments',
    subtitle: '9 orchestral, folk & world musical instruments',
    level: 'B2',
    accentColor: '#EC4899',
    availableNow: true,
    isBonusAdvanced: true,
    words: RARE_INSTRUMENTS_WORDS,
  },
  {
    id: 'hobbies-mega-pile',
    categoryId: 'hobbies',
    title: 'Hobbies & Music Mega Pile',
    subtitle: 'Boss Challenge • All 27 sports, art & music stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...SPORTS_GEAR_WORDS,
      ...MUSIC_ART_WORDS,
      ...RARE_INSTRUMENTS_WORDS,
    ],
  },
];
