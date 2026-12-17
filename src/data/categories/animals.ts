import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import exoticWildlifeManifestRaw from '../../../assets/stickers/indie-vinyl/exotic-wildlife/manifest.json';
import oceanBugsManifestRaw from '../../../assets/stickers/indie-vinyl/ocean-and-bugs/manifest.json';
import petsFarmManifestRaw from '../../../assets/stickers/indie-vinyl/pets-and-farm/manifest.json';
import safariZooManifestRaw from '../../../assets/stickers/indie-vinyl/safari-and-zoo/manifest.json';
import weatherSkyManifestRaw from '../../../assets/stickers/indie-vinyl/weather-and-sky/manifest.json';
import wildForestManifestRaw from '../../../assets/stickers/indie-vinyl/wild-and-forest/manifest.json';

const petsFarmManifest = petsFarmManifestRaw as ManifestMap;
const wildForestManifest = wildForestManifestRaw as ManifestMap;
const safariZooManifest = safariZooManifestRaw as ManifestMap;
const oceanBugsManifest = oceanBugsManifestRaw as ManifestMap;
const exoticWildlifeManifest = exoticWildlifeManifestRaw as ManifestMap;
const weatherSkyManifest = weatherSkyManifestRaw as ManifestMap;

const PETS_FARM_WORDS: VocabWord[] = [
  buildWord(petsFarmManifest, 'dog', 'Dog', '/dɒɡ/', 'The friendly golden dog wagged its tail.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/dog.webp')),
  buildWord(petsFarmManifest, 'cat', 'Cat', '/kæt/', 'An orange cat curled up on the sunny windowsill.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/cat.webp')),
  buildWord(petsFarmManifest, 'rabbit', 'Rabbit', '/ˈræb.ɪt/', 'The white rabbit twitched its long ears.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/rabbit.webp')),
  buildWord(petsFarmManifest, 'goldfish', 'Goldfish', '/ˈɡəʊld.fɪʃ/', 'A bright orange goldfish swam across the tank.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/goldfish.webp')),
  buildWord(petsFarmManifest, 'parrot', 'Parrot', '/ˈpær.ət/', 'The colorful parrot can repeat ten English words.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/parrot.webp')),
  buildWord(petsFarmManifest, 'cow', 'Cow', '/kaʊ/', 'The spotted dairy cow grazed in the green field.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/cow.webp')),
  buildWord(petsFarmManifest, 'pig', 'Pig', '/pɪɡ/', 'The pink pig rolled happily in the warm mud.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/pig.webp')),
  buildWord(petsFarmManifest, 'chicken', 'Chicken', '/ˈtʃɪk.ɪn/', 'The farm chicken woke everyone up at sunrise.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/chicken.webp')),
  buildWord(petsFarmManifest, 'horse', 'Horse', '/hɔːs/', 'She brushed the brown horse before going riding.', require('../../../assets/stickers/indie-vinyl/pets-and-farm/horse.webp')),
];

const WILD_FOREST_WORDS: VocabWord[] = [
  buildWord(wildForestManifest, 'fox', 'Fox', '/fɒks/', 'A clever red fox darted behind the trees.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/fox.webp')),
  buildWord(wildForestManifest, 'bear', 'Bear', '/beər/', 'The grizzly bear caught salmon in the river.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/bear.webp')),
  buildWord(wildForestManifest, 'owl', 'Owl', '/aʊl/', 'We heard a barn owl hooting in the dark.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/owl.webp')),
  buildWord(wildForestManifest, 'deer', 'Deer', '/dɪər/', 'A quiet deer with tall antlers stood by the trail.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/deer.webp')),
  buildWord(wildForestManifest, 'squirrel', 'Squirrel', '/ˈskwɪr.əl/', 'The squirrel buried an acorn for winter.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/squirrel.webp')),
  buildWord(wildForestManifest, 'wolf', 'Wolf', '/wʊlf/', 'A gray wolf howled from the snowy ridge.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/wolf.webp')),
  buildWord(wildForestManifest, 'hedgehog', 'Hedgehog', '/ˈhedʒ.hɒɡ/', 'The tiny hedgehog curled into a spiky ball.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/hedgehog.webp')),
  buildWord(wildForestManifest, 'raccoon', 'Raccoon', '/rəˈkuːn/', 'A masked raccoon peeked out from the bushes.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/raccoon.webp')),
  buildWord(wildForestManifest, 'frog', 'Frog', '/frɒɡ/', 'A bright green frog leaped onto the lily pad.', require('../../../assets/stickers/indie-vinyl/wild-and-forest/frog.webp')),
];

const SAFARI_ZOO_WORDS: VocabWord[] = [
  buildWord(safariZooManifest, 'lion', 'Lion', '/ˈlaɪ.ən/', 'A golden lion rested in the afternoon shade.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/lion.webp')),
  buildWord(safariZooManifest, 'elephant', 'Elephant', '/ˈel.ɪ.fənt/', 'The gray elephant lifted its long trunk to greet us.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/elephant.webp')),
  buildWord(safariZooManifest, 'giraffe', 'Giraffe', '/dʒɪˈrɑːf/', 'A tall giraffe nibbled leaves from the highest branch.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/giraffe.webp')),
  buildWord(safariZooManifest, 'zebra', 'Zebra', '/ˈzeb.rə/', 'Every zebra has a unique black-and-white stripe pattern.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/zebra.webp')),
  buildWord(safariZooManifest, 'monkey', 'Monkey', '/ˈmʌŋ.ki/', 'A playful monkey swung quickly between branches.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/monkey.webp')),
  buildWord(safariZooManifest, 'tiger', 'Tiger', '/ˈtaɪ.ɡər/', 'The orange tiger stepped silently through tall grass.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/tiger.webp')),
  buildWord(safariZooManifest, 'penguin', 'Penguin', '/ˈpeŋ.ɡwɪn/', 'A black-and-white penguin waddled across the ice.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/penguin.webp')),
  buildWord(safariZooManifest, 'kangaroo', 'Kangaroo', '/ˌkæŋ.ɡəˈruː/', 'The kangaroo carried its baby safely in its pouch.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/kangaroo.webp')),
  buildWord(safariZooManifest, 'panda', 'Panda', '/ˈpæn.də/', 'A giant panda munched happily on fresh green bamboo.', require('../../../assets/stickers/indie-vinyl/safari-and-zoo/panda.webp')),
];

const OCEAN_BUGS_WORDS: VocabWord[] = [
  buildWord(oceanBugsManifest, 'whale', 'Whale', '/weɪl/', 'A giant blue whale surfaced near the boat.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/whale.webp')),
  buildWord(oceanBugsManifest, 'octopus', 'Octopus', '/ˈɒk.tə.pəs/', 'An octopus has eight flexible arms.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/octopus.webp')),
  buildWord(oceanBugsManifest, 'shark', 'Shark', '/ʃɑːk/', 'The sleek shark glided silently through deep water.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/shark.webp')),
  buildWord(oceanBugsManifest, 'turtle', 'Turtle', '/ˈtɜː.təl/', 'A green sea turtle swam past the coral reef.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/turtle.webp')),
  buildWord(oceanBugsManifest, 'crab', 'Crab', '/kræb/', 'The red crab scuttled sideways across the sand.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/crab.webp')),
  buildWord(oceanBugsManifest, 'butterfly', 'Butterfly', '/ˈbʌt.ə.flaɪ/', 'An orange butterfly landed gently on the flower.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/butterfly.webp')),
  buildWord(oceanBugsManifest, 'bee', 'Bee', '/biː/', 'A busy bumblebee collected sweet nectar.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/bee.webp')),
  buildWord(oceanBugsManifest, 'ladybug', 'Ladybug', '/ˈleɪ.di.bʌɡ/', 'She counted six black spots on the red ladybug.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/ladybug.webp')),
  buildWord(oceanBugsManifest, 'snail', 'Snail', '/sneɪl/', 'The garden snail carried its spiral shell slowly.', require('../../../assets/stickers/indie-vinyl/ocean-and-bugs/snail.webp')),
];

const EXOTIC_WILDLIFE_WORDS: VocabWord[] = [
  buildWord(exoticWildlifeManifest, 'flamingo', 'Flamingo', '/fləˈmɪŋ.ɡəʊ/', 'A tall pink flamingo balanced gracefully on one leg.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/flamingo.webp')),
  buildWord(exoticWildlifeManifest, 'chameleon', 'Chameleon', '/kəˈmiː.li.ən/', 'The chameleon blended into the green branch.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/chameleon.webp')),
  buildWord(exoticWildlifeManifest, 'toucan', 'Toucan', '/ˈtuː.kæn/', 'A tropical toucan perched with its bright orange beak.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/toucan.webp')),
  buildWord(exoticWildlifeManifest, 'platypus', 'Platypus', '/ˈplæt.ɪ.pəs/', 'The platypus is a unique mammal with a duck-like bill.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/platypus.webp')),
  buildWord(exoticWildlifeManifest, 'sloth', 'Sloth', '/sləʊθ/', 'A sleepy sloth hung peacefully from the tree limb.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/sloth.webp')),
  buildWord(exoticWildlifeManifest, 'peacock', 'Peacock', '/ˈpiː.kɒk/', 'The peacock spread its dazzling blue and green tail.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/peacock.webp')),
  buildWord(exoticWildlifeManifest, 'jellyfish', 'Jellyfish', '/ˈdʒel.i.fɪʃ/', 'A glowing jellyfish drifted gently through the sea.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/jellyfish.webp')),
  buildWord(exoticWildlifeManifest, 'seahorse', 'Seahorse', '/ˈsiː.hɔːs/', 'A golden seahorse curled its tail around the seagrass.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/seahorse.webp')),
  buildWord(exoticWildlifeManifest, 'axolotl', 'Axolotl', '/ˌæk.səˈlɒt.əl/', 'The pink axolotl has feathery gills on its head.', require('../../../assets/stickers/indie-vinyl/exotic-wildlife/axolotl.webp')),
];

const WEATHER_SKY_WORDS: VocabWord[] = [
  buildWord(weatherSkyManifest, 'sun', 'Sun', '/sʌn/', 'The bright golden sun warmed up the morning air.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/sun.webp')),
  buildWord(weatherSkyManifest, 'rainbow', 'Rainbow', '/ˈreɪn.bəʊ/', 'A colorful rainbow arched across the sky after the shower.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/rainbow.webp')),
  buildWord(weatherSkyManifest, 'cloud', 'Cloud', '/klaʊd/', 'A dark rain cloud drifted slowly over the valley.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/cloud.webp')),
  buildWord(weatherSkyManifest, 'lightning', 'Lightning', '/ˈlaɪt.nɪŋ/', 'A bright flash of lightning lit up the stormy night.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/lightning.webp')),
  buildWord(weatherSkyManifest, 'snowflake', 'Snowflake', '/ˈsnəʊ.fleɪk/', 'Every icy snowflake has its own delicate crystal pattern.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/snowflake.webp')),
  buildWord(weatherSkyManifest, 'tornado', 'Tornado', '/tɔːˈneɪ.dəʊ/', 'The spinning tornado kicked up dust across the plains.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/tornado.webp')),
  buildWord(weatherSkyManifest, 'moon', 'Moon', '/muːn/', 'A glowing crescent moon rose above the quiet hills.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/moon.webp')),
  buildWord(weatherSkyManifest, 'volcano', 'Volcano', '/vɒlˈkeɪ.nəʊ/', 'Hot orange lava poured down the rocky volcano.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/volcano.webp')),
  buildWord(weatherSkyManifest, 'comet', 'Comet', '/ˈkɒm.ɪt/', 'A blazing comet streaked past the stars at midnight.', require('../../../assets/stickers/indie-vinyl/weather-and-sky/comet.webp')),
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
    id: 'safari-and-zoo',
    categoryId: 'animals',
    title: 'Safari & Zoo',
    subtitle: '9 iconic savanna & zoo favorites',
    level: 'A1',
    accentColor: '#EAB308',
    availableNow: true,
    words: SAFARI_ZOO_WORDS,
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
    id: 'weather-and-sky',
    categoryId: 'animals',
    title: 'Weather & Sky',
    subtitle: '9 sky, storm & natural phenomena stickers',
    level: 'A2',
    accentColor: '#38BDF8',
    availableNow: true,
    words: WEATHER_SKY_WORDS,
  },
  {
    id: 'exotic-wildlife',
    categoryId: 'animals',
    title: 'Exotic Wildlife',
    subtitle: '9 rare & tropical creatures',
    level: 'B1',
    accentColor: '#EC4899',
    availableNow: true,
    isBonusAdvanced: true,
    words: EXOTIC_WILDLIFE_WORDS,
  },
  {
    id: 'animals-mega-pile',
    categoryId: 'animals',
    title: 'Animals & Nature Mega Pile',
    subtitle: 'Boss Challenge • All 54 animal & weather stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...PETS_FARM_WORDS,
      ...WILD_FOREST_WORDS,
      ...SAFARI_ZOO_WORDS,
      ...OCEAN_BUGS_WORDS,
      ...WEATHER_SKY_WORDS,
      ...EXOTIC_WILDLIFE_WORDS,
    ],
  },
];
