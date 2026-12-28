import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { countercurrent } from '../examples/countercurrent';
import { maelstrom } from '../examples/maelstrom';
import { editablePaths, paperPath } from '../geometry/paper';
import { transformedNodes } from '../geometry/paths';
import { type Matrix, type Point } from '../geometry/matrix';
import { buildScene, expandedTransforms } from '../patterns/engine';
import { parseProject, serialize } from '../persistence/schema';

for (const create of [countercurrent, maelstrom]) {
  it(`${create.name} conserva todas las costuras interiores, incluidos los controles Bézier`, () => {
    const project = create(),
      id = project.metadata.example!.id;
    const saved = parseProject(readFileSync(`docs/examples/${id}.pattern.json`, 'utf8'));
    const pattern = parseProject(serialize(project)).patterns[0];
    const shapes = pattern.sourceGeometry;
    expect(saved.patterns[0].sourceGeometry.map((g) => g.pathData)).toEqual(
      shapes.map((g) => g.pathData),
    );
    const silhouettes = shapes.filter((g) => g.name.endsWith('Silueta'));
    expect(silhouettes).toHaveLength(2);
    const outlines = silhouettes.map((g) => editablePaths(g)[0].nodes);
    const placements = expandedTransforms(
      buildScene(pattern, { x: -160, y: -160, width: 320, height: 320 }),
    );
    if (pattern.composition) expect(placements).toHaveLength(112);
    else
      for (const shape of silhouettes) {
        const path = paperPath(shape);
        expect(Math.abs((path as paper.CompoundPath).area)).toBeCloseTo(3200, 6);
        path.remove();
      }
    // Compare all four control points in either direction, ignoring roundoff.
    const key = (p: Point) => [Math.round(p.x * 1e6), Math.round(p.y * 1e6)].join(',');
    const edges = (m: Matrix) =>
      outlines.flatMap((nodes) => {
        const ns = transformedNodes(nodes, m);
        return ns.map((a, i) => {
          const b = ns[(i + 1) % ns.length],
            points = [
              a,
              { x: a.x + a.out.x, y: a.y + a.out.y },
              { x: b.x + b.in.x, y: b.y + b.in.y },
              b,
            ].map(key);
          return [points.join('/'), points.reverse().join('/')].sort()[0];
        });
      });
    const counts = new Map<string, number>();
    for (const m of placements)
      for (const edge of edges(m)) counts.set(edge, (counts.get(edge) ?? 0) + 1);
    const interior = placements.filter((m) =>
      pattern.composition
        ? Math.hypot(m[4], m[5]) > 9 && Math.hypot(m[4], m[5]) < 35
        : Math.hypot(m[4], m[5]) < 80,
    );
    expect(interior.length).toBeGreaterThan(0);
    for (const edge of interior.flatMap(edges)) expect(counts.get(edge), edge).toBe(2);
  });
}
