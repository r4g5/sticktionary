import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import campingManifestRaw from '../../../assets/stickers/indie-vinyl/camping-and-outdoors/manifest.json';
import dinoManifestRaw from '../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/manifest.json';
import fantasyManifestRaw from '../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/manifest.json';
import gardenManifestRaw from '../../../assets/stickers/indie-vinyl/garden-and-plants/manifest.json';
import spaceManifestRaw from '../../../assets/stickers/indie-vinyl/space-and-cosmos/manifest.json';

const gardenManifest = gardenManifestRaw as ManifestMap;
const spaceManifest = spaceManifestRaw as ManifestMap;
const dinoManifest = dinoManifestRaw as ManifestMap;
const campingManifest = campingManifestRaw as ManifestMap;
const fantasyManifest = fantasyManifestRaw as ManifestMap;

const GARDEN_PLANTS_WORDS: VocabWord[] = [
  buildWord(gardenManifest, 'sunflower', 'Sunflower', '/ˈsʌn.flaʊ.ər/', 'The tall yellow sunflower turned toward the morning sun.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/sunflower.webp')),
  buildWord(gardenManifest, 'rose', 'Rose', '/rəʊz/', 'A fragrant red rose bloomed beside the garden gate.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/rose.webp')),
  buildWord(gardenManifest, 'cactus', 'Cactus', '/ˈkæk.təs/', 'A spiky green cactus needs very little water to grow.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/cactus.webp')),
  buildWord(gardenManifest, 'tulip', 'Tulip', '/ˈtjuː.lɪp/', 'Bright pink tulips appear in the park every spring.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/tulip.webp')),
  buildWord(gardenManifest, 'daisy', 'Daisy', '/ˈdeɪ.zi/', 'She picked a cheerful white daisy from the meadow.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/daisy.webp')),
  buildWord(gardenManifest, 'acorn', 'Acorn', '/ˈeɪ.kɔːn/', 'A brown oak acorn fell onto the mossy forest floor.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/acorn.webp')),
  buildWord(gardenManifest, 'leaf', 'Leaf', '/liːf/', 'An orange maple leaf drifted gently down in autumn.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/leaf.webp')),
  buildWord(gardenManifest, 'pinecone', 'Pinecone', '/ˈpaɪn.kəʊn/', 'We collected smooth brown pinecones along the mountain trail.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/pinecone.webp')),
  buildWord(gardenManifest, 'clover', 'Clover', '/ˈkləʊ.vər/', 'Finding a green four-leaf clover is a sign of good luck.', require('../../../assets/stickers/indie-vinyl/garden-and-plants/clover.webp')),
];

const SPACE_COSMOS_WORDS: VocabWord[] = [
  buildWord(spaceManifest, 'rocket', 'Rocket', '/ˈrɒk.ɪt/', 'The silver rocket blasted off into the starry sky.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/rocket.webp')),
  buildWord(spaceManifest, 'astronaut', 'Astronaut', '/ˈæs.trə.nɔːt/', 'An astronaut waved from outside the space station.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/astronaut.webp')),
  buildWord(spaceManifest, 'satellite', 'Satellite', '/ˈsæt.əl.aɪt/', 'The solar-powered satellite orbits high above Earth.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/satellite.webp')),
  buildWord(spaceManifest, 'planet', 'Planet', '/ˈplæn.ɪt/', 'Saturn is a golden gas planet with wide icy rings.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/planet.webp')),
  buildWord(spaceManifest, 'asteroid', 'Asteroid', '/ˈæs.tər.ɔɪd/', 'A cratered rocky asteroid drifted quietly through space.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/asteroid.webp')),
  buildWord(spaceManifest, 'ufo', 'UFO', '/ˌjuː.efˈəʊ/', 'The glowing green UFO hovered silently in the sci-fi movie.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/ufo.webp')),
  buildWord(spaceManifest, 'rover', 'Rover', '/ˈrəʊ.vər/', 'The robotic rover rolled slowly across the red Martian dust.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/rover.webp')),
  buildWord(spaceManifest, 'nebula', 'Nebula', '/ˈneb.jʊ.lə/', 'New stars are born inside a swirling purple nebula.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/nebula.webp')),
  buildWord(spaceManifest, 'eclipse', 'Eclipse', '/ɪˈklɪps/', 'Everyone watched the golden ring of the solar eclipse.', require('../../../assets/stickers/indie-vinyl/space-and-cosmos/eclipse.webp')),
];

const DINOSAURS_PREHISTORIC_WORDS: VocabWord[] = [
  buildWord(dinoManifest, 'trex', 'T-Rex', '/ˌtiːˈreks/', 'The giant green T-Rex was a famous prehistoric predator.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/trex.webp')),
  buildWord(dinoManifest, 'triceratops', 'Triceratops', '/traɪˈser.ə.tɒps/', 'A Triceratops had three sharp horns and a wide frill.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/triceratops.webp')),
  buildWord(dinoManifest, 'stegosaurus', 'Stegosaurus', '/ˌsteɡ.əˈsɔː.rəs/', 'The Stegosaurus had rows of bony plates along its back.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/stegosaurus.webp')),
  buildWord(dinoManifest, 'pterodactyl', 'Pterodactyl', '/ˌter.əˈdæk.tɪl/', 'A winged Pterodactyl glided high above ancient cliffs.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/pterodactyl.webp')),
  buildWord(dinoManifest, 'mammoth', 'Mammoth', '/ˈmæm.əθ/', 'The woolly mammoth had thick fur and huge curved tusks.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/mammoth.webp')),
  buildWord(dinoManifest, 'sabertooth', 'Saber-tooth', '/ˈseɪ.bə.tuːθ/', 'A prehistoric saber-tooth cat hunted during the Ice Age.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/sabertooth.webp')),
  buildWord(dinoManifest, 'amber', 'Amber', '/ˈæm.bər/', 'An ancient insect was preserved inside glowing golden amber.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/amber.webp')),
  buildWord(dinoManifest, 'footprint', 'Footprint', '/ˈfʊt.prɪnt/', 'Scientists discovered a three-toed dinosaur footprint in rock.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/footprint.webp')),
  buildWord(dinoManifest, 'skeleton', 'Skeleton', '/ˈskel.ɪ.tən/', 'A huge dinosaur skeleton stood in the museum hall.', require('../../../assets/stickers/indie-vinyl/dinosaurs-and-prehistoric/skeleton.webp')),
];

const CAMPING_OUTDOORS_WORDS: VocabWord[] = [
  buildWord(campingManifest, 'campfire', 'Campfire', '/ˈkæmp.faɪər/', 'We told stories around the warm crackling campfire.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/campfire.webp')),
  buildWord(campingManifest, 'sleepingbag', 'Sleeping Bag', '/ˈsliː.pɪŋ bæɡ/', 'Zip up your sleeping bag to stay cozy overnight.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/sleepingbag.webp')),
  buildWord(campingManifest, 'firewood', 'Firewood', '/ˈfaɪə.wʊd/', 'They stacked dry firewood beside the cabin.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/firewood.webp')),
  buildWord(campingManifest, 'cooler', 'Cooler', '/ˈkuː.lər/', 'Pack the drinks with ice inside the blue cooler.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/cooler.webp')),
  buildWord(campingManifest, 'thermos', 'Thermos', '/ˈθɜː.məs/', 'Her thermos kept the hot cocoa warm all afternoon.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/thermos.webp')),
  buildWord(campingManifest, 'pocketknife', 'Pocketknife', '/ˈpɒk.ɪt.naɪf/', 'A handy red pocketknife is great for camping trips.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/pocketknife.webp')),
  buildWord(campingManifest, 'marshmallow', 'Marshmallow', '/ˌmɑːʃˈmæl.əʊ/', 'He toasted a fluffy marshmallow on a stick.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/marshmallow.webp')),
  buildWord(campingManifest, 'hikingboots', 'Hiking Boots', '/ˈhaɪ.kɪŋ buːts/', 'Sturdy hiking boots protect your ankles on rocky trails.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/hikingboots.webp')),
  buildWord(campingManifest, 'canteen', 'Canteen', '/kænˈtiːn/', 'Fill your metal canteen with fresh water before hiking.', require('../../../assets/stickers/indie-vinyl/camping-and-outdoors/canteen.webp')),
];

const FANTASY_WORDS: VocabWord[] = [
  buildWord(fantasyManifest, 'dragon', 'Dragon', '/ˈdræɡ.ən/', 'The friendly green dragon guarded the mountain cave.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/dragon.webp')),
  buildWord(fantasyManifest, 'unicorn', 'Unicorn', '/ˈjuː.nɪ.kɔːn/', 'A silver unicorn galloped through the enchanted forest.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/unicorn.webp')),
  buildWord(fantasyManifest, 'crown', 'Crown', '/kraʊn/', 'The golden crown sparkled with red rubies.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/crown.webp')),
  buildWord(fantasyManifest, 'sword', 'Sword', '/sɔːd/', 'The hero pulled the legendary sword from the stone.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/sword.webp')),
  buildWord(fantasyManifest, 'shield', 'Shield', '/ʃiːld/', 'The wooden shield was painted with a golden lion.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/shield.webp')),
  buildWord(fantasyManifest, 'potion', 'Potion', '/ˈpəʊ.ʃən/', 'A glowing purple potion bubbled inside the glass bottle.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/potion.webp')),
  buildWord(fantasyManifest, 'treasurechest', 'Treasure Chest', '/ˈtreʒ.ər tʃest/', 'They opened the old treasure chest full of gold.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/treasurechest.webp')),
  buildWord(fantasyManifest, 'magicwand', 'Magic Wand', '/ˈmædʒ.ɪk wɒnd/', 'She waved her magic wand and stars appeared.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/magicwand.webp')),
  buildWord(fantasyManifest, 'knight', 'Knight', '/naɪt/', 'The brave knight wore shiny silver armor.', require('../../../assets/stickers/indie-vinyl/fantasy-and-fairy-tales/knight.webp')),
];

export const GARDEN_SPACE_PACKS: VocabPack[] = [
  {
    id: 'garden-and-plants',
    categoryId: 'garden-space',
    title: 'Garden & Flowers',
    subtitle: '9 bright blooms, leaves & woodland plants',
    level: 'A2',
    accentColor: '#10B981',
    availableNow: true,
    words: GARDEN_PLANTS_WORDS,
  },
  {
    id: 'space-and-cosmos',
    categoryId: 'garden-space',
    title: 'Space & Cosmos',
    subtitle: '9 rockets, planets & deep-space wonders',
    level: 'B1',
    accentColor: '#6366F1',
    availableNow: true,
    isBonusAdvanced: true,
    words: SPACE_COSMOS_WORDS,
  },
  {
    id: 'dinosaurs-and-prehistoric',
    categoryId: 'garden-space',
    title: 'Dinosaurs & Prehistoric',
    subtitle: '9 dinosaurs, Ice Age giants & museum fossils',
    level: 'B1',
    accentColor: '#16A34A',
    availableNow: true,
    isBonusAdvanced: true,
    words: DINOSAURS_PREHISTORIC_WORDS,
  },
  {
    id: 'camping-and-outdoors',
    categoryId: 'garden-space',
    title: 'Camping & Outdoors',
    subtitle: '9 forest trail, campfire & hiking essentials',
    level: 'A2',
    accentColor: '#059669',
    availableNow: true,
    words: CAMPING_OUTDOORS_WORDS,
  },
  {
    id: 'fantasy-and-fairy-tales',
    categoryId: 'garden-space',
    title: 'Fantasy & Fairy Tales',
    subtitle: '9 magical creatures, castles & storybook relics',
    level: 'B1',
    accentColor: '#7C3AED',
    availableNow: true,
    isBonusAdvanced: true,
    words: FANTASY_WORDS,
  },
  {
    id: 'garden-space-mega-pile',
    categoryId: 'garden-space',
    title: 'Nature, Space & Dinos Mega Pile',
    subtitle: 'Boss Challenge • All 45 nature, camping, space & fantasy stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...GARDEN_PLANTS_WORDS,
      ...CAMPING_OUTDOORS_WORDS,
      ...SPACE_COSMOS_WORDS,
      ...DINOSAURS_PREHISTORIC_WORDS,
      ...FANTASY_WORDS,
    ],
  },
];
