import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import oceanBugsManifestRaw from '../../../assets/stickers/indie-vinyl/ocean-and-bugs/manifest.json';
import petsFarmManifestRaw from '../../../assets/stickers/indie-vinyl/pets-and-farm/manifest.json';
import wildForestManifestRaw from '../../../assets/stickers/indie-vinyl/wild-and-forest/manifest.json';

const petsFarmManifest = petsFarmManifestRaw as ManifestMap;
const wildForestManifest = wildForestManifestRaw as ManifestMap;
const oceanBugsManifest = oceanBugsManifestRaw as ManifestMap;

const PETS_FARM_WORDS: VocabWord[] = [
  buildWord(petsFarmManifest, 'dog', 'Dog', '/dɒɡ/', 'The friendly golden dog wagged its tail.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/dog.png')),
  buildWord(petsFarmManifest, 'cat', 'Cat', '/kæt/', 'An orange cat curled up on the sunny windowsill.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/cat.png')),
  buildWord(petsFarmManifest, 'rabbit', 'Rabbit', '/ˈræb.ɪt/', 'The white rabbit twitched its long ears.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/rabbit.png')),
  buildWord(petsFarmManifest, 'goldfish', 'Goldfish', '/ˈɡəʊld.fɪʃ/', 'A bright orange goldfish swam across the tank.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/goldfish.png')),
  buildWord(petsFarmManifest, 'parrot', 'Parrot', '/ˈpær.ət/', 'The colorful parrot can repeat ten English words.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/parrot.png')),
  buildWord(petsFarmManifest, 'cow', 'Cow', '/kaʊ/', 'The spotted dairy cow grazed in the green field.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/cow.png')),
  buildWord(petsFarmManifest, 'pig', 'Pig', '/pɪɡ/', 'The pink pig rolled happily in the warm mud.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/pig.png')),
  buildWord(petsFarmManifest, 'chicken', 'Chicken', '/ˈtʃɪk.ɪn/', 'The farm chicken woke everyone up at sunrise.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/chicken.png')),
  buildWord(petsFarmManifest, 'horse', 'Horse', '/hɔːs/', 'She brushed the brown horse before going riding.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/horse.png')),
];

const WILD_FOREST_WORDS: VocabWord[] = [
  buildWord(wildForestManifest, 'fox', 'Fox', '/fɒks/', 'A clever red fox darted behind the trees.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/fox.png')),
  buildWord(wildForestManifest, 'bear', 'Bear', '/beər/', 'The grizzly bear caught salmon in the river.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/bear.png')),
  buildWord(wildForestManifest, 'owl', 'Owl', '/aʊl/', 'We heard a barn owl hooting in the dark.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/owl.png')),
  buildWord(wildForestManifest, 'deer', 'Deer', '/dɪər/', 'A quiet deer with tall antlers stood by the trail.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/deer.png')),
  buildWord(wildForestManifest, 'squirrel', 'Squirrel', '/ˈskwɪr.əl/', 'The squirrel buried an acorn for winter.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/squirrel.png')),
  buildWord(wildForestManifest, 'wolf', 'Wolf', '/wʊlf/', 'A gray wolf howled from the snowy ridge.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/wolf.png')),
  buildWord(wildForestManifest, 'hedgehog', 'Hedgehog', '/ˈhedʒ.hɒɡ/', 'The tiny hedgehog curled into a spiky ball.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/hedgehog.png')),
  buildWord(wildForestManifest, 'raccoon', 'Raccoon', '/rəˈkuːn/', 'A masked raccoon peeked out from the bushes.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/raccoon.png')),
  buildWord(wildForestManifest, 'frog', 'Frog', '/frɒɡ/', 'A bright green frog leaped onto the lily pad.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/frog.png')),
];

const OCEAN_BUGS_WORDS: VocabWord[] = [
  buildWord(oceanBugsManifest, 'whale', 'Whale', '/weɪl/', 'A giant blue whale surfaced near the boat.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/whale.png')),
  buildWord(oceanBugsManifest, 'octopus', 'Octopus', '/ˈɒk.tə.pəs/', 'An octopus has eight flexible arms.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/octopus.png')),
  buildWord(oceanBugsManifest, 'shark', 'Shark', '/ʃɑːk/', 'The sleek shark glided silently through deep water.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/shark.png')),
  buildWord(oceanBugsManifest, 'turtle', 'Turtle', '/ˈtɜː.təl/', 'A green sea turtle swam past the coral reef.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/turtle.png')),
  buildWord(oceanBugsManifest, 'crab', 'Crab', '/kræb/', 'The red crab scuttled sideways across the sand.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/crab.png')),
  buildWord(oceanBugsManifest, 'butterfly', 'Butterfly', '/ˈbʌt.ə.flaɪ/', 'An orange butterfly landed gently on the flower.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/butterfly.png')),
  buildWord(oceanBugsManifest, 'bee', 'Bee', '/biː/', 'A busy bumblebee collected sweet nectar.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/bee.png')),
  buildWord(oceanBugsManifest, 'ladybug', 'Ladybug', '/ˈleɪ.di.bʌɡ/', 'She counted six black spots on the red ladybug.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/ladybug.png')),
  buildWord(oceanBugsManifest, 'snail', 'Snail', '/sneɪl/', 'The garden snail carried its spiral shell slowly.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/snail.png')),
];

export const ANIMALS_PACKS: VocabPack[] = [
  {
    id: 'pets-and-farm',
    categoryId: 'animals',
    title: 'Pets & Farm',
    subtitle: '9 friendly companion & barnyard animals',
    level: 'A1',
    accentColor: '#F59E0B',
    availableNow: true,
    words: PETS_FARM_WORDS,
  },
  {
    id: 'wild-and-forest',
    categoryId: 'animals',
    title: 'Wild & Forest',
    subtitle: '9 woodland mammals, birds & amphibians',
    level: 'A1',
    accentColor: '#16A34A',
    availableNow: true,
    words: WILD_FOREST_WORDS,
  },
  {
    id: 'ocean-and-bugs',
    categoryId: 'animals',
    title: 'Ocean & Bugs',
    subtitle: '9 sea creatures & backyard insects',
    level: 'A2',
    accentColor: '#0284C7',
    availableNow: true,
    words: OCEAN_BUGS_WORDS,
  },
  {
    id: 'animals-mega-pile',
    categoryId: 'animals',
    title: 'Animals Mega Pile',
    subtitle: 'Boss Challenge • All 27 animal stickers at once!',
    level: 'A2',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [...PETS_FARM_WORDS, ...WILD_FOREST_WORDS, ...OCEAN_BUGS_WORDS],
  },
  {
    id: 'weather-and-sky',
    categoryId: 'animals',
    title: 'Weather & Sky',
    subtitle: 'Sun, rainbow, tornado, volcano & comet',
    level: 'A2',
    accentColor: '#38BDF8',
    availableNow: false,
    words: [],
  },
  {
    id: 'exotic-wildlife',
    categoryId: 'animals',
    title: 'Exotic Wildlife',
    subtitle: 'Flamingo, chameleon, platypus, axolotl & more',
    level: 'B1',
    accentColor: '#EC4899',
    availableNow: false,
    isBonusAdvanced: true,
    words: [],
  },
];
