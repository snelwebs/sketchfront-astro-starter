/** The footer designs (variants.json: footerstyleN → footers/<variant>); FooterColumns is the default. */
import variantMap from '../sections/variants.json';
import FooterColumns from './FooterColumns.astro';
import FooterCentered from './FooterCentered.astro';
import FooterBar from './FooterBar.astro';
import FooterContact from './FooterContact.astro';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Design = (props: any) => any;

/** Your own footers by the website's footer layout name, e.g. { FooterStyle4: MyFooter }. */
export const BY_FOOTER_LAYOUT: Record<string, Design> = {};

const BY_FOOTER_VARIANT: Record<string, Design> = {
  'footers/centered': FooterCentered,
  'footers/bar': FooterBar,
  'footers/contact': FooterContact,
};

const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

export function chooseFooter(layout: string): Design {
  return BY_FOOTER_LAYOUT[layout] ?? BY_FOOTER_VARIANT[VARIANTS[layout.toLowerCase()]] ?? FooterColumns;
}
