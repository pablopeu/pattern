import { defaultComposition } from '../composition/model';
import { IDENTITY, type Point } from '../geometry/matrix';
import { editablePaths } from '../geometry/paper';
import { pathData } from '../geometry/paths';
import { countercurrent } from './countercurrent';

// Wrap eight diagonals of the periodic lattice around one revolution.
// A step along the second basis vector becomes a rotation and contraction.
// Work in the motif frame, before the rosette's initial quarter turn.
const arms = 8,
  size = 218,
  radius = 0.34 * size,
  side = 0.14 * size;
const k = (2 * Math.PI) / (arms * (100 ** 2 + 64 ** 2));
const angle = ({ x, y }: Point) => k * (100 * x + 64 * y);
const logRadius = ({ x, y }: Point) => k * (64 * x - 100 * y);
function bend(p: Point & { in: Point; out: Point }) {
  const r = radius * Math.exp(logRadius(p)),
    a = angle(p),
    x = r * Math.sin(a),
    y = -r * Math.cos(a);
  // Push the two Bézier tangents through the derivative of the exponential.
  const tangent = (v: Point) => ({
    x: x * logRadius(v) - y * angle(v),
    y: y * logRadius(v) + x * angle(v),
  });
  return { x, y: y + radius, in: tangent(p.in), out: tangent(p.out) };
}
export function maelstrom() {
  const project = countercurrent(),
    pattern = project.patterns[0];
  const recipe = defaultComposition('spiral', {
    x: -side / 2,
    y: -side / 2,
    width: side,
    height: side,
  });
  if (recipe.kind !== 'spiral') throw Error('Se esperaba una espiral');
  const step = { x: 0, y: 64 };
  pattern.composition = {
    ...recipe,
    recipe: 'rosette',
    size,
    arms,
    count: 14,
    angle: (angle(step) * 180) / Math.PI,
    ratio: Math.exp(logRadius(step)),
  };
  pattern.symmetryMode = 'free';
  pattern.symmetry.family = 'none';
  pattern.symmetry.group = 'none';
  pattern.placementTransform = IDENTITY;
  pattern.sourceGeometry = pattern.sourceGeometry.map((shape) => ({
    ...shape,
    transform: IDENTITY,
    strokeWidth: shape.strokeWidth * radius * Math.sqrt((k * 2 * Math.PI) / arms),
    pathData: editablePaths(shape)
      .map((part) => pathData({ ...part, nodes: part.nodes.map(bend) }))
      .join(' ')
      // Keep sub-micron precision while eliminating platform-dependent trig noise.
      .replace(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi, (value) => String(+Number(value).toFixed(8))),
  }));
  project.preferences.background = '#f9eed6';
  project.metadata.name = pattern.name = 'El ojo de la marea';
  project.metadata.example = {
    ...project.metadata.example!,
    id: 'gallery-maelstrom',
    validity: 'ARTISTIC',
    description: 'Dos bancos de carpas se enroscan en ocho brazos hasta perderse en el centro.',
    construction: 'Proyección exponencial de Contracorriente sobre una roseta de 14 niveles.',
  };
  return project;
}
