import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import travelManifestRaw from '../../../assets/stickers/indie-vinyl/airport-and-adventure/manifest.json';
import aroundTownManifestRaw from '../../../assets/stickers/indie-vinyl/around-town/manifest.json';
import beachManifestRaw from '../../../assets/stickers/indie-vinyl/beach-and-summer/manifest.json';
import constructionManifestRaw from '../../../assets/stickers/indie-vinyl/construction-and-machines/manifest.json';
import shoppingManifestRaw from '../../../assets/stickers/indie-vinyl/shopping-and-money/manifest.json';
import vehiclesManifestRaw from '../../../assets/stickers/indie-vinyl/vehicles/manifest.json';

const vehiclesManifest = vehiclesManifestRaw as ManifestMap;
const aroundTownManifest = aroundTownManifestRaw as ManifestMap;
const travelManifest = travelManifestRaw as ManifestMap;
const shoppingManifest = shoppingManifestRaw as ManifestMap;
const beachManifest = beachManifestRaw as ManifestMap;
const constructionManifest = constructionManifestRaw as ManifestMap;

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

const SHOPPING_MONEY_WORDS: VocabWord[] = [
  buildWord(shoppingManifest, 'coin', 'Coin', '/kɔɪn/', 'She dropped a shiny coin into the vending machine.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/coin.webp')),
  buildWord(shoppingManifest, 'wallet', 'Wallet', '/ˈwɒl.ɪt/', 'He kept his cards and cash inside a leather wallet.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/wallet.webp')),
  buildWord(shoppingManifest, 'creditcard', 'Credit Card', '/ˈkred.ɪt kɑːd/', 'You can tap your credit card at the checkout.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/creditcard.webp')),
  buildWord(shoppingManifest, 'receipt', 'Receipt', '/rɪˈsiːt/', 'Keep your receipt in case you need a refund.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/receipt.webp')),
  buildWord(shoppingManifest, 'shoppingcart', 'Shopping Cart', '/ˈʃɒp.ɪŋ kɑːt/', 'We pushed a full shopping cart down the aisle.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/shoppingcart.webp')),
  buildWord(shoppingManifest, 'pricetag', 'Price Tag', '/ˈpraɪs tæɡ/', 'Check the price tag before you buy the jacket.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/pricetag.webp')),
  buildWord(shoppingManifest, 'cashregister', 'Cash Register', '/ˈkæʃ ˌredʒ.ɪ.stər/', 'The clerk scanned our groceries at the cash register.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/cashregister.webp')),
  buildWord(shoppingManifest, 'piggybank', 'Piggy Bank', '/ˈpɪɡ.i bæŋk/', 'She saved all her spare change in a pink piggy bank.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/piggybank.webp')),
  buildWord(shoppingManifest, 'coupon', 'Coupon', '/ˈkuː.pɒn/', 'This coupon gives you twenty percent off coffee.', require('../../../assets/stickers/indie-vinyl/shopping-and-money/coupon.webp')),
];

const BEACH_SUMMER_WORDS: VocabWord[] = [
  buildWord(beachManifest, 'seashell', 'Seashell', '/ˈsiː.ʃel/', 'I found a pink spiral seashell on the shore.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/seashell.webp')),
  buildWord(beachManifest, 'sandcastle', 'Sandcastle', '/ˈsændˌkɑː.səl/', 'The kids built a giant sandcastle by the waves.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/sandcastle.webp')),
  buildWord(beachManifest, 'beachball', 'Beach Ball', '/ˈbiːtʃ bɔːl/', 'They tossed a striped beach ball across the sand.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/beachball.webp')),
  buildWord(beachManifest, 'flipflops', 'Flip-Flops', '/ˈflɪp.flɒps/', 'Kick off your flip-flops before stepping into the water.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/flipflops.webp')),
  buildWord(beachManifest, 'sunscreen', 'Sunscreen', '/ˈsʌn.skriːn/', 'Remember to put on sunscreen before sunbathing.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/sunscreen.webp')),
  buildWord(beachManifest, 'beachumbrella', 'Beach Umbrella', '/biːtʃ ʌmˈbrel.ə/', 'We rested in the shade under a big beach umbrella.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/beachumbrella.webp')),
  buildWord(beachManifest, 'palmtree', 'Palm Tree', '/ˈpɑːm triː/', 'A tall palm tree swayed gently in the ocean breeze.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/palmtree.webp')),
  buildWord(beachManifest, 'starfish', 'Starfish', '/ˈstɑː.fɪʃ/', 'We spotted an orange starfish in the tidal pool.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/starfish.webp')),
  buildWord(beachManifest, 'lifebuoy', 'Lifebuoy', '/ˈlaɪf.bɔɪ/', 'A red and white lifebuoy hung beside the dock.', require('../../../assets/stickers/indie-vinyl/beach-and-summer/lifebuoy.webp')),
];

const CONSTRUCTION_WORDS: VocabWord[] = [
  buildWord(constructionManifest, 'crane', 'Crane', '/kreɪn/', 'The tall yellow crane lifted steel beams into place.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/crane.webp')),
  buildWord(constructionManifest, 'excavator', 'Excavator', '/ˈek.skə.veɪ.tər/', 'An excavator dug a deep trench along the road.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/excavator.webp')),
  buildWord(constructionManifest, 'bulldozer', 'Bulldozer', '/ˈbʊl.dəʊ.zər/', 'The powerful bulldozer pushed a huge pile of dirt.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/bulldozer.webp')),
  buildWord(constructionManifest, 'forklift', 'Forklift', '/ˈfɔːk.lɪft/', 'He drove a forklift to stack boxes in the warehouse.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/forklift.webp')),
  buildWord(constructionManifest, 'hardhat', 'Hard Hat', '/ˈhɑːd hæt/', 'Everyone must wear a yellow hard hat on site.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/hardhat.webp')),
  buildWord(constructionManifest, 'trafficcone', 'Traffic Cone', '/ˈtræf.ɪk kəʊn/', 'Orange traffic cones blocked off the freshly painted lane.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/trafficcone.webp')),
  buildWord(constructionManifest, 'cementmixer', 'Cement Mixer', '/sɪˈment ˌmɪk.sər/', 'The cement mixer rotated slowly as it arrived.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/cementmixer.webp')),
  buildWord(constructionManifest, 'dumptruck', 'Dump Truck', '/ˈdʌmp trʌk/', 'A giant dump truck unloaded gravel at the site.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/dumptruck.webp')),
  buildWord(constructionManifest, 'wheelbarrow', 'Wheelbarrow', '/ˈwiːlˌbær.əʊ/', 'She rolled a wheelbarrow full of soil to the garden.', require('../../../assets/stickers/indie-vinyl/construction-and-machines/wheelbarrow.webp')),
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
    id: 'shopping-and-money',
    categoryId: 'travel',
    title: 'Shopping & Money',
    subtitle: '9 everyday store, wallet & checkout essentials',
    level: 'A1',
    accentColor: '#10B981',
    availableNow: true,
    words: SHOPPING_MONEY_WORDS,
  },
  {
    id: 'beach-and-summer',
    categoryId: 'travel',
    title: 'Beach & Summer',
    subtitle: '9 sunny seaside & ocean holiday items',
    level: 'A1',
    accentColor: '#06B6D4',
    availableNow: true,
    words: BEACH_SUMMER_WORDS,
  },
  {
    id: 'construction-and-machines',
    categoryId: 'travel',
    title: 'Construction & Machines',
    subtitle: '9 heavy-duty trucks, cranes & site gear',
    level: 'A2',
    accentColor: '#F59E0B',
    availableNow: true,
    isBonusAdvanced: true,
    words: CONSTRUCTION_WORDS,
  },
  {
    id: 'travel-mega-pile',
    categoryId: 'travel',
    title: 'City & Travel Mega Pile',
    subtitle: 'Boss Challenge • All 54 city, beach & travel stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...VEHICLES_WORDS,
      ...AROUND_TOWN_WORDS,
      ...SHOPPING_MONEY_WORDS,
      ...BEACH_SUMMER_WORDS,
      ...TRAVEL_ADVENTURE_WORDS,
      ...CONSTRUCTION_WORDS,
    ],
  },
];
