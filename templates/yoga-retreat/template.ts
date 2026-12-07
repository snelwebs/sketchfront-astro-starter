import type { TemplateDefinition } from '@/templates/types';
import Banner from './Banner.astro';
import Cover from './Cover.astro';
import Services from './Services.astro';
import CollectionList from './CollectionList.astro';
import sectionContracts from './section-contracts.json';

export default {
  banner: Banner,
  fullWidthPageEntryLayouts: ['pageEntriesOnTopStyle2', 'pageEntriesOnLeft'],
  sections: {
    HeaderStyle24: Cover,
    FeaturesStyle13: Services,
    FeaturesStyle15: Services,
    FeaturesStyle37: Services,
  },
  sectionContracts,
  collections: {
    blog: { component: CollectionList, template: 'retreat-list', opens: 'page', fullWidthEntries: true },
  },
} satisfies TemplateDefinition;
