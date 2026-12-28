import { lazyExample } from '../lazy-entry';
import { wrapPrint } from '../maelstrom';
import { printPair, type Palette, type Block } from './blocks';
import { owl, lynx } from './night';
import { soldier, miner } from './trades';
import { toucan, elephant, whale } from './jungle';
import { radio, spade, clock } from './objects';
import { moth, bee, beetle } from './garden';
import { sailboat, beacon, crab } from './coast';

type Drawing = () => Block;
// Ground, second ink, light, key plate and fine highlights.
const colors = {
  ember: ['#b43a28', '#e77934', '#ffe2aa', '#37162a', '#ffd586'],
  coal: ['#44404c', '#96817b', '#f5dcab', '#151627', '#fff4d6'],
  sage: ['#637967', '#aab179', '#f6dda3', '#1d3332', '#fff4bb'],
  snow: ['#f5e8ce', '#b7cece', '#fffdf0', '#253659', '#ffe7aa'],
  lapis: ['#224273', '#407ba1', '#ffdd95', '#0b193e', '#ffedca'],
  saffron: ['#efb443', '#ca522d', '#ffefa9', '#4e2028', '#fff1ae'],
  indigo: ['#44376b', '#8171ac', '#ffd585', '#1b133b', '#fff1c9'],
  moss: ['#2b6557', '#829944', '#f0dc89', '#112d29', '#feeeae'],
  wine: ['#702541', '#c74e49', '#ffcf9b', '#28142b', '#ffe5b6'],
  mint: ['#63b7ad', '#197c7b', '#f6e5bd', '#113a4f', '#ffffcc'],
  rose: ['#dd9287', '#b53c56', '#ffe2bc', '#4d2239', '#fff1d1'],
  sky: ['#6899be', '#29567e', '#f7f0d7', '#132d51', '#f9f5df'],
  sand: ['#ecc08a', '#b16c45', '#fff0c7', '#433331', '#fff8dc'],
  obsidian: ['#23232c', '#595760', '#dfcdb0', '#090d19', '#fff2d4'],
  plum: ['#723557', '#b76a85', '#f6ceb0', '#301732', '#ffefd2'],
  lagoon: ['#116a75', '#32a5a0', '#f9db89', '#092d3a', '#ffebaf'],
  fern: ['#88a764', '#426954', '#e7efa7', '#14382f', '#fff4b1'],
  copper: ['#9b482f', '#dc8d48', '#ffdfa8', '#301f22', '#ffe39d'],
  ivory: ['#e0d5b6', '#b59661', '#fff4d0', '#222e36', '#fff4da'],
} satisfies Record<string, Palette>;
type Color = keyof typeof colors;
type Layout =
  | [tilt: number, zoom: number, stagger: boolean]
  | [arms: number, slope: number, levels: number, paper: string];
type Study = [string, string, string, Drawing, Drawing, Color, Color, Layout];
const studies: Study[] = [
  [
    'watch',
    'La guardia del bosque',
    'Búhos de ojos dorados vigilan el centro de la rueda.',
    owl,
    owl,
    'indigo',
    'saffron',
    [6, 1, 11, '#f7e8c7'],
  ],
  [
    'parade',
    'Cambio de guardia',
    'Las viseras y los mentones recortan la fila de soldados.',
    soldier,
    soldier,
    'ember',
    'coal',
    [-14, 0.76, true],
  ],
  [
    'eclipse',
    'Eclipse de seda',
    'Los ocelos de las polillas dibujan anillos de luz.',
    moth,
    moth,
    'wine',
    'ivory',
    [5, 0, 8, '#201728'],
  ],
  [
    'flock',
    'El dosel',
    'Los picos de los tucanes se encastran en el plumaje.',
    toucan,
    toucan,
    'lagoon',
    'saffron',
    [12, 0.73, true],
  ],
  [
    'broadcast',
    'Onda corta',
    'Radios de baquelita alternan diales y rejillas.',
    radio,
    radio,
    'mint',
    'ember',
    [0, 0.67, true],
  ],
  [
    'home',
    'Puerto de regreso',
    'Los veleros siguen la señal de los faros hacia el centro.',
    sailboat,
    beacon,
    'lapis',
    'copper',
    [6, -1, 12, '#f7edda'],
  ],
  [
    'paws',
    'Tejados de cobre',
    'Orejas y bigotes entrelazan dos familias de gatos.',
    lynx,
    lynx,
    'copper',
    'sand',
    [0, 0.79, true],
  ],
  [
    'gallery',
    'Bajo tierra',
    'Los obreros relevan a sus compañeros en la mina.',
    miner,
    miner,
    'sage',
    'saffron',
    [10, 0.71, true],
  ],
  [
    'honey',
    'Casa de miel',
    'Las alas de las abejas se abren sobre el panal.',
    bee,
    bee,
    'saffron',
    'moss',
    [-30, 0.68, true],
  ],
  [
    'tide',
    'Tenazas de coral',
    'Las pinzas de los cangrejos se cierran en el remolino.',
    crab,
    crab,
    'ember',
    'sky',
    [5, 1, 10, '#fce5be'],
  ],
  [
    'orchard',
    'La huerta',
    'Palas de jardín asoman entre hojas y semillas.',
    spade,
    spade,
    'fern',
    'copper',
    [-25, 0.67, true],
  ],
  [
    'giants',
    'Paso de gigantes',
    'Una caravana de elefantes con orejas en abanico.',
    elephant,
    elephant,
    'plum',
    'mint',
    [-8, 0.78, false],
  ],
  [
    'time',
    'Las horas de arena',
    'El último grano cae de un reloj al siguiente.',
    clock,
    clock,
    'obsidian',
    'ivory',
    [0, 0.72, true],
  ],
  [
    'rain',
    'Después de la lluvia',
    'Escarabajos de jade y oro bajo la luz del jardín.',
    beetle,
    beetle,
    'lagoon',
    'fern',
    [26, 0.63, true],
  ],
  [
    'harbor',
    'Viento de popa',
    'Las proas cruzan el oleaje al caer el sol.',
    sailboat,
    sailboat,
    'sky',
    'wine',
    [-8, 0.72, true],
  ],
  [
    'drift',
    'El canto azul',
    'Ballenas y olas se reúnen bajo la superficie.',
    whale,
    whale,
    'lapis',
    'mint',
    [7, -2, 14, '#e0efe9'],
  ],
  [
    'midnight',
    'Medianoche',
    'El borde de cada lechuza se esconde en el ala vecina.',
    owl,
    owl,
    'obsidian',
    'snow',
    [0, 0.76, true],
  ],
  [
    'cove',
    'Rocas vivas',
    'Pinzas abiertas entre los pliegues de la orilla.',
    crab,
    crab,
    'rose',
    'copper',
    [-12, 0.68, true],
  ],
  [
    'dawn',
    'Turno del alba',
    'Mineros y soldados forman dos columnas alrededor del vacío.',
    miner,
    soldier,
    'coal',
    'ember',
    [7, 1, 6, '#eddfc5'],
  ],
  [
    'wings',
    'Atlas nocturno',
    'Parejas de polillas con cuatro ojos en las alas.',
    moth,
    moth,
    'indigo',
    'rose',
    [31, 0.72, true],
  ],
  [
    'cape',
    'Cabo de niebla',
    'La luz de los faros cruza dos bandadas de aves.',
    beacon,
    beacon,
    'lagoon',
    'sky',
    [0, 0.72, false],
  ],
  [
    'sound',
    'Bajo la espuma',
    'El surtidor de cada ballena divide la ola vecina.',
    whale,
    whale,
    'mint',
    'lapis',
    [-19, 0.7, true],
  ],
  [
    'hours',
    'El tiempo vuela',
    'Un reloj y un escarabajo comparten el mismo pulso.',
    clock,
    beetle,
    'copper',
    'sage',
    [6, 0, 9, '#271d26'],
  ],
];
export const newPrints = studies.map(([slug, title, description, first, second, a, b, layout]) => {
  const id = 'print-' + slug;
  const entry = lazyExample(
    id,
    () => {
      const disk = layout.length === 4;
      const blocks: [Block, Block] = [first(), second()];
      if (blocks[0].left !== blocks[1].left) throw Error('Perfiles laterales incompatibles');
      const p = printPair(
        blocks,
        [colors[a], colors[b]],
        disk ? 0 : layout[0],
        disk ? 1 : layout[1],
        disk ? false : layout[2],
      );
      if (disk) {
        wrapPrint(p, layout[0], 160, 80, layout[1], layout[2]);
        p.preferences.background = layout[3];
      }
      p.metadata.name = p.patterns[0].name = title;
      p.metadata.example = {
        id,
        description,
        category: disk ? 'Remolinos' : 'Grabados',
        artwork: 'original',
        author: 'Pattern Studio',
        validity: 'ARTISTIC',
        references: [],
        construction: disk
          ? 'Proyección exponencial con giros y escalas enlazados.'
          : 'Dos matrices de cinco tintas sobre una red de traslaciones.',
      };
      return p;
    },
    title,
  );
  return layout.length === 4 ? Object.assign(entry, { paper: layout[3] }) : entry;
});
