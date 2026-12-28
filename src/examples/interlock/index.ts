import { geometry, newProject, type Geometry } from '../../app/model';
import { multiply, rotate, scale, type Matrix } from '../../geometry/matrix';
import { move } from '../prints/blocks';
import { lazyExample } from '../lazy-entry';
import { contour, period, pitch, type Wing } from './profiles';
import { drawing } from './engraving';

const fleet = ['#196375', '#aa3c27', '#f9eac1', '#e7ad50'];
const garden = ['#f78761', '#ffe2a1', '#563470', '#185970'];
const crossover = ['#226080', '#185562', '#ed873c', '#ffd274'];
const designs = [
  {
    id: 'print-flockflight',
    title: 'El cielo entre las alas',
    description: 'Cada pico de golondrina abre la cola de otra y cada pluma recorta otra ala.',
    species: ['swift', 'swift'],
    colors: fleet,
    angle: 21,
    size: 0.91,
  },
  {
    id: 'print-papilio',
    title: 'Antenas de seda',
    description:
      'Las alas de las mariposas se enganchan por las puntas. Las antenas entran en la cola vecina.',
    species: ['moth', 'moth'],
    colors: garden,
    angle: 90,
    size: 0.74,
  },
  {
    id: 'print-migration',
    title: 'Del aire a la seda',
    description: 'Las golondrinas azules y las mariposas doradas comparten el borde de sus alas.',
    species: ['swift', 'moth'],
    colors: crossover,
    angle: -19,
    size: 0.74,
  },
] as const;

function flock(design: (typeof designs)[number]) {
  const project = newProject(),
    pattern = project.patterns[0];
  const { id, title, description, angle, size, colors, species } = design;
  const width = 2 * period,
    height = pitch * species.length;
  const bodies: Geometry[] = [],
    wash: string[] = [],
    ink: string[] = [],
    gold: string[] = [],
    eyes: string[] = [];
  const paired = species[0] !== species[1];
  const centerButterfly = !paired && species[0] === 'moth';
  for (let row = 0; row < species.length; row++) {
    const type: Wing = species[row];
    const plate = drawing(type, paired);
    for (let col = 0; col < 2; col++) {
      const i = 2 * row + col;
      const transform: Matrix = [
        row % 2 ? -1 : 1,
        0,
        0,
        1,
        (col - 1 + (row % 2)) * period + (centerButterfly ? period / 2 : 0),
        (row + 0.5) * pitch - height / 2 + (centerButterfly ? pitch / 2 : 0),
      ];
      const name = type === 'swift' ? 'Golondrina' : 'Mariposa';
      bodies.push({
        ...geometry('path', contour(type, paired), true),
        name: `${name} ${i + 1} · Silueta`,
        transform,
        fill: colors[i],
        stroke: '#101919',
        strokeWidth: 0.54,
      });
      wash.push(move(plate.wash, transform));
      ink.push(move(plate.ink, transform));
      gold.push(move(plate.gold, transform));
      eyes.push(move(plate.cuts, transform));
    }
  }
  const layer = (name: string, d: string[], fill: string): Geometry => ({
    ...geometry('compound', [], true),
    name,
    pathData: d.join(' '),
    stroke: 'none',
    fill,
    fillRule: 'nonzero',
  });
  pattern.sourceGeometry = [
    ...bodies,
    { ...layer('Medias tintas', wash, '#741d0f'), fillOpacity: 0.28 },
    layer('Talla', ink, '#131c30'),
    { ...layer('Luces', [...gold, ...eyes], '#fff3ca'), fillRule: 'evenodd' },
  ];
  pattern.placementTransform = multiply(rotate(angle), scale(size));
  pattern.symmetryMode = 'own';
  pattern.symmetry = {
    ...pattern.symmetry,
    family: 'wallpaper',
    group: 'p1',
    width: width * size,
    height: height * size,
    orientation: angle,
    angle: 90,
  };
  project.preferences = {
    ...project.preferences,
    grid: false,
    guides: false,
    structureVisible: false,
    snap: false,
    split: false,
    background: '#fff4d5',
  };
  project.metadata.name = pattern.name = title;
  project.metadata.example = {
    id,
    description,
    category: 'Encastres',
    author: 'Pattern Studio',
    artwork: 'original',
    validity: 'EXACT',
    references: [],
    construction: 'Contornos compartidos por traslación y media vuelta.',
  };
  return project;
}
export const interlocks = designs.map((design) =>
  lazyExample(design.id, () => flock(design), design.title),
);
