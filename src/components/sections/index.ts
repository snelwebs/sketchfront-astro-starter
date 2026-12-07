/**
 * Which component draws a section. First found: BY_LAYOUT[layoutName] (a design of your own for one of the website's
 * layouts, e.g. "FeaturesStyle20"), the layout's design variant (variants.json → BY_VARIANT), BY_TYPE[subsectionType],
 * Generic.
 *
 * Every component has a contract in contracts.json (same key): what it shows. The section is left out when the
 * contract requires content it does not have (requiresAny), as Sketchfront's own website does; Section.astro then writes
 * a <template> marker with the reason (for npm run check:content). Otherwise the component is followed by Extras: the
 * content it does not show. docs/TEMPLATE_GUIDE.md.
 */
import AboutOrContacts from './AboutOrContacts.astro';
import Content from './Content.astro';
import Cta from './Cta.astro';
import Faq from './Faq.astro';
import FeaturesOrServices from './FeaturesOrServices.astro';
import FormSection from './FormSection.astro';
import Generic from './Generic.astro';
import Headers from './Headers.astro';
import HowItWorks from './HowItWorks.astro';
import LogoCloudsStats from './LogoCloudsStats.astro';
import PortfolioOrProjects from './PortfolioOrProjects.astro';
import TabsSection from './TabsSection.astro';
import Teams from './Teams.astro';
import Testimonials from './Testimonials.astro';
import CtaCard from './variants/CtaCard.astro';
import CtaSplit from './variants/CtaSplit.astro';
import AboutStory from './variants/AboutStory.astro';
import TeamsCards from './variants/TeamsCards.astro';
import StepsTimeline from './variants/StepsTimeline.astro';
import StepsSplit from './variants/StepsSplit.astro';
import FeaturesRows from './variants/FeaturesRows.astro';
import FeaturesIcons from './variants/FeaturesIcons.astro';
import TestimonialsFeatured from './variants/TestimonialsFeatured.astro';
import TestimonialsList from './variants/TestimonialsList.astro';
import HeaderSplit from './variants/HeaderSplit.astro';
import HeaderCentered from './variants/HeaderCentered.astro';
import HeaderCards from './variants/HeaderCards.astro';
import FaqColumns from './variants/FaqColumns.astro';
import FaqSplit from './variants/FaqSplit.astro';
import StatsBand from './variants/StatsBand.astro';
import ProjectRows from './variants/ProjectRows.astro';
import ContentAside from './variants/ContentAside.astro';
import ContentNote from './variants/ContentNote.astro';
import FormCentered from './variants/FormCentered.astro';
import FormPhoto from './variants/FormPhoto.astro';
import template from '@sketchfront/template';
import variantMap from './variants.json';
import contracts from './contracts.json';
import { has } from '@/lib/content';
import type { SectionProps } from './types';

/** An Astro component taking SectionProps. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SectionComponent = (props: SectionProps) => any;
export type Contract = { section: string[]; items: string[]; requiresAny: string[] };
const CONTRACTS = contracts as unknown as Record<string, Contract>;

export const BY_TYPE: Record<string, SectionComponent> = {
  headers: Headers,
  about_or_contacts: AboutOrContacts,
  cta: Cta,
  content: Content,
  faq: Faq,
  features_or_services: FeaturesOrServices,
  how_does_works: HowItWorks,
  logo_clouds_stats: LogoCloudsStats,
  portfolio_or_projects: PortfolioOrProjects,
  tabs: TabsSection,
  teams: Teams,
  testimonials_or_reviews: Testimonials,
  form: FormSection,
};

/**
 * Design variants: a few designs per type, each of Sketchfront's layouts mapped to the closest one in variants.json
 * (lower-case layout name → "<type>/<variant>", or "default" for the type's own component). Same map and designs as
 * the Hugo and Next.js starters.
 */
export const BY_VARIANT: Record<string, SectionComponent> = {
  'cta/card': CtaCard,
  'cta/split': CtaSplit,
  'about_or_contacts/story': AboutStory,
  'teams/cards': TeamsCards,
  'how_does_works/timeline': StepsTimeline,
  'how_does_works/split': StepsSplit,
  'features_or_services/rows': FeaturesRows,
  'features_or_services/icons': FeaturesIcons,
  'testimonials_or_reviews/featured': TestimonialsFeatured,
  'testimonials_or_reviews/list': TestimonialsList,
  'headers/split': HeaderSplit,
  'headers/centered': HeaderCentered,
  'headers/cards': HeaderCards,
  'faq/columns': FaqColumns,
  'faq/split': FaqSplit,
  'logo_clouds_stats/band': StatsBand,
  'portfolio_or_projects/rows': ProjectRows,
  'content/aside': ContentAside,
  'content/note': ContentNote,
  'form/centered': FormCentered,
  'form/photo': FormPhoto,
};
const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

/** Your own designs by the website's layout name, e.g. { FeaturesStyle20: MyFeatures }: used before the variants. */
export const BY_LAYOUT: Partial<Record<string, SectionComponent>> = {};

/** Which component draws a section, its contract, and whether the section is shown (also used by the page's section navigation). */
export function chooseSection(section: SectionProps['section']) {
  const type = String(section.subsectionType || 'generic');
  const layout = String(section.layoutName || 'default');
  const variant = VARIANTS[layout.toLowerCase()];
  const overrides = template.sections;
  const key = BY_LAYOUT[layout] || overrides?.[layout] ? layout
    : variant && (BY_VARIANT[variant] || overrides?.[variant]) ? variant
    : BY_TYPE[type] || overrides?.[type] ? type : 'generic';
  const local = BY_LAYOUT[layout];
  const override = local ? undefined : overrides?.[key];
  const Component = local ?? override ?? BY_VARIANT[key] ?? BY_TYPE[type] ?? Generic;
  const contract = override ? template.sectionContracts?.[key] : CONTRACTS[key];
  if (!contract) {
    const source = override ? 'the selected package’s sectionContracts' : 'src/components/sections/contracts.json';
    throw new Error(`No contract for section component "${key}". Add it to ${source}.`);
  }
  const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
  return { type, layout, key, Component, contract, show };
}
