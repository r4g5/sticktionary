import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import deskSchoolManifestRaw from '../../../assets/stickers/indie-vinyl/desk-and-school/manifest.json';

const deskManifest = deskSchoolManifestRaw as ManifestMap;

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
    subtitle: 'Laptop, smartphone, headphones, camera & printer',
    level: 'A1',
    accentColor: '#6366F1',
    availableNow: false,
    words: [],
  },
  {
    id: 'science-lab',
    categoryId: 'school-office',
    title: 'Science Lab',
    subtitle: 'Microscope, telescope, magnet, beaker & fossil',
    level: 'B1',
    accentColor: '#EC4899',
    availableNow: false,
    isBonusAdvanced: true,
    words: [],
  },
];
