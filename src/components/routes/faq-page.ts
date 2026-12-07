import type { Json } from '@/lib/snapshot';

/** This is the page's main FAQ, not a FAQ appended to another page such as Services. */
export function hasInlineFaqEntries(sections: Json[], entries: Json[]) {
  const primary = sections.find(({ subsectionType }) => subsectionType !== 'headers' && subsectionType !== 'cta');
  return entries.length > 0 && primary?.subsectionType === 'faq';
}
