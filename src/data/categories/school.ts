import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import deskSchoolManifestRaw from '../../../assets/stickers/indie-vinyl/desk-and-school/manifest.json';
import gadgetsTechManifestRaw from '../../../assets/stickers/indie-vinyl/gadgets-and-tech/manifest.json';
import scienceLabManifestRaw from '../../../assets/stickers/indie-vinyl/science-lab/manifest.json';
import shapesManifestRaw from '../../../assets/stickers/indie-vinyl/shapes-and-patterns/manifest.json';

const deskManifest = deskSchoolManifestRaw as ManifestMap;
const gadgetsManifest = gadgetsTechManifestRaw as ManifestMap;
const scienceManifest = scienceLabManifestRaw as ManifestMap;
const shapesManifest = shapesManifestRaw as ManifestMap;

const DESK_SCHOOL_WORDS: VocabWord[] = [
  buildWord(deskManifest, 'pencil', 'Pencil', '/ˈpen.səl/', 'Sharpen your yellow pencil before the math test.', require('../../../assets/stickers/indie-vinyl/desk-and-school/pencil.webp')),
  buildWord(deskManifest, 'notebook', 'Notebook', '/ˈnəʊt.bʊk/', 'Write down every new English word in your notebook.', require('../../../assets/stickers/indie-vinyl/desk-and-school/notebook.webp')),
  buildWord(deskManifest, 'scissors', 'Scissors', '/ˈsɪz.əz/', 'Use the craft scissors to cut along the dotted line.', require('../../../assets/stickers/indie-vinyl/desk-and-school/scissors.webp')),
  buildWord(deskManifest, 'ruler', 'Ruler', '/ˈruː.lər/', 'Draw a straight margin with a wooden ruler.', require('../../../assets/stickers/indie-vinyl/desk-and-school/ruler.webp')),
  buildWord(deskManifest, 'eraser', 'Eraser', '/ɪˈreɪ.zər/', 'Fix the spelling mistake with a soft rubber eraser.', require('../../../assets/stickers/indie-vinyl/desk-and-school/eraser.webp')),
  buildWord(deskManifest, 'globe', 'Globe', '/ɡləʊb/', 'Spin the classroom globe to find another continent.', require('../../../assets/stickers/indie-vinyl/desk-and-school/globe.webp')),
  buildWord(deskManifest, 'calculator', 'Calculator', '/ˈkæl.kjʊ.leɪ.tər/', 'Check the total quickly using a pocket calculator.', require('../../../assets/stickers/indie-vinyl/desk-and-school/calculator.webp')),
  buildWord(deskManifest, 'stapler', 'Stapler', '/ˈsteɪ.plər/', 'Fasten the three worksheet pages together with a stapler.', require('../../../assets/stickers/indie-vinyl/desk-and-school/stapler.webp')),
  buildWord(deskManifest, 'crayon', 'Crayon', '/ˈkreɪ.ən/', 'She colored the autumn leaves with an orange crayon.', require('../../../assets/stickers/indie-vinyl/desk-and-school/crayon.webp')),
];

const GADGETS_TECH_WORDS: VocabWord[] = [
  buildWord(gadgetsManifest, 'laptop', 'Laptop', '/ˈlæp.tɒp/', 'She opened her silver laptop to finish the essay.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/laptop.webp')),
  buildWord(gadgetsManifest, 'smartphone', 'Smartphone', '/ˈsmɑːt.fəʊn/', 'He checked the train schedule on his smartphone.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/smartphone.webp')),
  buildWord(gadgetsManifest, 'headphones', 'Headphones', '/ˈhed.fəʊnz/', 'Put on your headphones to hear every pronunciation clearly.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/headphones.webp')),
  buildWord(gadgetsManifest, 'camera', 'Camera', '/ˈkæm.rə/', 'She took a photo of the sunset with her camera.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/camera.webp')),
  buildWord(gadgetsManifest, 'keyboard', 'Keyboard', '/ˈkiː.bɔːd/', 'The mechanical keyboard clicks softly as you type.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/keyboard.webp')),
  buildWord(gadgetsManifest, 'mouse', 'Mouse', '/maʊs/', 'Click the file icon twice with your wireless mouse.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/mouse.webp')),
  buildWord(gadgetsManifest, 'battery', 'Battery', '/ˈbæt.ər.i/', 'Pop a fresh battery into the remote control.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/battery.webp')),
  buildWord(gadgetsManifest, 'charger', 'Charger', '/ˈtʃɑː.dʒər/', 'Do not forget to pack your phone charger for the trip.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/charger.webp')),
  buildWord(gadgetsManifest, 'printer', 'Printer', '/ˈprɪn.tər/', 'The office printer ran out of white paper.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/printer.webp')),
];

const SCIENCE_LAB_WORDS: VocabWord[] = [
  buildWord(scienceManifest, 'microscope', 'Microscope', '/ˈmaɪ.krə.skəʊp/', 'Look through the microscope to see tiny plant cells.', require('../../../assets/stickers/indie-vinyl/science-lab/microscope.webp')),
  buildWord(scienceManifest, 'telescope', 'Telescope', '/ˈtel.ɪ.skəʊp/', 'We pointed the telescope toward the rings of Saturn.', require('../../../assets/stickers/indie-vinyl/science-lab/telescope.webp')),
  buildWord(scienceManifest, 'magnet', 'Magnet', '/ˈmæɡ.nət/', 'A horseshoe magnet easily picks up iron paperclips.', require('../../../assets/stickers/indie-vinyl/science-lab/magnet.webp')),
  buildWord(scienceManifest, 'beaker', 'Beaker', '/ˈbiː.kər/', 'Pour fifty milliliters of water into the glass beaker.', require('../../../assets/stickers/indie-vinyl/science-lab/beaker.webp')),
  buildWord(scienceManifest, 'thermometer', 'Thermometer', '/θəˈmɒm.ɪ.tər/', 'The thermometer showed the liquid had reached boiling point.', require('../../../assets/stickers/indie-vinyl/science-lab/thermometer.webp')),
  buildWord(scienceManifest, 'compass', 'Compass', '/ˈkʌm.pəs/', 'A brass compass needle always points toward north.', require('../../../assets/stickers/indie-vinyl/science-lab/compass.webp')),
  buildWord(scienceManifest, 'prism', 'Prism', '/ˈprɪz.əm/', 'Sunlight splits into a rainbow inside a glass prism.', require('../../../assets/stickers/indie-vinyl/science-lab/prism.webp')),
  buildWord(scienceManifest, 'fossil', 'Fossil', '/ˈfɒs.əl/', 'They found a spiral shell fossil embedded in the cliff.', require('../../../assets/stickers/indie-vinyl/science-lab/fossil.webp')),
  buildWord(scienceManifest, 'dna', 'DNA', '/ˌdiː.enˈeɪ/', 'Every living cell carries genetic instructions in its DNA.', require('../../../assets/stickers/indie-vinyl/science-lab/dna.webp')),
];

const SHAPES_PATTERNS_WORDS: VocabWord[] = [
  buildWord(shapesManifest, 'circle', 'Circle', '/ˈsɜː.kəl/', 'Draw a neat circle using a round lid.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/circle.webp')),
  buildWord(shapesManifest, 'triangle', 'Triangle', '/ˈtraɪ.æŋ.ɡəl/', 'A triangle always has three straight sides.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/triangle.webp')),
  buildWord(shapesManifest, 'square', 'Square', '/skweər/', 'Fold the paper into an exact square.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/square.webp')),
  buildWord(shapesManifest, 'diamond', 'Diamond', '/ˈdaɪə.mənd/', 'The kite is shaped like a bright diamond.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/diamond.webp')),
  buildWord(shapesManifest, 'hexagon', 'Hexagon', '/ˈhek.sə.ɡən/', 'Every cell in a honeycomb is a hexagon.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/hexagon.webp')),
  buildWord(shapesManifest, 'spiral', 'Spiral', '/ˈspaɪə.rəl/', 'The snail shell curves in a tight spiral.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/spiral.webp')),
  buildWord(shapesManifest, 'stripes', 'Stripes', '/straɪps/', 'He wore a navy shirt with bold white stripes.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/stripes.webp')),
  buildWord(shapesManifest, 'checkered', 'Checkered', '/ˈtʃek.əd/', 'They waved a black and white checkered flag.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/checkered.webp'), 'adjective'),
  buildWord(shapesManifest, 'zigzag', 'Zigzag', '/ˈzɪɡ.zæɡ/', 'The mountain path climbed in a sharp zigzag.', require('../../../assets/stickers/indie-vinyl/shapes-and-patterns/zigzag.webp')),
];

export const SCHOOL_PACKS: VocabPack[] = [
  {
    id: 'desk-and-school',
    categoryId: 'school-office',
    title: 'Desk & Classroom',
    subtitle: '9 everyday school & stationery essentials',
    level: 'A1',
    accentColor: '#3B82F6',
    availableNow: true,
    words: DESK_SCHOOL_WORDS,
  },
  {
    id: 'gadgets-and-tech',
    categoryId: 'school-office',
    title: 'Gadgets & Tech',
    subtitle: '9 everyday digital devices & desk gear',
    level: 'A1',
    accentColor: '#6366F1',
    availableNow: true,
    words: GADGETS_TECH_WORDS,
  },
  {
    id: 'science-lab',
    categoryId: 'school-office',
    title: 'Science Lab',
    subtitle: '9 laboratory, physics & discovery instruments',
    level: 'B1',
    accentColor: '#EC4899',
    availableNow: true,
    isBonusAdvanced: true,
    words: SCIENCE_LAB_WORDS,
  },
  {
    id: 'shapes-and-patterns',
    categoryId: 'school-office',
    title: 'Shapes & Patterns',
    subtitle: '9 core geometry shapes & visual patterns',
    level: 'A1',
    accentColor: '#0EA5E9',
    availableNow: true,
    words: SHAPES_PATTERNS_WORDS,
  },
  {
    id: 'school-mega-pile',
    categoryId: 'school-office',
    title: 'School & Tech Mega Pile',
    subtitle: 'Boss Challenge • All 36 school, shapes & tech stickers!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...DESK_SCHOOL_WORDS,
      ...SHAPES_PATTERNS_WORDS,
      ...GADGETS_TECH_WORDS,
      ...SCIENCE_LAB_WORDS,
    ],
  },
];
