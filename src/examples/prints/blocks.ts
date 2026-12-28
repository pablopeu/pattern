import { geometry, newProject, type Geometry } from '../../app/model';
import { rotate, translate, type Matrix } from '../../geometry/matrix';
import { editablePaths } from '../../geometry/paper';
import { pathData } from '../../geometry/paths';

export type Palette = [string, string, string, string, string];
export interface Block {
  top: string;
  left: string;
  accent: string;
  light: string;
  ink: string;
  cut: string;
}
export const repeat = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join(' ');
export const dot = (x: number, y: number, r: number, h = r) =>
  `M${x - r} ${y}a${r} ${h} 0 1 0 ${2 * r} 0a${r} ${h} 0 1 0 ${-2 * r} 0Z`;
export function move(d: string, transform: Matrix) {
  return editablePaths({ ...geometry('compound'), pathData: d, transform })
    .map(pathData)
    .join(' ');
}
export const both = (d: string) => d + ' ' + move(d, [-1, 0, 0, 1, 80, 0]);
export const feathers = (x: number, y: number, n: number, step: number, size: number) =>
  repeat(
    n,
    (i) =>
      `M${x + i * step} ${y}q${size} ${size * 2} ${2 * size} 0q${-size} ${size * 3.4} ${-2 * size} 0Z`,
  );

// A woodblock is bounded by two open paths. Both opposite edges reuse
// the original knots with the handles exchanged in reverse traversal.
function border(block: Block) {
  const edge = (d: string) => editablePaths({ ...geometry('compound'), pathData: d })[0];
  const top = edge(block.top),
    left = edge(block.left);
  const back = (line: typeof top, x: number, y: number) =>
    line.nodes
      .slice()
      .reverse()
      .map((p) => ({
        x: p.x + x,
        y: p.y + y,
        in: p.out,
        out: p.in,
      }));
  const sides = [
    top.nodes,
    left.nodes.map((p) => ({ ...p, x: p.x + 80 })),
    back(top, 0, 80),
    back(left, 0, 0),
  ];
  const nodes = sides.flatMap((side, i) =>
    side.slice(0, -1).map((p, j) => (j ? p : { ...p, in: sides[(i + 3) % 4].at(-1)!.in })),
  );
  return pathData({ ...top, closed: true, nodes });
}

export function printPair(
  blocks: [Block, Block],
  palettes: [Palette, Palette],
  tilt: number,
  zoom: number,
  stagger: boolean,
) {
  const project = newProject(),
    pat = project.patterns[0];
  const names = ['Silueta', 'Segunda tinta', 'Luz', 'Grabado', 'Reservas'];
  const paths = blocks.map((block) => [
    border(block),
    block.accent,
    block.light,
    block.ink,
    block.cut,
  ]);
  pat.sourceGeometry = palettes.flatMap((palette, index) =>
    paths[index].map(
      (d, i): Geometry => ({
        ...geometry('compound', [], true),
        name: `${index + 1} · ${names[i]}`,
        pathData: d,
        transform: translate(index * 80 - 80, -40),
        fill: palette[i],
        stroke: i === 0 ? palette[3] : 'none',
        strokeWidth: i === 0 ? 0.76 : 0.2,
        fillRule: 'nonzero',
      }),
    ),
  );
  pat.symmetryMode = 'own';
  pat.symmetry = {
    ...pat.symmetry,
    family: 'wallpaper',
    group: 'p1',
    width: 160 * zoom,
    height: 80 * zoom * (stagger ? Math.SQRT2 : 1),
    angle: stagger ? 45 : 90,
    orientation: tilt,
  };
  const [a, b, c, d] = rotate(tilt);
  pat.placementTransform = [a * zoom, b * zoom, c * zoom, d * zoom, 0, 0];
  project.preferences = {
    ...project.preferences,
    grid: false,
    guides: false,
    structureVisible: false,
    snap: false,
    split: false,
    background: palettes[0][3],
  };
  return project;
}
