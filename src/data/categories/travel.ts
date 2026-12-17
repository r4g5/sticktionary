import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import travelManifestRaw from '../../../assets/stickers/indie-vinyl/airport-and-adventure/manifest.json';
import aroundTownManifestRaw from '../../../assets/stickers/indie-vinyl/around-town/manifest.json';
import vehiclesManifestRaw from '../../../assets/stickers/indie-vinyl/vehicles/manifest.json';

const vehiclesManifest = vehiclesManifestRaw as ManifestMap;
const aroundTownManifest = aroundTownManifestRaw as ManifestMap;
const travelManifest = travelManifestRaw as ManifestMap;

const VEHICLES_WORDS: VocabWord[] = [
  buildWord(vehiclesManifest, 'car', 'Car', '/kɑːr/', 'We drove a red car along the coastal road.', require('../../../assets/stickers/indie-vinyl/vehicles/car.webp')),
  buildWord(vehiclesManifest, 'bus', 'Bus', '/bʌs/', 'The morning bus stops right outside the library.', require('../../../assets/stickers/indie-vinyl/vehicles/bus.webp')),
  buildWord(vehiclesManifest, 'bicycle', 'Bicycle', '/ˈbaɪ.sɪ.kəl/', 'She rides her blue bicycle to the park every day.', require('../../../assets/stickers/indie-vinyl/vehicles/bicycle.webp')),
  buildWord(vehiclesManifest, 'train', 'Train', '/treɪn/', 'The express train arrived at platform four on time.', require('../../../assets/stickers/indie-vinyl/vehicles/train.webp')),
  buildWord(vehiclesManifest, 'airplane', 'Airplane', '/ˈeə.pleɪn/', 'Our airplane climbed smoothly above the white clouds.', require('../../../assets/stickers/indie-vinyl/vehicles/airplane.webp')),
  buildWord(vehiclesManifest, 'boat', 'Boat', '/bəʊt/', 'A wooden sailboat drifted across the calm lake.', require('../../../assets/stickers/indie-vinyl/vehicles/boat.webp')),
  buildWord(vehiclesManifest, 'taxi', 'Taxi', '/ˈtæk.si/', 'We hailed a yellow taxi outside the train station.', require('../../../assets/stickers/indie-vinyl/vehicles/taxi.webp')),
  buildWord(vehiclesManifest, 'motorcycle', 'Motorcycle', '/ˈməʊ.tə.saɪ.kəl/', 'He wore a helmet before starting his motorcycle.', require('../../../assets/stickers/indie-vinyl/vehicles/motorcycle.webp')),
  buildWord(vehiclesManifest, 'helicopter', 'Helicopter', '/ˈhel.ɪ.kɒp.tər/', 'A rescue helicopter hovered above the mountain ridge.', require('../../../assets/stickers/indie-vinyl/vehicles/helicopter.webp')),
];

const AROUND_TOWN_WORDS: VocabWord[] = [
  buildWord(aroundTownManifest, 'bridge', 'Bridge', '/brɪdʒ/', 'The red suspension bridge connects both sides of the river.', require('../../../assets/stickers/indie-vinyl/around-town/bridge.webp')),
  buildWord(aroundTownManifest, 'fountain', 'Fountain', '/ˈfaʊn.tɪn/', 'People tossed coins into the stone fountain for good luck.', require('../../../assets/stickers/indie-vinyl/around-town/fountain.webp')),
  buildWord(aroundTownManifest, 'bench', 'Bench', '/bentʃ/', 'They sat on a wooden park bench to eat lunch.', require('../../../assets/stickers/indie-vinyl/around-town/bench.webp')),
  buildWord(aroundTownManifest, 'mailbox', 'Mailbox', '/ˈmeɪl.bɒks/', 'Drop the postcard into the red mailbox on the corner.', require('../../../assets/stickers/indie-vinyl/around-town/mailbox.webp')),
  buildWord(aroundTownManifest, 'lighthouse', 'Lighthouse', '/ˈlaɪt.haʊs/', 'The striped lighthouse guided ships past the rocky coast.', require('../../../assets/stickers/indie-vinyl/around-town/lighthouse.webp')),
  buildWord(aroundTownManifest, 'tent', 'Tent', '/tent/', 'We pitched our green camping tent before sunset.', require('../../../assets/stickers/indie-vinyl/around-town/tent.webp')),
  buildWord(aroundTownManifest, 'castle', 'Castle', '/ˈkɑː.səl/', 'An ancient stone castle stood high on the hill.', require('../../../assets/stickers/indie-vinyl/around-town/castle.webp')),
  buildWord(aroundTownManifest, 'skyscraper', 'Skyscraper', '/ˈskaɪˌskreɪ.pər/', 'The glass skyscraper towered over the city skyline.', require('../../../assets/stickers/indie-vinyl/around-town/skyscraper.webp')),
  buildWord(aroundTownManifest, 'signpost', 'Signpost', '/ˈsaɪn.pəʊst/', 'Check the wooden signpost to see which trail leads north.', require('../../../assets/stickers/indie-vinyl/around-town/signpost.webp')),
];

const TRAVEL_ADVENTURE_WORDS: VocabWord[] = [
  buildWord(travelManifest, 'suitcase', 'Suitcase', '/ˈsuːt.keɪs/', 'She packed her brown leather suitcase for a week away.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/suitcase.webp')),
  buildWord(travelManifest, 'passport', 'Passport', '/ˈpɑːs.pɔːt/', 'Keep your navy passport ready at airport security.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/passport.webp')),
  buildWord(travelManifest, 'map', 'Map', '/mæp/', 'We unfolded the trail map to find the shortest route.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/map.webp')),
  buildWord(travelManifest, 'binoculars', 'Binoculars', '/bɪˈnɒk.jʊ.ləz/', 'Use binoculars to spot rare birds across the valley.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/binoculars.webp')),
  buildWord(travelManifest, 'ticket', 'Ticket', '/ˈtɪk.ɪt/', 'Show your red train ticket to the conductor.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/ticket.webp')),
  buildWord(travelManifest, 'anchor', 'Anchor', '/ˈæŋ.kər/', 'The sailor dropped the heavy iron anchor in the bay.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/anchor.webp')),
  buildWord(travelManifest, 'snorkel', 'Snorkel', '/ˈsnɔː.kəl/', 'Put on your yellow mask and snorkel to see the coral.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/snorkel.webp')),
  buildWord(travelManifest, 'lantern', 'Lantern', '/ˈlæn.tən/', 'Hang the glowing red lantern outside the tent at dusk.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/lantern.webp')),
  buildWord(travelManifest, 'hammock', 'Hammock', '/ˈhæm.ək/', 'He read a book all afternoon in a rainbow hammock.', require('../../../assets/stickers/indie-vinyl/airport-and-adventure/hammock.webp')),
];

export const TRAVEL_PACKS: VocabPack[] = [
  {
    id: 'vehicles',
    categoryId: 'travel',
    title: 'Vehicles',
    subtitle: '9 everyday land, sea & air rides',
    level: 'A1',
    accentColor: '#3B82F6',
    availableNow: true,
    words: VEHICLES_WORDS,
  },
  {
    id: 'around-town',
    categoryId: 'travel',
    title: 'Around Town',
    subtitle: '9 city landmarks, parks & outdoor spots',
    level: 'A2',
    accentColor: '#6366F1',
    availableNow: true,
    words: AROUND_TOWN_WORDS,
  },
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
    id: 'travel-mega-pile',
    categoryId: 'travel',
    title: 'City & Travel Mega Pile',
    subtitle: 'Boss Challenge • All 27 travel stickers at once!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...VEHICLES_WORDS,
      ...AROUND_TOWN_WORDS,
      ...TRAVEL_ADVENTURE_WORDS,
    ],
  },
];
