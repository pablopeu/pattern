import escher from './escher-metadata.json';
import entries from './catalog-metadata.json';
import type { ExampleProvenance } from './model';

export interface ExampleCard extends ExampleProvenance {
  title: string;
  featured: boolean;
  thumbnail: string;
  paper?: string;
}
/** Generated presentation snapshot; the builders remain the source of truth.
 * Regenerate with npm run examples:metadata after changing catalog descriptions.
 * Tests compare every field against the actual catalog and check its thumbnails.
 */
export const cardsFor = (
  data: readonly (Omit<ExampleCard, 'validity' | 'artwork' | 'thumbnail'> & {
    validity: string;
    artwork: string;
  })[],
): readonly ExampleCard[] =>
  data.map((entry) => ({
    ...entry,
    validity: entry.validity as ExampleProvenance['validity'],
    artwork: entry.artwork as ExampleProvenance['artwork'],
    thumbnail: `${import.meta.env.BASE_URL}examples/${entry.id}.png`,
  }));

export const escherCards = cardsFor(escher);
export const exampleCards: readonly ExampleCard[] = [...cardsFor(entries), ...escherCards];
