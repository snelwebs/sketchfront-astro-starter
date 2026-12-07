import type { TemplateDefinition } from '@/templates/types';
import Banner from './Banner.astro';
import Hero from './Hero.astro';
import Offers from './Offers.astro';
import Collection from './Collection.astro';
import sectionContracts from './section-contracts.json';

const collection = { component: Collection, template: 'gym-training-floor', opens: 'page' } as const;

export default {
  banner: Banner,
  fullWidthCollectionEntries: true,
  fullWidthPageEntryLayouts: ['pageEntriesOnTopStyle1', 'showPageEntriesOnRight', 'showPageEntriesOnCards'],
  sections: {
    HeaderStyle9: Hero,
    FeaturesStyle12: Offers,
    FeaturesStyle16: Offers,
    FeaturesStyle22: Offers,
  },
  sectionContracts,
  collections: {
    services: collection,
    blog: collection,
    events: collection,
    gallery: collection,
  },
} satisfies TemplateDefinition;
