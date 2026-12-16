import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import deskSchoolManifestRaw from '../../../assets/stickers/indie-vinyl/desk-and-school/manifest.json';
import gadgetsTechManifestRaw from '../../../assets/stickers/indie-vinyl/gadgets-and-tech/manifest.json';
import scienceLabManifestRaw from '../../../assets/stickers/indie-vinyl/science-lab/manifest.json';

const deskManifest = deskSchoolManifestRaw as ManifestMap;
const gadgetsManifest = gadgetsTechManifestRaw as ManifestMap;
const scienceManifest = scienceLabManifestRaw as ManifestMap;

const DESK_SCHOOL_WORDS: VocabWord[] = [
  buildWord(deskManifest, 'pencil', 'Pencil', '/ˈpen.səl/', 'Sharpen your yellow pencil before the math test.', require('../../../assets/stickers/indie-vinyl/desk-and-school/pencil.png')),
  buildWord(deskManifest, 'notebook', 'Notebook', '/ˈnəʊt.bʊk/', 'Write down every new English word in your notebook.', require('../../../assets/stickers/indie-vinyl/desk-and-school/notebook.png')),
  buildWord(deskManifest, 'scissors', 'Scissors', '/ˈsɪz.əz/', 'Use the craft scissors to cut along the dotted line.', require('../../../assets/stickers/indie-vinyl/desk-and-school/scissors.png')),
  buildWord(deskManifest, 'ruler', 'Ruler', '/ˈruː.lər/', 'Draw a straight margin with a wooden ruler.', require('../../../assets/stickers/indie-vinyl/desk-and-school/ruler.png')),
  buildWord(deskManifest, 'eraser', 'Eraser', '/ɪˈreɪ.zər/', 'Fix the spelling mistake with a soft rubber eraser.', require('../../../assets/stickers/indie-vinyl/desk-and-school/eraser.png')),
  buildWord(deskManifest, 'globe', 'Globe', '/ɡləʊb/', 'Spin the classroom globe to find another continent.', require('../../../assets/stickers/indie-vinyl/desk-and-school/globe.png')),
  buildWord(deskManifest, 'calculator', 'Calculator', '/ˈkæl.kjʊ.leɪ.tər/', 'Check the total quickly using a pocket calculator.', require('../../../assets/stickers/indie-vinyl/desk-and-school/calculator.png')),
  buildWord(deskManifest, 'stapler', 'Stapler', '/ˈsteɪ.plər/', 'Fasten the three worksheet pages together with a stapler.', require('../../../assets/stickers/indie-vinyl/desk-and-school/stapler.png')),
  buildWord(deskManifest, 'crayon', 'Crayon', '/ˈkreɪ.ən/', 'She colored the autumn leaves with an orange crayon.', require('../../../assets/stickers/indie-vinyl/desk-and-school/crayon.png')),
];

const GADGETS_TECH_WORDS: VocabWord[] = [
  buildWord(gadgetsManifest, 'laptop', 'Laptop', '/ˈlæp.tɒp/', 'She opened her silver laptop to finish the essay.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/laptop.png')),
  buildWord(gadgetsManifest, 'smartphone', 'Smartphone', '/ˈsmɑːt.fəʊn/', 'He checked the train schedule on his smartphone.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/smartphone.png')),
  buildWord(gadgetsManifest, 'headphones', 'Headphones', '/ˈhed.fəʊnz/', 'Put on your headphones to hear every pronunciation clearly.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/headphones.png')),
  buildWord(gadgetsManifest, 'camera', 'Camera', '/ˈkæm.rə/', 'She took a photo of the sunset with her camera.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/camera.png')),
  buildWord(gadgetsManifest, 'keyboard', 'Keyboard', '/ˈkiː.bɔːd/', 'The mechanical keyboard clicks softly as you type.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/keyboard.png')),
  buildWord(gadgetsManifest, 'mouse', 'Mouse', '/maʊs/', 'Click the file icon twice with your wireless mouse.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/mouse.png')),
  buildWord(gadgetsManifest, 'battery', 'Battery', '/ˈbæt.ər.i/', 'Pop a fresh battery into the remote control.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/battery.png')),
  buildWord(gadgetsManifest, 'charger', 'Charger', '/ˈtʃɑː.dʒər/', 'Do not forget to pack your phone charger for the trip.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/charger.png')),
  buildWord(gadgetsManifest, 'printer', 'Printer', '/ˈprɪn.tər/', 'The office printer ran out of white paper.', require('../../../assets/stickers/indie-vinyl/gadgets-and-tech/printer.png')),
];

const SCIENCE_LAB_WORDS: VocabWord[] = [
  buildWord(scienceManifest, 'microscope', 'Microscope', '/ˈmaɪ.krə.skəʊp/', 'Look through the microscope to see tiny plant cells.', require('../../../assets/stickers/indie-vinyl/science-lab/microscope.png')),
  buildWord(scienceManifest, 'telescope', 'Telescope', '/ˈtel.ɪ.skəʊp/', 'We pointed the telescope toward the rings of Saturn.', require('../../../assets/stickers/indie-vinyl/science-lab/telescope.png')),
  buildWord(scienceManifest, 'magnet', 'Magnet', '/ˈmæɡ.nət/', 'A horseshoe magnet easily picks up iron paperclips.', require('../../../assets/stickers/indie-vinyl/science-lab/magnet.png')),
  buildWord(scienceManifest, 'beaker', 'Beaker', '/ˈbiː.kər/', 'Pour fifty milliliters of water into the glass beaker.', require('../../../assets/stickers/indie-vinyl/science-lab/beaker.png')),
  buildWord(scienceManifest, 'thermometer', 'Thermometer', '/θəˈmɒm.ɪ.tər/', 'The thermometer showed the liquid had reached boiling point.', require('../../../assets/stickers/indie-vinyl/science-lab/thermometer.png')),
  buildWord(scienceManifest, 'compass', 'Compass', '/ˈkʌm.pəs/', 'A brass compass needle always points toward north.', require('../../../assets/stickers/indie-vinyl/science-lab/compass.png')),
  buildWord(scienceManifest, 'prism', 'Prism', '/ˈprɪz.əm/', 'Sunlight splits into a rainbow inside a glass prism.', require('../../../assets/stickers/indie-vinyl/science-lab/prism.png')),
  buildWord(scienceManifest, 'fossil', 'Fossil', '/ˈfɒs.əl/', 'They found a spiral shell fossil embedded in the cliff.', require('../../../assets/stickers/indie-vinyl/science-lab/fossil.png')),
  buildWord(scienceManifest, 'dna', 'DNA', '/ˌdiː.enˈeɪ/', 'Every living cell carries genetic instructions in its DNA.', require('../../../assets/stickers/indie-vinyl/science-lab/dna.png')),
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
    id: 'school-mega-pile',
    categoryId: 'school-office',
    title: 'School & Tech Mega Pile',
    subtitle: 'Boss Challenge • All 27 school & tech stickers at once!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...DESK_SCHOOL_WORDS,
      ...GADGETS_TECH_WORDS,
      ...SCIENCE_LAB_WORDS,
    ],
  },
];
