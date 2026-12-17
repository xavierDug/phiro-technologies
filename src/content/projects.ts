/**
 * Single source of truth for everything project-related.
 *
 * Previously this array was duplicated in `components/projects.tsx` and
 * `app/(site)/projects/page.tsx`, and the two copies had already drifted — the
 * same project linked to `/projects/phiro` in one and `/projects/members` in the
 * other, and neither route existed. The home grid, the projects index and the
 * `/projects/[slug]` case studies now all read from here.
 *
 * Content rule: no number or quote goes in here unless it can be sourced
 * (client analytics, a measured score, a quote the client approved). Metrics
 * and testimonials are optional for exactly that reason; leave them out rather
 * than estimate.
 */

import type { Locale } from "@/lib/seo";
import { projectsFr } from "@/content/projects.fr";

export type ProjectCategory = "SaaS" | "Web App" | "Website" | "E-commerce";

export interface ProjectMetric {
  label: string;
  value: number;
  /** Rendered after the counted value, e.g. "%", "h", "x". */
  suffix?: string;
  prefix?: string;
}

export interface ProjectSection {
  heading: string;
  body: string[];
}

export interface GalleryItem {
  src: string;
  alt: string;
  /** Chrome the screenshot is presented in on the case-study page. */
  frame?: "safari" | "iphone" | "none";
}

export interface Project {
  slug: string;
  title: string;
  /**
   * Shorter `<title>` for search results, when `title` runs long. The brand
   * suffix adds 21 characters, so keep this under ~39. Falls back to `title`.
   */
  seoTitle?: string;
  /** Short label used in cards and the projects index. */
  name: string;
  client: string;
  year: string;
  category: ProjectCategory;
  role: string;
  /** One line. Used on cards and as the meta description. */
  summary: string;
  /** Two or three sentences, opening the case study. */
  intro: string;
  cover: string;
  /**
   * How the cover is presented. `screenshot` (default) sits in browser chrome;
   * `mark` is a logo or square artwork, shown centred on a tinted panel.
   */
  coverStyle?: "screenshot" | "mark";
  stack: string[];
  challenge: ProjectSection;
  approach: ProjectSection;
  outcome: ProjectSection;
  /** Sourced numbers only. Omit when there is nothing verifiable to show. */
  metrics?: ProjectMetric[];
  gallery: GalleryItem[];
  /** A quote the client approved, collected after delivery. */
  testimonial?: { quote: string; author: string; role: string };
  /**
   * `live`: still ours and online, so it gets a "Visit" link.
   * `redesigned`: someone else rebuilt it, so we show launch-era captures and
   * never link to the current site. `beta`: our own product, not public yet.
   */
  status: "live" | "redesigned" | "beta";
  /** Shown under the cover. Required in practice for `redesigned` projects. */
  coverCaption?: string;
  /** Only rendered when `status` is `live`. */
  liveUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "members",
    title: "Members — Club Management SaaS",
    name: "Members",
    client: "Phiro Technologies",
    year: "2025",
    category: "SaaS",
    role: "Product design, full-stack engineering, infrastructure. Built in-house with one outside engineer",
    summary:
      "Phiro's own SaaS for martial arts and sports clubs: members, payments, schedule, check-ins and a front-desk shop in one system.",
    intro:
      "Combat and sports clubs run on a patchwork of spreadsheets, card terminals and paper sign-in sheets. Members puts the whole business side in one place: memberships, Stripe payments, the class schedule, check-ins and the gear sold at the counter. The first version is complete and running in a closed beta with partner clubs.",
    cover: "/work/members-hero.webp",
    stack: [
      "Next.js",
      "TypeScript",
      ".NET 8",
      "Dapper",
      "SQL Server",
      "Stripe",
      "Firebase Auth",
      "Azure",
    ],
    challenge: {
      heading: "The challenge",
      body: [
        "The clubs we worked with were running three or four disconnected tools. Membership status lived in one place, payment status in another, and attendance in a binder at the front desk. Reconciling them was a manual job someone did on a Sunday.",
        "The harder constraint was multi-tenancy. One deployment has to serve many clubs with strict data isolation, per-club billing and per-club branding, without the per-customer maintenance that quietly kills small SaaS products.",
      ],
    },
    approach: {
      heading: "What we built",
      body: [
        "A clean-architecture .NET API with a repository layer over Dapper. There is deliberately no ORM, so every query against the tenant-scoped schema stays explicit and reviewable. The tenant is resolved once, at the edge of the request, and every downstream query inherits it.",
        "Stripe handles subscriptions, with webhooks driving membership state so payment status and access can never disagree. Failed payments retry automatically and the member gets a reminder. Around that sit the schedule with instructors and rooms, belts and grades, a point-of-sale with GST and QST, QR and barcode check-in, and a member portal, in French and English.",
      ],
    },
    outcome: {
      heading: "Where it stands",
      body: [
        "The MVP is complete and in a closed beta with the owners of partner clubs. Check-in is a scan instead of a binder, and the owner's dashboard shows the month's revenue and today's classes on one screen.",
      ],
    },
    gallery: [
      { src: "/work/members-hero.webp", alt: "Members owner dashboard", frame: "safari" },
      { src: "/work/members-fiche.webp", alt: "Members member profile with attendance and subscription", frame: "safari" },
      { src: "/work/members-portal-checkin.webp", alt: "Members portal showing a member's check-in card", frame: "iphone" },
      { src: "/work/members-paiements.webp", alt: "Members payment methods and history", frame: "safari" },
    ],
    status: "beta",
    featured: true,
  },
  {
    slug: "garageops",
    title: "GarageOps — Garage Management SaaS",
    name: "GarageOps",
    client: "G-Solpro",
    year: "2025",
    category: "SaaS",
    role: "Full-stack engineering, web app and mobile app",
    summary:
      "A complete platform for auto repair shops: digital inspections, appointments, vehicle files and a mobile app for technicians.",
    intro:
      "GarageOps runs the service side of an auto repair shop. Technicians inspect vehicles, tires included, from a phone, the customer receives the report by text, and the shop keeps every vehicle's history, maintenance plan and appointments in one system. It is built for G-Solpro, the company behind OCH Planner.",
    cover: "/work/garageops-dashboard.webp",
    stack: ["Next.js", ".NET", "Flutter", "Azure"],
    challenge: {
      heading: "The challenge",
      body: [
        "A shop sells work by explaining it. When the customer can't see the worn brake pad or the cracked tire, the recommendation sounds like an upsell and gets declined.",
        "The people using the system are technicians in the bay and advisors at the counter, often at the same time, so the shop floor and the office have to see the same vehicle in real time.",
      ],
    },
    approach: {
      heading: "What we built",
      body: [
        "A web app for the office: a live dashboard, complete vehicle files, customizable inspection forms in French and English, maintenance plans by make and model, appointment requests and staff roles.",
        "A mobile app for technicians to run inspections and punch their time, and a customer app with phone-number sign-in. Reports go out by text or email and open on a public page the customer can read without an account.",
      ],
    },
    outcome: {
      heading: "The outcome",
      body: [
        "Shops run their inspections, appointments and customer follow-up from one platform, on the desk and in the bay.",
      ],
    },
    gallery: [
      { src: "/work/garageops-report.webp", alt: "GarageOps inspection report with health score", frame: "safari" },
      { src: "/work/garageops-visit.webp", alt: "GarageOps visit page with inspection and maintenance plan", frame: "safari" },
      { src: "/work/garageops-mobile.webp", alt: "GarageOps technician app scanning a VIN label", frame: "iphone" },
    ],
    status: "live",
    featured: true,
  },
  {
    slug: "och-planner",
    title: "OCH Planner — Online Store for Garage Label Printers",
    seoTitle: "OCH Planner — Label Printer Store",
    name: "OCH Planner",
    client: "G Solpro",
    year: "2024",
    category: "E-commerce",
    role: "Design, WordPress and WooCommerce build",
    summary:
      "The online store where garages order OCH Planner's maintenance-reminder label printers, labels and software.",
    intro:
      "OCH Planner sells the windshield reminder stickers mechanics leave after an oil change, along with the thermal printers and software that print them. We built the store garages order from: printers, label refills, ink and software licences, in French and English.",
    cover: "/work/och-planner-store.webp",
    stack: ["WordPress", "WooCommerce", "PHP"],
    challenge: {
      heading: "The challenge",
      body: [
        "The catalogue looks simple but isn't. A garage has to pick between a stand-alone printer, a networked multi-user system or the software alone with its own printer, and each choice changes what labels and support it needs.",
        "The team selling it also wanted to run the store themselves: add products, change prices and publish posts without calling a developer.",
      ],
    },
    approach: {
      heading: "What we built",
      body: [
        "A WooCommerce store organised around those three setups, with product pages that state plainly what is included, which printers the software supports, and what support costs after the first year.",
        "Everything sits in standard WordPress, so the client owns the content.",
      ],
    },
    outcome: {
      heading: "The outcome",
      body: [
        "The store is live and the client has kept extending it on their own since launch, which is exactly what building it on WooCommerce was for.",
      ],
    },
    gallery: [],
    status: "live",
    liveUrl: "https://ochplanner.com/",
    featured: true,
  },
  {
    slug: "soudure-flf",
    title: "Soudure FLF — Industrial Welding",
    name: "Soudure FLF",
    client: "Soudure FLF",
    year: "2024",
    category: "Website",
    role: "Design, WebGL development, WordPress build",
    summary:
      "A manufacturer's site where products are explored as interactive 3D models instead of flat photographs.",
    intro:
      "Industrial fabrication is a tactile business sold through flat catalogue photos. We rebuilt Soudure FLF's site around interactive Three.js models, so a prospect can turn a part over and understand it before ever picking up the phone.",
    cover: "/work/soudure-launch.webp",
    coverCaption: "As launched. The company has since moved to a new site built by another team.",
    stack: ["WordPress", "Three.js", "JavaScript", "PHP", "SCSS"],
    challenge: {
      heading: "The challenge",
      body: [
        "Photographs flatten welded assemblies into something unreadable. The sales team was fielding the same geometry questions on every call.",
        "The site also had to stay editable by a non-technical team and load acceptably on slow connections, two goals that pull directly against shipping 3D assets.",
      ],
    },
    approach: {
      heading: "What we built",
      body: [
        "Compressed, Draco-encoded models that stream in behind a static poster image, so the page is readable immediately and becomes interactive a moment later. On slow connections or reduced-motion settings, the poster simply stays.",
        "Everything around the viewer stayed in WordPress, so the team edited copy and products exactly as they did before.",
      ],
    },
    outcome: {
      heading: "The outcome",
      body: [
        "Prospects could turn a part over and read its geometry before they called, instead of asking the sales team to describe it. The company has since moved to a new site built by another team.",
      ],
    },
    gallery: [],
    status: "redesigned",
    featured: true,
  },
  {
    slug: "coach-fitness",
    title: "Team OT13 — Personal Training",
    name: "Team OT13",
    client: "Team OT13",
    year: "2023",
    category: "Website",
    role: "Design, WordPress build, SEO",
    summary:
      "A conversion-focused site for a personal trainer, built around one goal: booked consultations.",
    intro:
      "A personal trainer's site has one job. We cut everything that wasn't moving a visitor toward booking a consultation, then made the remaining path fast and obvious on a phone.",
    cover: "/work/ot13-site.webp",
    stack: ["WordPress", "PHP", "Tailwind CSS", "Google Analytics"],
    challenge: {
      heading: "The challenge",
      body: [
        "The previous site was a brochure: plenty of pages, no path. Visitors landed, read, and left without a next step.",
        "Almost all traffic was mobile and local, so mobile performance and local search visibility mattered far more than desktop polish.",
      ],
    },
    approach: {
      heading: "What we built",
      body: [
        "A short site, from services and plans to the coach's story, where every page ends on the same action and the booking button stays within reach instead of buried at the bottom.",
        "Local SEO groundwork: structured data, location pages, compressed imagery, and a build that scores well on mobile without a caching plugin propping it up.",
      ],
    },
    outcome: {
      heading: "The outcome",
      body: [
        "Every page leads to one action, booking a consultation, and that action stays within reach on a phone from the first screen to the last.",
      ],
    },
    gallery: [
      { src: "/work/ot13-mobile.webp", alt: "Team OT13 home page on a phone", frame: "iphone" },
    ],
    status: "live",
    liveUrl: "https://teamot13.com/",
  },
  {
    slug: "cn-mustang",
    title: "Club de Natation Mustang",
    name: "CN Mustang",
    client: "Club de Natation Mustang",
    year: "2023",
    category: "Website",
    role: "Lead developer, ongoing maintenance",
    summary:
      "A swim club's public site and information hub, maintained season over season.",
    intro:
      "A competitive swim club publishes constantly, from schedules and meet results to registration windows, for parents who need the answer in ten seconds on a phone at the pool deck. We rebuilt the site around that.",
    cover: "/CNMustang.png",
    coverCaption: "As launched. The club has since moved to a new site built by another team.",
    stack: ["WordPress", "PHP", "JavaScript", "SCSS"],
    challenge: {
      heading: "The challenge",
      body: [
        "Season information was scattered across PDFs, Facebook posts and email. Parents asked volunteers the same questions every week because there was no single reliable place to look.",
        "The people maintaining it are volunteers, not web editors, so anything requiring technical confidence would decay within a season.",
      ],
    },
    approach: {
      heading: "What we built",
      body: [
        "A structured content model for groups, competitions, events, results, stats and news, so updating the season means filling in fields rather than editing layout.",
        "A mobile-first structure built around the questions parents actually ask, plus ongoing technical maintenance so the club never had to think about updates or security.",
      ],
    },
    outcome: {
      heading: "The outcome",
      body: [
        "Parents found schedules, results and registration dates in one place, and volunteers updated each season by filling in fields rather than editing layouts.",
      ],
    },
    gallery: [],
    status: "redesigned",
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/** What a project card renders — all that needs to reach a client component. */
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "name" | "year" | "category" | "summary" | "cover" | "coverStyle"
>;

export function toProjectSummary(project: Project): ProjectSummary {
  const { slug, title, name, year, category, summary, cover, coverStyle } = project;
  return { slug, title, name, year, category, summary, cover, coverStyle };
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Wraps around, so the last case study still offers somewhere to go next. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

/* ---------------------------------------------------------------------------
   Locale-aware accessors.

   The English arrays above stay the default export surface so nothing that
   already imports `projects` breaks. Anything rendering inside a locale should
   use these instead.
--------------------------------------------------------------------------- */

export function getProjects(locale: Locale): Project[] {
  return locale === "fr" ? projectsFr : projects;
}

/**
 * Order in which categories lead on the home page and the work index. Phiro
 * sells websites first, so website work opens the grid and the deeper
 * software follows as proof.
 */
const CATEGORY_PRIORITY: ProjectCategory[] = ["Website", "E-commerce", "Web App", "SaaS"];

/** Stable sort: website work first, then by original order within a category. */
export function byCategoryPriority(a: Project, b: Project): number {
  return CATEGORY_PRIORITY.indexOf(a.category) - CATEGORY_PRIORITY.indexOf(b.category);
}

export function getFeaturedProjects(locale: Locale): Project[] {
  return getProjects(locale)
    .filter((p) => p.featured)
    .sort(byCategoryPriority);
}

export function getProjectFor(slug: string, locale: Locale): Project | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
}

/** Wraps around, so the last case study still offers somewhere to go next. */
export function getNextProjectFor(slug: string, locale: Locale): Project {
  const list = getProjects(locale);
  const index = list.findIndex((p) => p.slug === slug);
  return list[(index + 1) % list.length];
}

/**
 * Filter keys for the projects index. The values are the `ProjectCategory`
 * union, NOT display labels — filtering must not depend on the active language.
 * The dictionary maps each key to a label at render time.
 */
export const CATEGORY_KEYS = [
  "All",
  ...CATEGORY_PRIORITY.filter((category) => projects.some((p) => p.category === category)),
] as const;
export type CategoryKey = (typeof CATEGORY_KEYS)[number];
