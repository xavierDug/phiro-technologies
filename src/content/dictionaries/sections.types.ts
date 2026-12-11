/**
 * Copy for the marketing sections.
 *
 * Kept separate from `types.ts` (nav / blog / footer / common chrome) purely
 * for file size — this is the bulk of the site's prose, and one 400-line
 * dictionary interface is harder to diff than two focused ones.
 *
 * Every heading here follows the site's one headline pattern: a plain `title`
 * fragment, then a single serif-italic `accent` word (with the gold
 * highlighter), then an optional `titleEnd`. Translations must keep that shape —
 * a French accent of three words breaks the rhythm the whole page is built on.
 */

export interface HeadingCopy {
  eyebrow: string;
  title: string;
  accent: string;
  /** Plain text after the accent word, before the closing punctuation. */
  titleEnd?: string;
  description?: string;
}

export interface SectionsDict {
  hero: {
    badge: string;
    titleLead: string;
    /** The accent word, set in serif italic over the gold highlighter. */
    titleAccent: string;
    lead: string;
    /** One hard fact under the buttons. `{essential}` is filled from OFFER_PRICES. */
    fact: string;
    /**
     * The headline as set large: one entry per line before the accent line,
     * then the words that lead into the accent word on the last line.
     * Every line must fit at 9vw, since lines never wrap.
     */
    display: { lines: string[]; accentLead: string };
    /** The switch that flips the big headline between French and English. */
    flip: {
      label: string;
      groupLabel: string;
      names: { fr: string; en: string };
    };
    /** The draggable project reel at the foot of the hero. */
    reel: { label: string; drag: string; view: string };
  };
  /** The one statement on the home page, highlighted word by word on scroll. `strong` gets the highlighter. */
  statement: {
    eyebrow: string;
    lead: string;
    strong: string;
    end: string;
  };
  /** The featured case study on the home page. */
  featured: HeadingCopy & { link: string };
  work: HeadingCopy & { allProjects: string };
  /** Website packages on the home page; names, blurbs and prices come from the offer content. */
  packages: HeadingCopy & { link: string };
  founder: { stepsLabel: string; link: string };
  cta: HeadingCopy & { emailUs: string };
  about: {
    values: HeadingCopy;
    journey: HeadingCopy;
    team: HeadingCopy & { name: string; role: string; imageAlt: string };
    stack: { eyebrow: string };
    imageAlt: string;
  };
  /** Page heroes for the interior routes. */
  pages: {
    about: HeadingCopy;
    projects: HeadingCopy;
    contact: HeadingCopy;
  };
  contact: {
    emailLabel: string;
    phoneLabel: string;
    basedIn: string;
    responseTime: string;
  };
  notFound: HeadingCopy & {
    home: string;
    contact: string;
    popular: string;
  };
  /** Display labels for the projects-index filter. Keys are ProjectCategory. */
  projectCategories: Record<string, string>;
  /** Count suffix under the projects filter. */
  projectCount: { one: string; other: string };
  caseStudy: {
    eyebrow: string;
    allWork: string;
    client: string;
    year: string;
    role: string;
    stack: string;
    results: string;
    screens: string;
    next: string;
    visitSite: string;
    status: string;
    statusValues: { live: string; redesigned: string; beta: string };
  };
}
