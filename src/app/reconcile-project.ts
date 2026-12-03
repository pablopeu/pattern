import type { Project } from './model';
import { enforceJunctions } from '../editor/junctions';
import { styleFields } from './styles';

/** Reconcile an edited draft against its previous canonical document. This
 * function owns domain invariants, never history, clocks, React or storage.
 * The caller owns/clones the draft; previous and selection are read-only inputs.
 */
export function reconcileProjectChange(
  previous: Readonly<Project>,
  next: Project,
  selected: readonly string[],
  options: { derived?: boolean } = {},
): void {
  for (const pat of next.patterns)
    enforceJunctions(
      pat.sourceGeometry,
      previous.patterns.find((p) => p.id === pat.id)?.sourceGeometry ?? [],
    );
  for (const region of next.regions)
    enforceJunctions(
      region.geometry,
      previous.regions.find((r) => r.id === region.id)?.geometry ?? [],
    );
  for (const pat of next.patterns)
    for (const g of pat.sourceGeometry) {
      const old = previous.patterns
        .find((p) => p.id === pat.id)
        ?.sourceGeometry.find((x) => x.id === g.id);
      if (
        !options.derived &&
        g.fillRegion?.linked &&
        old &&
        JSON.stringify([old.nodes, old.pathData, old.parameters, old.transform]) !==
          JSON.stringify([g.nodes, g.pathData, g.parameters, g.transform])
      ) {
        g.fillRegion.linked = false;
        g.fillRegion.status = 'fixed';
        g.fillRegion.reason = 'Contorno editado manualmente; vínculo desactivado.';
      }
    }

  if (next.preferences.styleDefaultsFollowSelection) {
    const before = [
        ...previous.patterns.flatMap((p) => p.sourceGeometry),
        ...previous.regions.flatMap((r) => r.geometry),
      ],
      after = [
        ...next.patterns.flatMap((p) => p.sourceGeometry),
        ...next.regions.flatMap((r) => r.geometry),
      ];
    for (const key of styleFields) {
      const changed = after.filter(
        (g) =>
          selected.includes(g.id) &&
          before.some(
            (old) => old.id === g.id && JSON.stringify(old[key]) !== JSON.stringify(g[key]),
          ),
      );
      if (
        changed.length &&
        changed.every((g) => JSON.stringify(g[key]) === JSON.stringify(changed[0][key]))
      )
        Object.assign(next.drawingStyle, { [key]: structuredClone(changed[0][key]) });
    }
  }
  if (
    next.visualization &&
    !next.patterns.some((pat) => pat.id === next.visualization!.source.patternId)
  )
    delete next.visualization;
}
