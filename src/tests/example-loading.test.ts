import { describe, expect, it, vi } from 'vitest';
import { existsSync } from 'node:fs';
import snapshot from '../examples/catalog-metadata.json';
import { learningArchive } from '../examples/learning';
import lessons from '../examples/learning-metadata.json';
import { curatedCatalog } from '../examples/curated';
import { exampleCards } from '../examples/metadata';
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
    expect(exampleCards).toHaveLength(28);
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
