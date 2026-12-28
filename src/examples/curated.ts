import { newPrints } from './prints/collection';
import { maelstrom, tidePaper } from './maelstrom';
import { countercurrent } from './countercurrent';
import type { CatalogExample } from './archive';
import { lazyExample } from './lazy-entry';

export const curatedCatalog: CatalogExample[] = [
  Object.assign(lazyExample('gallery-maelstrom', maelstrom), { paper: tidePaper }),
  ...newPrints.slice(0, 2),
  lazyExample('gallery-countercurrent', countercurrent),
  ...newPrints.slice(2),
];
