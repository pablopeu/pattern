import { geometry, type Node } from '../../app/model';
import { editablePaths } from '../../geometry/paper';
import { transformedNodes } from '../../geometry/paths';
import type { Matrix } from '../../geometry/matrix';

export type Wing = 'swift' | 'moth';
export const period = 68,
  pitch = 54;
// Each entry runs from the shoulder to the half-turn centre at (34,−27).
// The inverse turn gives the entire trailing edge on the neighbouring animal.
const wings = {
  swift:
    'M0 -27C3 -41 20 -40 31 -49C29 -44 25 -41 18 -38C22 -38 27 -40 31 -43C30 -39 25 -36 21 -35C26 -35 30 -37 33 -39C32 -35 28 -33 25 -32C30 -32 32 -33 35 -35C34 -32 31 -30 29 -30C31 -30 33 -29 34 -27',
  moth: 'M0 -27C-1 -39 -8 -50 5 -45C18 -40 21 -25 23 -17C24 -26 30 -30 34 -27',
};
const faces = {
  swift: 'M0 -27C-2 -17 1 -1 -12 -4C-17 -9 -23 -7 -25 -3C-28 -2 -32 -1 -35 0',
  moth: 'M0 -27C13 -12 10 -4 4 -4C-4 -4 -12 -13 -21 -14C-25 -15 -24 -11 -20 -12C-10 -10 -9 -5 -4 -3C-8 -4 -10 -2 -10 0',
  hybrid: 'M0 -27C7 -15 8 -5 -5 -4C-13 -8 -15 -5 -17 -3C-20 -2 -23 -1 -27 0',
};
const reverse = (nodes: Node[]) =>
  nodes
    .slice()
    .reverse()
    .map((p) => ({ ...p, in: p.out, out: p.in }));
const mirror: Matrix = [1, 0, 0, -1, 0, 0];
const read = (d: string) => editablePaths({ ...geometry('compound'), pathData: d })[0].nodes;
function span(wing: Wing) {
  const first = read(wings[wing]);
  return [first, reverse(transformedNodes(first, [-1, 0, 0, -1, period, -pitch]))];
}
export function contour(top: Wing, bottom: Wing) {
  const half = (type: Wing) =>
    read(
      top === bottom
        ? faces[type]
        : type === 'swift'
          ? 'M0 -27C-2 -17 1 -1 -10 -4C-14 -7 -16 -5 -18 -3C-20 -2 -23 -1 -27 0'
          : faces.hybrid,
    );
  const head = half(top);
  const chin = reverse(transformedNodes(half(bottom), mirror));
  // The beak (or pair of antennae) is precisely the fork in the next tail.
  const edges = [
    ...span(top),
    ...[head, chin].map((e) => transformedNodes(e, [1, 0, 0, 1, period, 0])),
    ...span(bottom)
      .reverse()
      .map((e) => reverse(transformedNodes(e, mirror))),
    reverse(chin),
    reverse(head),
  ];
  return edges.flatMap((e, i) =>
    e
      .slice(0, -1)
      .map((p, j) =>
        j ? p : { ...p, in: edges[(i + edges.length - 1) % edges.length].at(-1)!.in },
      ),
  );
}
