import type { Project } from '../app/model';
import { defaultComposition } from '../composition/model';
import { IDENTITY, type Point } from '../geometry/matrix';
import { editablePaths } from '../geometry/paper';
import { pathData } from '../geometry/paths';
import { countercurrent } from './countercurrent';

// Wrap a whole number of diagonals of the periodic lattice around one revolution.
// A step along the second basis vector becomes a rotation and contraction.
// Work in the motif frame, before the rosette's initial quarter turn.
export function wrapPrint(
  project: Project,
  arms: number,
  width: number,
  height: number,
  slope: number,
  count: number,
) {
  const size = 218,
    radius = 0.34 * size,
    side = 0.14 * size;
  const k = (2 * Math.PI) / (arms * (width ** 2 + (height * slope) ** 2));
  const angle = ({ x, y }: Point) => k * (width * x + height * slope * y);
  const logRadius = ({ x, y }: Point) => k * (height * slope * x - width * y);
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
  const pattern = project.patterns[0];
  const recipe = defaultComposition('spiral', {
    x: -side / 2,
    y: -side / 2,
    width: side,
    height: side,
  });
  if (recipe.kind !== 'spiral') throw Error('Se esperaba una espiral');
  const step = { x: 0, y: height };
  pattern.composition = {
    ...recipe,
    recipe: 'rosette',
    size,
    arms,
    count,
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
  return project;
}
export const tidePaper = '#f9eed6';
export function maelstrom() {
  const project = wrapPrint(countercurrent(), 8, 100, 64, 1, 14),
    pattern = project.patterns[0];
  project.preferences.background = tidePaper;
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
