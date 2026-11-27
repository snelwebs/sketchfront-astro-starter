import type { Json, Site } from '@/lib/snapshot';

/** What every section component receives: the section (from page/sections/<id>.json) and the website. */
export type SectionProps = { section: Json; site: Site };
