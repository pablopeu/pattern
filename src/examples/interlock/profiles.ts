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
  moth: 'M0 -27C-10 -38 -14 -51 5 -45C18 -40 21 -26 23 -14C25 -25 27 -30 34 -27',
};
const faces = {
  swift: 'M0 -27C-2.8 -10 -9 -3 -14 -6C-19 -9 -24 -7 -26 -3C-29 -2 -32 -1 -35 0',
  moth: 'M0 -27C12 -16 14 -6 4 -5C-4 -5 -11 -13 -21 -12C-25 -12 -24 -9 -21 -10C-12 -11 -9 -6 -5 -4C-8 -5 -11 -3 -11 0',
};
const reverse = (nodes: Node[]) =>
  nodes
    .slice()
    .reverse()
    .map((p) => ({ ...p, in: p.out, out: p.in }));
const mirror: Matrix = [1, 0, 0, -1, 0, 0];
const read = (d: string) => editablePaths({ ...geometry('compound'), pathData: d })[0].nodes;
// In the duet the swallow's trailing feathers define the butterfly's leading edge.
// A half-turn of the entire seam gives its neighbour the complementary outline.
const duet =
  'M0 -27C4 -38 15 -34 31 -46C30 -43 25 -39 20 -37C25 -37 29 -39 32 -41C31 -37 27 -35 24 -33C29 -33 32 -35 35 -37C35 -33 31 -30 28 -29C36 -29 40 -33 44 -36C40 -28 40 -13 54 -10C60 -8 63 -13 68 -27';
const turn: Matrix = [-1, 0, 0, -1, period, -pitch];
function span(type: Wing, paired: boolean) {
  if (paired) {
    const edge = read(duet);
    return [type === 'swift' ? edge : reverse(transformedNodes(edge, turn))];
  }
  const first = read(wings[type]);
  return [first, reverse(transformedNodes(first, turn))];
}
export function contour(type: Wing, paired = false) {
  const head = read(faces[type]);
  const shoulder = span(type, paired);
  const chin = reverse(transformedNodes(head, mirror));
  // The beak (or pair of antennae) is precisely the fork in the next tail.
  const edges = [
    ...shoulder,
    ...[head, chin].map((e) => transformedNodes(e, [1, 0, 0, 1, period, 0])),
    ...shoulder
      .slice()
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
