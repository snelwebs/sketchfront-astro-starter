/**
 * A collection's entries (or a page's own entries) in the collection's design family: its templateLayoutName without
 * the "StyleN" ("blogStyle3" → "blog"). The family's contract (routes/contracts.json "collections") names its list
 * design (BY_TEMPLATE). To give a family a design of your own, add it to BY_FAMILY. Entries.astro draws them.
 */
import type { Json, Site } from '@/lib/snapshot';
import { pageHref } from '@/lib/content';
import template from '@sketchfront/template';
import contracts from '@/components/routes/contracts.json';
import Cards from './Cards.astro';
import List from './List.astro';
import Gallery from './Gallery.astro';
import Faq from './Faq.astro';
import People from './People.astro';
import Testimonials from './Testimonials.astro';

export type EntriesProps = {
  entries: Json[];
  site: Site;
  /** "entry" (a collection's) or "page-entry" (a page's own): how their addresses are found. */
  kind: 'entry' | 'page-entry';
  /** Content kind from the collection's root module, independent of its layout family. */
  collectionKind?: string;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type EntriesComponent = (props: EntriesProps) => any;

/** An entry's web address (with the trailing slash). */
export const entryAddress = (site: Site, kind: string, entry: Json) => pageHref(site.byId[`${kind}-${entry.id}`] ?? '');

/** The list designs, by the template name the family contracts use (routes/contracts.json "collections"). */
export const BY_TEMPLATE: Record<string, EntriesComponent> = {
  cards: Cards,
  list: List,
  gallery: Gallery,
  faq: Faq,
  people: People,
  testimonials: Testimonials,
};

/** Your own design for a family, e.g. { blog: MyBlog }: used instead of its contract's template. */
export const BY_FAMILY: Record<string, EntriesComponent> = {};

/** The design family of a collection's templateLayoutName: "blogStyle3" → "blog". */
export function familyOf(design: unknown): string {
  return String(design ?? '').replace(/Style\d+$/i, '').toLowerCase();
}

/** A family's contract (routes/contracts.json "collections"): its template and how entries open. */
export function familyContract(family: string): { template: string; opens: 'page' | 'inline' } {
  const override = template.collections?.[family];
  if (override && !BY_FAMILY[family]) return { template: override.template, opens: override.opens };
  const families = (contracts.collections ?? {}) as unknown as Record<string, { template: string; opens: 'page' | 'inline' }>;
  return families[family] ?? families.default;
}

export function chooseEntries(family = ''): EntriesComponent {
  return BY_FAMILY[family] ?? template.collections?.[family]?.component ?? BY_TEMPLATE[familyContract(family).template] ?? Cards;
}
