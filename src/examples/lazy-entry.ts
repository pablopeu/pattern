import type { Project } from '../app/model';
import type { CatalogExample } from './archive';
/** Catalog consumers may inspect metadata, but finding/creating one study never
 * constructs its siblings. Retain only the description, not a hidden project.
 */
export function lazyExample(id: string, create: () => Project, title?: string): CatalogExample {
  let description: Project['metadata'] | undefined;
  const metadata = () => {
    if (!description) {
      const project = create();
      description = { ...project.metadata };
    }
    return description;
  };
  return {
    id,
    featured: true,
    thumbnail: `${import.meta.env.BASE_URL}examples/${id}.png`,
    create,
    get title() {
      return title ?? metadata().name;
    },
    get category() {
      return metadata().example!.category;
    },
    get description() {
      return metadata().example!.description;
    },
    get construction() {
      return metadata().example!.construction;
    },
    get validity() {
      return metadata().example!.validity;
    },
    get artwork() {
      return metadata().example!.artwork;
    },
    get author() {
      return metadata().example!.author;
    },
    get references() {
      return metadata().example!.references;
    },
  };
}
