/** Validated palette overrides supplied by Astro's build configuration. */
declare const __SKETCHFRONT_THEME__: Partial<Record<
  'primary' | 'secondary' | 'accent' | 'neutralGray' | 'success' | 'warning' | 'error',
  string
>> & { baseBackground?: 'light' | 'dark' };
