import { geometry, newProject, type Geometry } from '../../app/model';
import { multiply, rotate, scale, type Matrix } from '../../geometry/matrix';
import { move, dot } from '../prints/blocks';
import { lazyExample } from '../lazy-entry';
import { contour, period, pitch, type Wing } from './profiles';
import { drawing } from './engraving';

const fleet = ['#196375', '#aa3c27', '#f9eac1', '#e7ad50'];
const garden = ['#52416f', '#177175', '#ee8966', '#ffe6ac'];
const crossover = [
  '#204467',
  '#146974',
  '#dba24b',
  '#f2dba0',
  '#743358',
  '#35204c',
  '#ed8864',
  '#f5bc78',
];
const designs = [
  {
    id: 'print-flockflight',
    title: 'El cielo entre las alas',
    description: 'Cada pico de golondrina abre la cola de otra y cada pluma recorta otra ala.',
    seams: ['swift', 'swift'],
    colors: fleet,
    angle: 21,
    size: 0.91,
  },
  {
    id: 'print-papilio',
    title: 'Antenas de seda',
    description:
      'Las alas de las mariposas se enganchan por las puntas. Las antenas entran en la cola vecina.',
    seams: ['moth', 'moth'],
    colors: garden,
    angle: 98,
    size: 0.84,
  },
  {
    id: 'print-migration',
    title: 'Del aire a la seda',
    description: 'Las plumas se transforman en alas de mariposa y vuelven a ser plumas.',
    seams: ['swift', 'swift', 'moth', 'moth'],
    colors: crossover,
    angle: 90,
    size: 0.56,
  },
] as const;

function pupil(side: Wing) {
  return side === 'swift' ? dot(-19, -1, 1.13) : dot(6, -34, 3, 3.5) + dot(34, -18, 2.9);
}
function flock(design: (typeof designs)[number]) {
  const project = newProject(),
    pattern = project.patterns[0];
  const { id, title, description, angle, size, colors, seams } = design;
  const width = 2 * period,
    height = pitch * seams.length;
  const bodies: Geometry[] = [],
    wash: string[] = [],
    ink: string[] = [],
    gold: string[] = [],
    eyes: string[] = [];
  for (let row = 0; row < seams.length; row++) {
    const top: Wing = seams[row],
      bottom: Wing = seams[(row + 1) % seams.length];
    const plate = drawing(top, bottom),
      mixed = top !== bottom;
    const cuts =
      (top === 'moth' ? pupil('moth') : '') +
      (bottom === 'moth' ? move(pupil('moth'), [1, 0, 0, -1, 0, 0]) : '') +
      (mixed ? dot(-11, 0, 1.2) : top === 'swift' ? pupil('swift') : '');
    for (let col = 0; col < 2; col++) {
      const i = 2 * row + col;
      const transform: Matrix = [
        row % 2 ? -1 : 1,
        0,
        0,
        1,
        (col - 1 + (row % 2)) * period,
        (row + 0.5) * pitch - height / 2,
      ];
      const name = mixed ? 'Transición' : top === 'swift' ? 'Golondrina' : 'Mariposa';
      bodies.push({
        ...geometry('path', contour(top, bottom), true),
        name: `${name} ${i + 1} · Silueta`,
        transform,
        fill: colors[i],
        stroke: '#101919',
        strokeWidth: 0.54,
      });
      wash.push(move(plate.wash, transform));
      ink.push(move(plate.ink, transform));
      gold.push(move(plate.gold, transform));
      eyes.push(move(cuts, transform));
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
