import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import musicArtManifestRaw from '../../../assets/stickers/indie-vinyl/music-and-art/manifest.json';
import partyManifestRaw from '../../../assets/stickers/indie-vinyl/party-and-celebrations/manifest.json';
import rareInstrumentsManifestRaw from '../../../assets/stickers/indie-vinyl/rare-instruments/manifest.json';
import sportsGearManifestRaw from '../../../assets/stickers/indie-vinyl/sports-gear/manifest.json';

const sportsManifest = sportsGearManifestRaw as ManifestMap;
const musicArtManifest = musicArtManifestRaw as ManifestMap;
const rareManifest = rareInstrumentsManifestRaw as ManifestMap;
const partyManifest = partyManifestRaw as ManifestMap;

const SPORTS_GEAR_WORDS: VocabWord[] = [
  buildWord(sportsManifest, 'basketball', 'Basketball', '/ˈbɑː.skɪt.bɔːl/', 'He bounced the orange basketball across the court.', require('../../../assets/stickers/indie-vinyl/sports-gear/basketball.webp')),
  buildWord(sportsManifest, 'football', 'Football', '/ˈfʊt.bɔːl/', 'She kicked the football straight into the top corner.', require('../../../assets/stickers/indie-vinyl/sports-gear/football.webp')),
  buildWord(sportsManifest, 'tennis', 'Tennis', '/ˈten.ɪs/', 'Grab your racket for a quick game of tennis.', require('../../../assets/stickers/indie-vinyl/sports-gear/tennis.webp')),
  buildWord(sportsManifest, 'skateboard', 'Skateboard', '/ˈskeɪt.bɔːd/', 'He practiced jumping curbs on his colorful skateboard.', require('../../../assets/stickers/indie-vinyl/sports-gear/skateboard.webp')),
  buildWord(sportsManifest, 'helmet', 'Helmet', '/ˈhel.mɪt/', 'Always buckle your red helmet before riding a bike.', require('../../../assets/stickers/indie-vinyl/sports-gear/helmet.webp')),
  buildWord(sportsManifest, 'trophy', 'Trophy', '/ˈtrəʊ.fi/', 'The winning team lifted the golden trophy together.', require('../../../assets/stickers/indie-vinyl/sports-gear/trophy.webp')),
  buildWord(sportsManifest, 'dumbbell', 'Dumbbell', '/ˈdʌm.bel/', 'She lifted a light dumbbell during her morning workout.', require('../../../assets/stickers/indie-vinyl/sports-gear/dumbbell.webp')),
  buildWord(sportsManifest, 'surfboard', 'Surfboard', '/ˈsɜːf.bɔːd/', 'Wax the surfboard before paddling out to the waves.', require('../../../assets/stickers/indie-vinyl/sports-gear/surfboard.webp')),
  buildWord(sportsManifest, 'whistle', 'Whistle', '/ˈwɪs.əl/', 'The referee blew the silver whistle to end the match.', require('../../../assets/stickers/indie-vinyl/sports-gear/whistle.webp')),
];

const MUSIC_ART_WORDS: VocabWord[] = [
  buildWord(musicArtManifest, 'guitar', 'Guitar', '/ɡɪˈtɑːr/', 'She strummed a warm chord on her acoustic guitar.', require('../../../assets/stickers/indie-vinyl/music-and-art/guitar.webp')),
  buildWord(musicArtManifest, 'piano', 'Piano', '/piˈæn.əʊ/', 'A black grand piano stood at the center of the stage.', require('../../../assets/stickers/indie-vinyl/music-and-art/piano.webp')),
  buildWord(musicArtManifest, 'drum', 'Drum', '/drʌm/', 'The drummer kept a steady rhythm on the red snare drum.', require('../../../assets/stickers/indie-vinyl/music-and-art/drum.webp')),
  buildWord(musicArtManifest, 'violin', 'Violin', '/ˌvaɪ.əˈlɪn/', 'He tuned the four strings of his wooden violin.', require('../../../assets/stickers/indie-vinyl/music-and-art/violin.webp')),
  buildWord(musicArtManifest, 'microphone', 'Microphone', '/ˈmaɪ.krə.fəʊn/', 'Speak clearly into the silver studio microphone.', require('../../../assets/stickers/indie-vinyl/music-and-art/microphone.webp')),
  buildWord(musicArtManifest, 'palette', 'Palette', '/ˈpæl.ət/', 'The artist mixed blue and yellow paint on her palette.', require('../../../assets/stickers/indie-vinyl/music-and-art/palette.webp')),
  buildWord(musicArtManifest, 'paintbrush', 'Paintbrush', '/ˈpeɪnt.brʌʃ/', 'Rinse the paintbrush in clean water after painting.', require('../../../assets/stickers/indie-vinyl/music-and-art/paintbrush.webp')),
  buildWord(musicArtManifest, 'easel', 'Easel', '/ˈiː.zəl/', 'A bright canvas rested on the wooden studio easel.', require('../../../assets/stickers/indie-vinyl/music-and-art/easel.webp')),
  buildWord(musicArtManifest, 'trumpet', 'Trumpet', '/ˈtrʌm.pɪt/', 'The jazz musician played a lively solo on his trumpet.', require('../../../assets/stickers/indie-vinyl/music-and-art/trumpet.webp')),
];

const RARE_INSTRUMENTS_WORDS: VocabWord[] = [
  buildWord(rareManifest, 'accordion', 'Accordion', '/əˈkɔː.di.ən/', 'A street musician played folk tunes on a red accordion.', require('../../../assets/stickers/indie-vinyl/rare-instruments/accordion.webp')),
  buildWord(rareManifest, 'harp', 'Harp', '/hɑːp/', 'Gentle golden notes echoed as she plucked the harp.', require('../../../assets/stickers/indie-vinyl/rare-instruments/harp.webp')),
  buildWord(rareManifest, 'banjo', 'Banjo', '/ˈbæn.dʒəʊ/', 'The upbeat country song featured a bright banjo melody.', require('../../../assets/stickers/indie-vinyl/rare-instruments/banjo.webp')),
  buildWord(rareManifest, 'saxophone', 'Saxophone', '/ˈsæk.sə.fəʊn/', 'Smooth brass tones floated from the golden saxophone.', require('../../../assets/stickers/indie-vinyl/rare-instruments/saxophone.webp')),
  buildWord(rareManifest, 'xylophone', 'Xylophone', '/ˈzaɪ.lə.fəʊn/', 'Tap the rainbow bars of the xylophone with wooden mallets.', require('../../../assets/stickers/indie-vinyl/rare-instruments/xylophone.webp')),
  buildWord(rareManifest, 'tambourine', 'Tambourine', '/ˌtæm.bəˈriːn/', 'She shook the tambourine in time with the chorus.', require('../../../assets/stickers/indie-vinyl/rare-instruments/tambourine.webp')),
  buildWord(rareManifest, 'bagpipes', 'Bagpipes', '/ˈbæɡ.paɪps/', 'Traditional tartan bagpipes echoed across the highland valley.', require('../../../assets/stickers/indie-vinyl/rare-instruments/bagpipes.webp')),
  buildWord(rareManifest, 'cello', 'Cello', '/ˈtʃel.əʊ/', 'The deep, warm voice of the cello filled the concert hall.', require('../../../assets/stickers/indie-vinyl/rare-instruments/cello.webp')),
  buildWord(rareManifest, 'ukulele', 'Ukulele', '/ˌjuː.kəˈleɪ.li/', 'He learned three cheerful beach songs on a small ukulele.', require('../../../assets/stickers/indie-vinyl/rare-instruments/ukulele.webp')),
];

const PARTY_CELEBRATIONS_WORDS: VocabWord[] = [
  buildWord(partyManifest, 'balloon', 'Balloon', '/bəˈluːn/', 'A bright red balloon floated up to the ceiling.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/balloon.webp')),
  buildWord(partyManifest, 'giftbox', 'Gift Box', '/ɡɪft bɒks/', 'She wrapped the gift box with shiny paper.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/giftbox.webp')),
  buildWord(partyManifest, 'fireworks', 'Fireworks', '/ˈfaɪə.wɜːks/', 'Colorful fireworks lit up the midnight sky.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/fireworks.webp')),
  buildWord(partyManifest, 'partyhat', 'Party Hat', '/ˈpɑː.ti hæt/', 'Everyone wore a silly striped party hat.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/partyhat.webp')),
  buildWord(partyManifest, 'confetti', 'Confetti', '/kənˈfet.i/', 'Golden confetti rained down when they won.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/confetti.webp')),
  buildWord(partyManifest, 'sparkler', 'Sparkler', '/ˈspɑː.klər/', 'She waved a glowing sparkler in the dark.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/sparkler.webp')),
  buildWord(partyManifest, 'streamer', 'Streamer', '/ˈstriː.mər/', 'We hung colorful paper streamers across the room.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/streamer.webp')),
  buildWord(partyManifest, 'ribbon', 'Ribbon', '/ˈrɪb.ən/', 'He tied a neat satin ribbon around the present.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/ribbon.webp')),
  buildWord(partyManifest, 'pinata', 'Piñata', '/pɪnˈjɑː.tə/', 'Candy spilled out when the piñata broke open.', require('../../../assets/stickers/indie-vinyl/party-and-celebrations/pinata.webp')),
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
    id: 'party-and-celebrations',
    categoryId: 'hobbies',
    title: 'Party & Celebrations',
    subtitle: '9 festive birthday & holiday stickers',
    level: 'A1',
    accentColor: '#F43F5E',
    availableNow: true,
    words: PARTY_CELEBRATIONS_WORDS,
  },
  {
    id: 'hobbies-mega-pile',
    categoryId: 'hobbies',
    title: 'Hobbies & Music Mega Pile',
    subtitle: 'Boss Challenge • All 36 sports, party & music stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...SPORTS_GEAR_WORDS,
      ...MUSIC_ART_WORDS,
      ...PARTY_CELEBRATIONS_WORDS,
      ...RARE_INSTRUMENTS_WORDS,
    ],
  },
];
