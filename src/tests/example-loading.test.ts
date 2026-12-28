import { latticeVectors } from '../symmetry/groups';
import { paperPath } from '../geometry/paper';
import { parseProject, serialize } from '../persistence/schema';
import { describe, expect, it, vi } from 'vitest';
import { existsSync } from 'node:fs';
import snapshot from '../examples/catalog-metadata.json';
import { learningArchive } from '../examples/learning';
import lessons from '../examples/learning-metadata.json';
import { curatedCatalog } from '../examples/curated';
import { exampleCards, escherCards } from '../examples/metadata';
import { lazyExample } from '../examples/lazy-entry';
import { newProject } from '../app/model';
import { loadExample } from '../examples/load';

describe('catálogo bajo demanda', () => {
  it('los descriptores ligeros coinciden con el catálogo real y tienen miniatura local', () => {
    const actual = curatedCatalog.map(
      ({ create: _create, thumbnail: _thumbnail, ...metadata }) => metadata,
    );
    expect(actual).toEqual(snapshot);
    expect(
      learningArchive.map(({ create: _create, thumbnail: _thumbnail, ...metadata }) => metadata),
    ).toEqual(lessons);
    expect(lessons).toHaveLength(23);
    for (const { id } of lessons) {
      expect(existsSync(`public/examples/${id}.png`)).toBe(true);
      expect(exampleCards.some((card) => card.id === id)).toBe(false);
    }
    expect(exampleCards).toHaveLength(42);
    for (const card of exampleCards) {
      expect(existsSync(`public/examples/${card.id}.png`)).toBe(true);
      expect(card.thumbnail).toContain(`examples/${card.id}.png`);
      expect('create' in card).toBe(false);
    }
  });

  it('consultar un ID no construye el estudio; sólo los metadatos solicitados se derivan una vez', () => {
    const create = vi.fn(() => {
      const project = newProject();
      project.metadata.example = { ...snapshot[0], validity: 'EXACT', artwork: 'original' };
      return project;
    });
    const entry = lazyExample('example', create);
    expect(entry.id).toBe('example');
    expect(create).not.toHaveBeenCalled();
    expect(entry.category).toBe(snapshot[0].category);
    expect(entry.author).toBe(snapshot[0].author);
    expect(create).toHaveBeenCalledTimes(1);
    entry.create();
    expect(create).toHaveBeenCalledTimes(2);
  });

  it('cada selección construye sólo el estudio solicitado y produce identidades independientes', async () => {
    const all = [...curatedCatalog, ...learningArchive];
    const spies = all.map((entry) => vi.spyOn(entry, 'create'));
    try {
      const id = 'gallery-cutting';
      const a = await loadExample(id),
        b = await loadExample(id);
      expect(a.metadata.example?.id).toBe(id);
      expect(b.metadata.id).not.toBe(a.metadata.id);
      expect(b.patterns[0].sourceGeometry[0].id).not.toBe(a.patterns[0].sourceGeometry[0].id);
      for (const [index, entry] of all.entries())
        expect(spies[index]).toHaveBeenCalledTimes(entry.id === id ? 2 : 0);
    } finally {
      for (const spy of spies) spy.mockRestore();
    }
  });

  it('los identificadores históricos conservan su constructor de compatibilidad', async () => {
    const project = await loadExample('legacy-0');
    expect(project.patterns[0].sourceGeometry.length).toBeGreaterThan(0);
    expect(project.metadata.name).toBe('Jardín geométrico');
  });

  it('una selección cancelada no construye su proyecto al finalizar la importación', async () => {
    const entry = learningArchive.find((example) => example.id === 'gallery-cutting')!;
    const create = vi.spyOn(entry, 'create');
    try {
      const controller = new AbortController();
      const result = loadExample(entry.id, controller.signal);
      controller.abort();
      await expect(result).rejects.toThrow();
      expect(create).not.toHaveBeenCalled();
    } finally {
      create.mockRestore();
    }
  });
});

it('separa las diez referencias de Escher en catorce estudios nativos independientes', async () => {
  expect(escherCards).toHaveLength(14);
  expect(new Set(exampleCards.map((card) => card.id)).size).toBe(42);
  const pages = Array(10).fill(0);
  for (const { id, title, thumbnail, featured, paper, ...credit } of escherCards) {
    const project = await loadExample(id);
    expect(project.metadata.example).toEqual({ id, ...credit });
    expect(project.metadata.name).toBe(title);
    expect(thumbnail).toContain(id);
    expect(featured).toBe(true);
    const page = Number(credit.description.split(' · ')[1]);
    expect(paper).toBe(page === 2 || page === 3 ? project.preferences.background : undefined);
    pages[page - 1]++;
    const pat = project.patterns[0];
    expect(pat.symmetry.group).toBe(page === 2 || page === 3 ? 'none' : 'p1');
    expect(pat.sourceGeometry.length).toBeGreaterThan(1);
    for (const g of pat.sourceGeometry) {
      expect(g.kind).toBe('compound');
      expect(g.pathData?.startsWith('M')).toBe(true);
    }
    expect(parseProject(serialize(project))).toEqual(project);
    const copy = await loadExample(id);
    expect(copy.metadata.id).not.toBe(project.metadata.id);
    expect(copy.patterns[0].sourceGeometry[0].id).not.toBe(pat.sourceGeometry[0].id);
    if (
      ![
        'escher-cranes',
        'escher-crossing',
        'escher-skimming',
        'escher-rays',
        'escher-lagoon',
        'escher-shoal',
      ].includes(id)
    )
      continue;
    let area = 0;
    for (const g of pat.sourceGeometry) {
      if (g.fill === 'none') break;
      const path = paperPath(g) as paper.CompoundPath;
      for (const part of path.children as paper.Path[]) {
        expect(part.getCrossings(part)).toHaveLength(0);
        area += Math.abs(part.area);
      }
      path.remove();
    }
    const { width, height, angle } = pat.symmetry;
    expect(area / (width * height * Math.sin((angle * Math.PI) / 180))).toBeCloseTo(1, 5);
  }
  expect(pages).toEqual([1, 1, 1, 1, 1, 1, 1, 2, 2, 3]);
});

it('la bandada y los dos estudios de aves y peces comparten cada curva entre dos animales', async () => {
  for (const id of ['escher-cranes', 'escher-skimming', 'escher-crossing']) {
    const pat = (await loadExample(id)).patterns[0];
    const [a, b] = latticeVectors(pat.symmetry);
    const shapes = pat.sourceGeometry.slice(0, 2).map((g) => paperPath(g) as paper.CompoundPath);
    const pieces = id === 'escher-cranes' ? 12 : 1;
    const edges: number[][] = [];
    for (const shape of shapes) {
      expect(shape.children).toHaveLength(pieces);
      for (const p of shape.children as paper.Path[]) {
        expect(p.closed).toBe(true);
        for (const curve of p.curves) edges.push(curve.values);
      }
      shape.remove();
    }
    for (const edge of edges) {
      const matches = edges.filter((other) => {
        const dx = edge[0] - other[6],
          dy = edge[1] - other[7];
        const j = Math.round(dy / b.y),
          i = Math.round((dx - j * b.x) / a.x);
        return edge.every(
          (v, k) =>
            Math.abs(
              v -
                other[6 - 2 * Math.floor(k / 2) + (k % 2)] -
                (k % 2 ? j * b.y : i * a.x + j * b.x),
            ) < 1e-6,
        );
      });
      expect(matches).toHaveLength(1);
    }
  }
});
