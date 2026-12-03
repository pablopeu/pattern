import { describe, expect, it } from 'vitest';
import { geometry, newPattern, newProject, node, uid } from '../app/model';
import { reconcileProjectChange } from '../app/reconcile-project';
import { joinNodes } from '../editor/junctions';
import { IDENTITY } from '../geometry/matrix';
import { createTileFill } from '../fill/service';
import { newTiling, tileBoundary } from '../tiling/tiles';
import { pathData } from '../geometry/paths';
import { defaultVisualization } from '../visualization/model';

describe('reconciliación del documento fuera del estado React', () => {
  it('propaga uniones de patrones y perímetros sin modificar el documento anterior', () => {
    const previous = newProject();
    const joined = () => {
      const shapes = [
        geometry('path', [node(0, 0), node(10, 0)]),
        geometry('path', [node(0, 0), node(0, 10)]),
      ];
      joinNodes(
        shapes,
        { id: shapes[0].id, index: 0, instance: IDENTITY },
        { id: shapes[1].id, index: 0, instance: IDENTITY },
      );
      return shapes;
    };
    previous.patterns[0].sourceGeometry = joined();
    previous.regions = [{ id: uid(), name: 'Perímetro', geometry: joined() }];
    const original = structuredClone(previous),
      next = structuredClone(previous);
    next.patterns[0].sourceGeometry[0].nodes[0].x = 7;
    next.regions[0].geometry[0].nodes[0].y = 11;
    reconcileProjectChange(previous, next, []);
    expect(next.patterns[0].sourceGeometry[1].nodes[0].x).toBe(7);
    expect(next.regions[0].geometry[1].nodes[0].y).toBe(11);
    expect(next.patterns[0].sourceGeometry[1].nodes[1]).toEqual(
      original.patterns[0].sourceGeometry[1].nodes[1],
    );
    expect(previous).toEqual(original);
    expect(next.metadata).toEqual(previous.metadata);
  });

  it('distingue edición manual, recálculo derivado y cambio de estilo de un Fill real', () => {
    const previous = newProject(),
      pattern = previous.patterns[0];
    pattern.tiling = newTiling();
    const fill = createTileFill(
      previous,
      pattern,
      {
        kind: 'tile',
        key: 'tile',
        patternId: pattern.id,
        matrix: IDENTITY,
        z: 0,
        pathData: pathData(tileBoundary(pattern.tiling)),
      },
      previous.drawingStyle,
    );
    pattern.sourceGeometry = [fill];
    const original = structuredClone(previous);
    const manual = structuredClone(previous),
      derived = structuredClone(previous),
      styled = structuredClone(previous);
    manual.patterns[0].sourceGeometry[0].nodes[0].x += 1;
    derived.patterns[0].sourceGeometry[0].nodes[0].x += 1;
    styled.patterns[0].sourceGeometry[0].fill = '#123456';
    reconcileProjectChange(previous, manual, []);
    reconcileProjectChange(previous, derived, [], { derived: true });
    reconcileProjectChange(previous, styled, [fill.id]);
    expect(manual.patterns[0].sourceGeometry[0].fillRegion).toMatchObject({
      linked: false,
      status: 'fixed',
    });
    expect(derived.patterns[0].sourceGeometry[0].fillRegion).toEqual(fill.fillRegion);
    expect(styled.patterns[0].sourceGeometry[0].fillRegion).toEqual(fill.fillRegion);
    expect(styled.drawingStyle.fill).toBe('#123456');
    expect(previous).toEqual(original);
  });

  it('adopta sólo estilos uniformes de selección y respeta el perfil deshabilitado', () => {
    const previous = newProject();
    const a = geometry('path'),
      b = geometry('path');
    previous.patterns[0].sourceGeometry = [a, b];
    const uniform = structuredClone(previous),
      mixed = structuredClone(previous),
      disabled = structuredClone(previous);
    for (const draft of [uniform, disabled])
      for (const shape of draft.patterns[0].sourceGeometry) shape.strokeWidth = 4;
    mixed.patterns[0].sourceGeometry[0].strokeWidth = 3;
    mixed.patterns[0].sourceGeometry[1].strokeWidth = 5;
    disabled.preferences.styleDefaultsFollowSelection = false;
    for (const draft of [uniform, mixed, disabled])
      reconcileProjectChange(previous, draft, [a.id, b.id]);
    expect(uniform.drawingStyle.strokeWidth).toBe(4);
    expect(mixed.drawingStyle.strokeWidth).toBe(previous.drawingStyle.strokeWidth);
    expect(disabled.drawingStyle.strokeWidth).toBe(previous.drawingStyle.strokeWidth);
  });

  it('retira sólo visualizaciones cuya fuente desaparece', () => {
    const previous = newProject();
    previous.visualization = defaultVisualization(previous, previous.patterns[0].id);
    const kept = structuredClone(previous),
      removed = structuredClone(previous);
    removed.patterns = [newPattern()];
    reconcileProjectChange(previous, kept, []);
    reconcileProjectChange(previous, removed, []);
    expect(kept.visualization).toEqual(previous.visualization);
    expect(removed.visualization).toBeUndefined();
    expect(previous.visualization).toBeDefined();
  });
});
