export interface LocationContent {
  /** Meta description, specific to the place. */
  meta: string;
  /** Opening paragraph under the page title. */
  intro: string;
  sections: { h: string; p: string }[];
  faq: { q: string; a: string }[];
}
