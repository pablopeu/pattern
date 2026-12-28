import { geometry } from '../app/model';
import { drawing } from '../examples/interlock/engraving';
import { contour } from '../examples/interlock/profiles';
import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { countercurrent } from '../examples/countercurrent';
import { maelstrom } from '../examples/maelstrom';
import { interlocks } from '../examples/interlock';
import { newPrints } from '../examples/prints/collection';
import { editablePaths, paperPath } from '../geometry/paper';
import { transformedNodes } from '../geometry/paths';
import { type Matrix, type Point } from '../geometry/matrix';
import { buildScene, expandedTransforms } from '../patterns/engine';
import { parseProject, serialize } from '../persistence/schema';

for (const { create, name, area } of [
  { create: countercurrent, name: 'countercurrent', area: 3200 },
  { create: maelstrom, name: 'maelstrom', area: 3200 },
  ...interlocks.map((entry) => ({ create: entry.create, name: entry.id, area: 3672 })),
  ...newPrints.map((entry) => ({ create: entry.create, name: entry.id, area: 6400 })),
]) {
  it(`${name} conserva todas las costuras interiores, incluidos los controles Bézier`, () => {
    const project = create(),
      id = project.metadata.example!.id;
    const saved = parseProject(readFileSync(`docs/examples/${id}.pattern.json`, 'utf8'));
    const pattern = parseProject(serialize(project)).patterns[0];
    const shapes = pattern.sourceGeometry;
    expect(saved.patterns[0].sourceGeometry.map((g) => g.pathData)).toEqual(
      shapes.map((g) => g.pathData),
    );
    const silhouettes = shapes.filter((g) => g.name.endsWith('Silueta'));
    const interlocked = project.metadata.example!.category === 'Encastres';
    expect(silhouettes).toHaveLength(interlocked ? (id === 'print-migration' ? 8 : 4) : 2);
    if (interlocked) {
      expect(shapes.filter((g) => g.kind === 'path')).toEqual(silhouettes);
      expect(shapes.slice(silhouettes.length).map((g) => g.name)).toEqual([
        'Medias tintas',
        'Talla',
        'Luces',
      ]);
      for (const g of silhouettes) {
        expect(g.closed).toBe(true);
        const path = paperPath(g);
        expect(path.getIntersections(path)).toHaveLength(0);
        path.remove();
        const points = g.nodes.map((n) => [n.x, n.y]);
        const landmarks = g.name.startsWith('Golondrina')
          ? [
              [-35, 0],
              [33, 0],
              [31, -49],
            ]
          : g.name.startsWith('Mariposa')
            ? [
                [-21, -14],
                [-21, 14],
                [5, -45],
              ]
            : [
                [-27, 0],
                [41, 0],
              ];
        expect(points).toEqual(expect.arrayContaining(landmarks));
      }
    }
    const outlines = silhouettes.map((g) => editablePaths(g)[0].nodes);
    const placements = expandedTransforms(
      buildScene(pattern, { x: -160, y: -160, width: 320, height: 320 }),
    );
    if (pattern.composition?.kind === 'spiral') {
      const { arms, count } = pattern.composition;
      expect(placements).toHaveLength(name === 'maelstrom' ? 112 : arms * count);
    } else
      for (const shape of silhouettes) {
        const path = paperPath(shape);
        expect(Math.abs((path as paper.CompoundPath).area)).toBeCloseTo(area, 6);
        path.remove();
      }
    // Compare all four control points in either direction, ignoring roundoff.
    const edges = (m: Matrix) =>
      outlines.flatMap((nodes) => {
        const ns = transformedNodes(nodes, m);
        return ns.map((a, i) => {
          const b = ns[(i + 1) % ns.length];
          return [
            a,
            { x: a.x + a.out.x, y: a.y + a.out.y },
            { x: b.x + b.in.x, y: b.y + b.in.y },
            b,
          ];
        });
      });
    const all = placements.flatMap(edges);
    // Compare distances directly. Two near-identical coordinates can fall
    // on opposite sides of a rounding boundary.
    const equal = (a: Point, b: Point) => Math.abs(a.x - b.x) < 1e-7 && Math.abs(a.y - b.y) < 1e-7;
    const interior = placements.filter((m) => {
      const r = Math.hypot(m[4], m[5]),
        recipe = pattern.composition;
      if (recipe?.kind !== 'spiral') return r < (interlocked ? 1e-6 : 80);
      if (name === 'maelstrom') return r > 9 && r < 35;
      // Finite rosettes have an exposed inner and outer rim. A diagonal
      // spanning two rows needs two neighbours on each side.
      const level = Math.round(Math.log(r / (recipe.size * 0.34)) / Math.log(recipe.ratio));
      const margin = Math.max(
        1,
        Math.round(Math.abs((recipe.angle * Math.PI) / 180 / Math.log(recipe.ratio)) * 2),
      );
      return level >= margin && level < recipe.count - margin;
    });
    expect(interior.length).toBeGreaterThan(0);
    for (const edge of interior.flatMap(edges)) {
      let matches = 0;
      for (const other of all) {
        if (
          (equal(edge[0], other[0]) && edge.every((p, i) => equal(p, other[i]))) ||
          (equal(edge[0], other[3]) && edge.every((p, i) => equal(p, other[3 - i])))
        )
          matches++;
      }
      expect(matches).toBe(2);
    }
  });
}

it('cada talla queda dentro del animal, incluso en las alas de transición', () => {
  for (const top of ['swift', 'moth'] as const)
    for (const bottom of ['swift', 'moth'] as const) {
      const border = paperPath(geometry('path', contour(top, bottom), true));
      for (const pathData of Object.values(drawing(top, bottom))) {
        const marks = paperPath({ ...geometry('compound'), pathData }) as paper.CompoundPath;
        expect(marks.getCrossings(border)).toHaveLength(0);
        for (const mark of marks.children as paper.Path[])
          expect(border.contains(mark.firstSegment.point)).toBe(true);
        marks.remove();
      }
      border.remove();
    }
});
