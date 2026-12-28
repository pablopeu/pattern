import type { Project } from '../app/model';

/** Only the selected study is constructed; legacy factories stay out of the
 * normal gallery path while their synchronous compatibility API remains intact.
 */
export async function loadExample(id: string, signal?: AbortSignal): Promise<Project> {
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
