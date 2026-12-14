import type { OchOfferContent } from "@/content/och-offer";

/** English copy for `/och-planner`. Prices come from `OCH_PRICES` via tokens. */
export const ochOfferEn: OchOfferContent = {
  meta: {
    title: "Websites for OCH Planner garages",
    description:
      "A professional website for your garage, built for you. Fixed OCH Planner partner prices from {essential}, {hosting}/month hosting, live in about a week.",
  },
  lockupLabel: "OCH Planner partner offer, built by Phiro",
  hero: {
    eyebrow: "OCH Planner partner offer · for garages",
    title: "A website that keeps your bays",
    accent: "full",
    lead: "We design it, build it and host it for you, at fixed partner prices. Live in about a week.",
    primary: "Get my website",
    secondary: "See a real garage site",
    factsLabel: "At a glance",
    facts: [
      { label: "From", value: "{essential}" },
      { label: "Live in", value: "~1 week" },
      { label: "Hosting", value: "{hosting}/mo" },
    ],
  },
  demo: {
    label: "Demo built by Phiro",
    name: "Mécanique Dufresne, Granby",
    browse: "Browse the full demo",
    alt: "Homepage of the Mécanique Dufresne demo site: dark hero, call button, opening hours and Google rating",
    notes: [
      { title: "Customers call in one tap", body: "Your number is a button, everywhere." },
      { title: "Open now? They see it first", body: "No wasted trip to a locked door." },
      { title: "Your Google stars, up front", body: "Trust before they scroll." },
      { title: "Shows up on Google Maps", body: "Services written the way people search." },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Two packages. One fixed",
    accent: "price",
    description:
      "Fixed prices for OCH Planner garages, in CAD before taxes. You see the full cost before you fill anything in.",
    tiers: [
      {
        id: "essential",
        name: "Essential",
        blurb: "For a shop that needs to exist online, properly.",
        features: [
          "One-page site, built for phones first",
          "Services, hours, address and map",
          "Tap to call, tap for directions",
          "Set up to be found on Google",
          "One round of revisions",
        ],
        cta: "Start with Essential",
      },
      {
        id: "complete",
        name: "Complete",
        blurb: "For a shop that wants to be found and booked.",
        tag: "Like the demo",
        features: [
          "Everything in Essential",
          "Up to 5 pages: services, team, towing, contact",
          "Quote and appointment request form",
          "Photo gallery of your shop and your work",
          "Search setup for your whole service area",
          "Priority turnaround",
        ],
        cta: "Start with Complete",
      },
    ],
    custom: {
      title: "Several locations, or something with moving parts?",
      body: "Booking systems, integrations, multi-brand. Not a package: we scope it with you on a call.",
      cta: "Talk to us",
    },
    terms: [
      {
        label: "One time",
        value: "Design, build, launch",
        body: "Everything in your package, plus one round of revisions on the real site.",
      },
      {
        label: "Every month",
        value: "{hosting}",
        body: "Hosting, SSL, domain, uptime monitoring and security updates. Cancel any time.",
      },
      { label: "Changes later", value: "{revision} a round", body: "Flat, quoted before we start. No hourly billing." },
    ],
  },
  mobile: {
    eyebrow: "Phone first",
    title: "Built for the phone in their",
    accent: "pocket",
    lead: "Someone looking for a garage is usually standing next to the car. We design that screen first.",
    screens: [
      "Demo garage site on a phone: appointment request form",
      "Demo garage site on a phone: call button and opening hours",
      "Demo garage site on a phone: the team",
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "Four steps. About a",
    accent: "week",
    steps: [
      { title: "Tell us about your shop", body: "One short form, from your phone. Services, hours, contact details. Five minutes." },
      { title: "We draft the site", body: "Our builder makes the first version fast. A person reads every line before you see it." },
      { title: "You review the real thing", body: "A working site, not a mockup. Tell us what to change; one round is included." },
      { title: "You go live", body: "Domain, hosting and setup are on us. You get a link to send your customers." },
    ],
    visual: {
      form: "Your shop",
      draft: "First draft",
      checks: ["Services and hours filled in", "Every line read by a person"],
      review: "Your notes",
      notes: ["Add towing to the menu", "Open Saturdays too"],
      live: "Live",
      url: "yourgarage.ca",
    },
  },
  start: {
    eyebrow: "Start",
    title: "Tell us about your",
    accent: "shop",
    lead: "Two minutes. No payment now. We reply within one business day with next steps and what we still need from you.",
    talk: "Rather talk?",
    or: "or",
    form: {
      packageLegend: "Package",
      business: "Shop name",
      businessPlaceholder: "Garage Tremblay",
      name: "Your name",
      email: "Email",
      emailPlaceholder: "you@yourshop.com",
      phone: "Phone",
      phonePlaceholder: "514 555-0134",
      note: "Anything we should know?",
      notePlaceholder: "Your current site, photos you have, a deadline…",
      optional: "optional",
      submit: "Send my details",
      sending: "Sending…",
      footnote: "Replies within one business day · no payment now",
      successTitle: "Got it.",
      successBody: "We’ll be in touch within one business day with the next step. Nothing else is needed from you right now.",
      errors: {
        businessName: "Tell us your shop’s name.",
        contactName: "Tell us who we’re speaking with.",
        email: "We need an email we can reply to.",
        phone: "We need a phone number with the area code.",
        tier: "Pick a package.",
        note: "Please keep it shorter.",
        server: "Something broke on our end. Call or email us instead.",
        network: "We couldn’t reach the server. Check your connection and try again.",
      },
    },
  },
  faq: {
    eyebrow: "Questions",
    title: "Asked",
    accent: "first",
    items: [
      {
        question: "Do I need a domain already?",
        answer: "No. If you have one, we point it at the new site. If not, we register one in your name and set it up as part of the build.",
      },
      {
        question: "How long does it actually take?",
        answer: "Most shops are live within a week of sending their details. The slow part is usually waiting on photos, not the build.",
      },
      {
        question: "What do I have to provide?",
        answer: "Your shop name, the services you offer, your hours, your contact details and any photos you already have. Nothing technical.",
      },
      {
        question: "What if I don’t like it?",
        answer: "You get a full revision round on the real site, and we fix what’s wrong. After that, each round of changes is {revision} flat, quoted before we start.",
      },
      {
        question: "How is OCH Planner involved?",
        answer: "Phiro builds OCH Planner’s software. This offer lets OCH Planner garages get a website from the same team, at fixed partner prices.",
      },
      {
        question: "Who’s building it?",
        answer: "Phiro, a web studio in Montréal. Real people, and the same team you’ll hear from after you send the form.",
      },
    ],
  },
  closing: {
    title: "Your phone,",
    accent: "ringing",
    cta: "Get my website",
    note: "From {essential} · OCH Planner partner offer",
    builtBy: "Built by Phiro, Montréal",
  },
};
