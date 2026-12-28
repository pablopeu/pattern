import { uid, type Project } from '../app/model';

// Keep each large tracing in its own lazy chunk. The portable study is the source.
const studies = import.meta.glob<string>('../../docs/examples/escher-*.pattern.json', {
  query: '?raw',
  import: 'default',
});

/** Only the selected study is constructed; legacy factories stay out of the
 * normal gallery path while their synchronous compatibility API remains intact.
 */
export async function loadExample(id: string, signal?: AbortSignal): Promise<Project> {
  const study = studies[`../../docs/examples/${id}.pattern.json`];
  if (study) {
    signal?.throwIfAborted();
    const [{ parseProject }, json] = await Promise.all([import('../persistence/schema'), study()]);
    signal?.throwIfAborted();
    const project = parseProject(json);
    const now = new Date().toISOString();
    Object.assign(project.metadata, { id: uid(), createdAt: now, updatedAt: now });
    for (const pattern of project.patterns) {
      pattern.id = uid();
      for (const shape of pattern.sourceGeometry) shape.id = uid();
    }
    return project;
  }
  const { curatedCatalog } = await import('./curated');
  signal?.throwIfAborted();
  const entry = curatedCatalog.find((example) => example.id === id);
  if (entry) return entry.create();
  const { learningArchive } = await import('./learning');
  signal?.throwIfAborted();
  const lesson = learningArchive.find((example) => example.id === id);
  if (lesson) return lesson.create();
  const { compositionExample } = await import('./archive');
  signal?.throwIfAborted();
  return compositionExample(id);
}
