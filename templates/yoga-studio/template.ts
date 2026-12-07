import type { TemplateDefinition } from '@/templates/types';
import Banner from './Banner.astro';
import Nav from './Nav.astro';
import EntryRoute from './routes/EntryRoute.astro';
import PageRoute from './routes/PageRoute.astro';
import Editorial from './collections/Editorial.astro';
import StudioHero from './sections/StudioHero.astro';
import StudioServices from './sections/StudioServices.astro';
import StudioPractice from './sections/StudioPractice.astro';
import StudioTestimonials from './sections/StudioTestimonials.astro';
import LogoCloudsStats from './sections/LogoCloudsStats.astro';
import TeamsCards from './sections/TeamsCards.astro';
import sectionContracts from './section-contracts.json';

export default {
  banner: Banner,
  fullWidthPageEntryLayouts: ['pageEntriesOnTopStyle2', 'pageEntriesOnLeft'],
  nav: Nav,
  page: PageRoute,
  entry: EntryRoute,
  sections: {
    HeaderStyle24: StudioHero,
    FeaturesStyle13: StudioServices,
    FeaturesStyle15: StudioServices,
    FeaturesStyle37: StudioServices,
    HowItWorksStyle2: StudioPractice,
    HowItWorksStyle6: StudioPractice,
    TestimonialsStyle10: StudioTestimonials,
    TestimonialsStyle11: StudioTestimonials,
    logo_clouds_stats: LogoCloudsStats,
    'teams/cards': TeamsCards,
  },
  sectionContracts,
  collections: {
    blog: { component: Editorial, template: 'editorial', opens: 'page', fullWidthEntries: true },
  },
} satisfies TemplateDefinition;
