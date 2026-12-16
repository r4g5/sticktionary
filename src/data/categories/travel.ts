import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import travelManifestRaw from '../../../assets/stickers/indie-vinyl/airport-and-adventure/manifest.json';

const travelManifest = travelManifestRaw as ManifestMap;

const TRAVEL_ADVENTURE_WORDS: VocabWord[] = [
  buildWord(travelManifest, 'suitcase', 'Suitcase', '/ˈsuːt.keɪs/', 'She packed her brown leather suitcase for a week away.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/suitcase.png')),
  buildWord(travelManifest, 'passport', 'Passport', '/ˈpɑːs.pɔːt/', 'Keep your navy passport ready at airport security.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/passport.png')),
  buildWord(travelManifest, 'map', 'Map', '/mæp/', 'We unfolded the trail map to find the shortest route.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/map.png')),
  buildWord(travelManifest, 'binoculars', 'Binoculars', '/bɪˈnɒk.jʊ.ləz/', 'Use binoculars to spot rare birds across the valley.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/binoculars.png')),
  buildWord(travelManifest, 'ticket', 'Ticket', '/ˈtɪk.ɪt/', 'Show your red train ticket to the conductor.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/ticket.png')),
  buildWord(travelManifest, 'anchor', 'Anchor', '/ˈæŋ.kər/', 'The sailor dropped the heavy iron anchor in the bay.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/anchor.png')),
  buildWord(travelManifest, 'snorkel', 'Snorkel', '/ˈsnɔː.kəl/', 'Put on your yellow mask and snorkel to see the coral.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/snorkel.png')),
  buildWord(travelManifest, 'lantern', 'Lantern', '/ˈlæn.tən/', 'Hang the glowing red lantern outside the tent at dusk.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/lantern.png')),
  buildWord(travelManifest, 'hammock', 'Hammock', '/ˈhæm.ək/', 'He read a book all afternoon in a rainbow hammock.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/hammock.png')),
];

export const TRAVEL_PACKS: VocabPack[] = [
  {
    id: 'airport-and-adventure',
    categoryId: 'travel',
    title: 'Travel & Adventure',
    subtitle: '9 essential journey, camping & sea-trip items',
    level: 'B1',
    accentColor: '#0EA5E9',
    availableNow: true,
    isBonusAdvanced: true,
    words: TRAVEL_ADVENTURE_WORDS,
  },
  {
    id: 'vehicles',
    categoryId: 'travel',
    title: 'Vehicles',
    subtitle: 'Car, bus, train, airplane, boat & helicopter',
    level: 'A1',
    accentColor: '#3B82F6',
    availableNow: false,
    words: [],
  },
  {
    id: 'around-town',
    categoryId: 'travel',
    title: 'Around Town',
    subtitle: 'Bridge, fountain, lighthouse, castle & tent',
    level: 'A2',
    accentColor: '#6366F1',
    availableNow: false,
    words: [],
  },
];
