import type Banner from '@/components/parts/Banner.astro';
import type Nav from '@/components/Nav.astro';
import type PageRoute from '@/components/routes/PageRoute.astro';
import type EntryRoute from '@/components/routes/EntryRoute.astro';
import type { EntriesComponent } from '@/components/collections';
import type { Contract, SectionComponent } from '@/components/sections';

export interface TemplateDefinition {
  sections?: Record<string, SectionComponent>;
  sectionContracts?: Record<string, Contract>;
  collections?: Record<string, { component: EntriesComponent; template: string; opens: 'page' | 'inline'; fullWidthEntries?: boolean }>;
  banner?: typeof Banner;
  nav?: typeof Nav;
  page?: typeof PageRoute;
  entry?: typeof EntryRoute;
  fullWidthPageEntryLayouts?: string[];
  fullWidthCollectionEntries?: boolean;
}
