import type { ServicesContent } from "@/content/services";

/** English copy for the service pages. Prices come from `OFFER_PRICES` via `{…}` tokens. */
export const servicesEn: ServicesContent = {
  chrome: {
    hub: {
      meta: {
        title: "Services",
        description:
          "Website design, redesigns, SEO and custom web applications for businesses in Montréal, the South Shore, Laval and the North Shore.",
      },
      eyebrow: "Services",
      title: "What we do, and who it's",
      accent: "for",
      lead: "Clear, fast websites for local businesses, and the applications behind them once a website is no longer enough.",
      servicesLabel: "Services",
      industriesLabel: "Industries we've shipped for",
      industriesNote: "Two examples, not a limit. We work with businesses in every industry.",
      industriesNoteLink: "Tell us about yours",
      areaLabel: "Where we work",
      areas: ["Montréal", "South Shore", "Laval", "North Shore"],
    },
    book: "Book 15 minutes",
    seePricing: "See pricing",
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    relatedTitle: "Keep reading",
    guideLabel: "From the blog",
    learnMore: "Learn more",
    seeCaseStudy: "See the case study",
    glanceLabel: "At a glance",
    workLabel: "Our work",
  },
  pages: {
    "website-design": {
      key: "website-design",
      kind: "service",
      name: "Website design",
      meta: {
        title: "Website design in Montréal",
        description:
          "Website design for small businesses in Montréal, the South Shore, Laval and the North Shore. Fixed price from {essential}, live in about 5 business days.",
      },
      hero: {
        eyebrow: "Website design · Montréal",
        title: "A website that makes the phone",
        accent: "ring",
        lead: "A fast, clear site built around the one action that matters to you: a call, a quote request or a booking.",
        glance: ["From **{essential}**", "Live in **~5 business days**", "**Fixed** price"],
      },
      illustration: "hero-website",
      includes: {
        eyebrow: "Included",
        title: "Everything it takes to get",
        accent: "found",
        items: [
          { title: "Built for mobile", body: "Most of your visitors arrive on a phone. The site is designed for them first." },
          { title: "One clear action", body: "Call, write or book: every page leads to the same button, always within thumb's reach." },
          { title: "Fast from day one", body: "No heavy theme or stacked plugins. Pages load quickly, even on an average connection." },
          { title: "Local SEO basics", body: "Titles, descriptions and structured data in place so Google understands who you are and where." },
          { title: "Your domain, in your name", body: "We connect your domain or help you register one. It stays yours." },
          { title: "French, English or both", body: "A bilingual version is available, tagged so each language can rank on its own." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "Sites we have shipped", projects: ["coach-fitness", "soudure-flf", "cn-mustang"] },
      faq: [
        {
          question: "How much does a website cost?",
          answer:
            "Our packages start at {essential} for a polished one-page site and {standard} for up to five pages, before taxes. Hosting is {hosting} a month. Bookings, a store or client accounts are quoted.",
        },
        {
          question: "How long until the site is live?",
          answer:
            "About 5 business days for Essential and 2 weeks for Standard, counted from the day we have your text and photos.",
        },
        {
          question: "Can I edit the site myself?",
          answer:
            "For small changes like hours, prices or a photo, the Care plan includes an hour of edits a month. If you would rather manage everything yourself, tell us on the call and we will plan for it.",
        },
        {
          question: "Do you only work in Montréal?",
          answer:
            "Most of our clients are in Montréal, the South Shore, Laval and the North Shore. Everything works well remotely, by phone and email.",
        },
      ],
      related: ["website-redesign", "seo", "garages"],
    },

    "website-redesign": {
      key: "website-redesign",
      kind: "service",
      name: "Website redesign",
      meta: {
        title: "Website redesign in Montréal",
        description:
          "Website redesigns for small businesses: faster, clearer and built for mobile, without losing what Google already knows. From {essential}.",
      },
      hero: {
        eyebrow: "Website redesign",
        title: "Your website got old. Your business",
        accent: "didn't",
        lead: "We keep what works, cut what hurts, and rebuild a fast site that makes people want to call. Without losing the pages Google already knows.",
        glance: ["From **{essential}**", "Your URLs **kept**", "**Fixed** price"],
      },
      illustration: "hero-redesign",
      includes: {
        eyebrow: "Included",
        title: "A redesign that keeps what you've",
        accent: "earned",
        items: [
          { title: "A look at what's there", body: "Before touching anything, we look at what your site does well and what drives visitors away." },
          { title: "Redirects in place", body: "Every important old URL points to its new page, so you don't start over in Google." },
          { title: "Content kept and tightened", body: "We reuse your text and photos, and cut what doesn't serve the visitor." },
          { title: "Built for mobile", body: "The redesign starts from the phone, where most of your visitors are." },
          { title: "Faster", body: "A light site with no stacked plugins, quick to load even on an average connection." },
          { title: "No downtime", body: "Your old site stays up until the moment we switch the domain to the new one." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "Sites we have delivered", projects: ["soudure-flf", "coach-fitness", "cn-mustang"] },
      faq: [
        {
          question: "Will I lose my Google rankings?",
          answer:
            "A careful redesign shouldn't cost you ground. We redirect old URLs to new ones and keep the pages that already rank. That is where most redesigns go wrong.",
        },
        {
          question: "Can you reuse my current text?",
          answer:
            "Yes. We start from your current content, tighten it and point out what is missing. You approve everything before launch.",
        },
        {
          question: "My site is on Wix, Squarespace or WordPress. Is that a problem?",
          answer:
            "No. We bring the content over whatever the platform, and handle the domain switch so the move happens without downtime.",
        },
        {
          question: "How much does a redesign cost?",
          answer:
            "The same packages as a new site: from {essential} for one page and {standard} for up to five, before taxes. Large sites or special features are quoted.",
        },
      ],
      related: ["website-design", "seo", "gyms"],
    },

    seo: {
      key: "seo",
      kind: "service",
      name: "SEO and performance",
      meta: {
        title: "SEO and web performance in Montréal",
        description:
          "Technical SEO, speed and local search for small businesses around Montréal: audit, fixes and tracking, with no promise of the top spot.",
      },
      hero: {
        eyebrow: "SEO and performance",
        title: "Get found before your",
        accent: "competitors",
        lead: "Most sites don't rank for simple technical reasons: slow pages, vague titles, Google not knowing where you are. We find those problems and fix them.",
        glance: ["Audit **before** work", "**Measurable** fixes", "No **#1 promises**"],
      },
      illustration: "hero-seo",
      includes: {
        eyebrow: "What we do",
        title: "The causes, not the",
        accent: "tricks",
        items: [
          { title: "Technical audit", body: "Indexed pages, duplicates, redirects, titles and descriptions: we list what is holding you back." },
          { title: "Speed", body: "Images, fonts and scripts: we trim what slows the page down on mobile." },
          { title: "Structured data", body: "We describe your business to Google in its own format: name, address, hours, services." },
          { title: "Local SEO", body: "Your Google profile, your site and your listings must say exactly the same thing. We line them up." },
          { title: "Pages that answer", body: "One page per important service, written for the question your customers actually type." },
          { title: "Tracking", body: "We connect Google Search Console to see what changes, search by search." },
        ],
      },
      pricing: {
        mode: "quoted",
        eyebrow: "Pricing",
        title: "An audit first, a price",
        accent: "second",
        description:
          "Every site starts from a different place. We look at yours first, then quote a fixed price for the fixes.",
        points: [
          "15-minute call, no commitment",
          "Fixed price for the fixes, before we start",
          "One-off work at {hourly} an hour",
        ],
      },
      steps: {
        eyebrow: "Process",
        title: "From diagnosis to",
        accent: "tracking",
        description: "Nothing changes on your site without your approval.",
        steps: [
          { title: "Audit", body: "We go through your site, your Google profile and your direct competitors, then show you what is in the way." },
          { title: "Fixes", body: "We fix problems by impact, starting with the ones that stop Google from reading your site properly." },
          { title: "Tracking", body: "We follow searches and pages in Search Console, and adjust where needed." },
        ],
      },
      proof: { title: "Sites we have built", projects: ["coach-fitness", "soudure-flf"] },
      faq: [
        {
          question: "Can you guarantee the top spot on Google?",
          answer:
            "No, and be wary of anyone who does. Nobody controls Google. What we guarantee is a site Google can read properly, that loads fast and clearly answers what your customers search for.",
        },
        {
          question: "How long before I see results?",
          answer:
            "Technical fixes are often picked up within a few weeks, once Google crawls your site again. Ranking for competitive searches usually takes longer.",
        },
        {
          question: "Do you handle my Google Business Profile?",
          answer:
            "We check that it is complete and consistent with your site: name, address, phone, hours and services. That is the foundation of local SEO.",
        },
        {
          question: "Do I need a new site to rank?",
          answer:
            "Not always. Many problems can be fixed on the existing site. If the platform itself is holding you back, we will tell you in the audit.",
        },
      ],
      related: ["website-redesign", "website-design", "web-apps"],
    },

    "web-apps": {
      key: "web-apps",
      kind: "service",
      name: "Custom web applications",
      meta: {
        title: "Custom web application development in Montréal",
        description:
          "Custom web applications: booking systems, client portals, SaaS platforms and mobile apps, designed and built in Montréal.",
      },
      hero: {
        eyebrow: "Custom web applications",
        title: "When a website is no longer",
        accent: "enough",
        lead: "Bookings, client portals, dashboards, a mobile app: the software that replaces the spreadsheets and email threads your business runs on.",
        glance: ["Web **and** mobile", "**Clean** architecture", "**Quoted**"],
      },
      illustration: "hero-app",
      includes: {
        eyebrow: "What we build",
        title: "Software that holds",
        accent: "up",
        items: [
          { title: "Web applications", body: "Dashboards, client portals, scheduling and internal tools, available from anywhere." },
          { title: "Mobile apps", body: "An app for your team in the field or for your customers, on iOS and Android." },
          { title: "Payments", body: "Subscriptions, online payments and automatic reminders with Stripe." },
          { title: "Many clients, one platform", body: "One application serving several businesses, each with its data kept apart." },
          { title: "Bilingual", body: "French and English interfaces, for your staff and your customers." },
          { title: "Maintenance", body: "Hosting, updates and improvements after launch. The project doesn't stop at delivery." },
        ],
      },
      pricing: {
        mode: "quoted",
        eyebrow: "Pricing",
        title: "A clear quote before we",
        accent: "start",
        description:
          "Every application is different. After a first call, we send a written scope and a price, broken into stages.",
        points: [
          "15-minute call, no commitment",
          "Written scope and price before we start",
          "Delivered in stages you approve",
        ],
      },
      steps: {
        eyebrow: "Process",
        title: "From idea to",
        accent: "production",
        description: "You see the software take shape at every stage, not only at the end.",
        steps: [
          { title: "Scope", body: "We start from how you work today and define the first useful version together." },
          { title: "Build", body: "We build in short stages, with a test version you can try as we go." },
          { title: "Launch and beyond", body: "Production release, training for your team, then improvements based on real use." },
        ],
      },
      proof: { title: "Platforms we have built", projects: ["garageops", "members"] },
      faq: [
        {
          question: "How much does a custom application cost?",
          answer:
            "It mostly depends on scope. After a first call, we send a written scope with a price per stage, so you know exactly what you are paying for before we start.",
        },
        {
          question: "What technologies do you use?",
          answer:
            "Next.js and TypeScript for the web, .NET on the server, Flutter for mobile, Stripe for payments and Azure for hosting. Proven tools other developers can pick up.",
        },
        {
          question: "Who owns the code?",
          answer:
            "Terms are set out in the agreement before we start. For custom work, the goal is that you are never locked in with us.",
        },
        {
          question: "Do you build the marketing site too?",
          answer:
            "Yes. We often design the public site and the application together, so one leads naturally into the other.",
        },
      ],
      related: ["garages", "gyms", "website-design"],
    },

    garages: {
      key: "garages",
      kind: "industry",
      name: "Websites for garages",
      meta: {
        title: "Websites for auto repair shops and garages",
        description:
          "Websites for garages and auto repair shops in Montréal, the South Shore and Laval: services, prices, appointment requests and one-tap calling. From {essential}.",
      },
      hero: {
        eyebrow: "Garages and auto repair shops",
        title: "Full bays, not a full",
        accent: "voicemail",
        lead: "People look for a garage on their phone, often broken down. A clear site that shows your services and takes the appointment request, even while you're under a car.",
        glance: ["From **{essential}**", "Appointment **requests**", "**One-tap** calling"],
      },
      illustration: "hero-garage",
      includes: {
        eyebrow: "For a garage",
        title: "What your customers are really looking",
        accent: "for",
        items: [
          { title: "Your services, clearly", body: "Oil changes, brakes, tires, inspections: each service with what it includes, and your prices if you want them shown." },
          { title: "Appointment requests", body: "A short form asking for the vehicle, the service and a time. Full online booking is available as a quote." },
          { title: "One-tap calling", body: "The call button stays visible on mobile. Nobody fills out a form for a flat tire." },
          { title: "Hours and location", body: "Hours, address and directions at a glance, consistent with your Google profile." },
          { title: "Tires and seasons", body: "An easy-to-update section for winter and summer tire changes, when the phone won't stop." },
          { title: "Local SEO", body: "To show up when someone searches for a garage in your area, not across town." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "What we have built for the auto trade", projects: ["garageops", "och-planner"] },
      faq: [
        {
          question: "Can you add online booking?",
          answer:
            "Yes. The packages include an appointment request form. Real online booking, with your time slots and bays, is part of the Custom package.",
        },
        {
          question: "Have you worked with garages before?",
          answer:
            "Yes. We built GarageOps, an inspection and booking platform for auto repair shops, and the online store for OCH Planner, which sells service reminder label printers to garages.",
        },
        {
          question: "Should I show my prices?",
          answer:
            "Your call. A starting price for common services often reassures customers, but the site works fine without one.",
        },
        {
          question: "How much does a website for a garage cost?",
          answer:
            "The same fixed packages: from {essential} for one page and {standard} for up to five, before taxes, plus hosting at {hosting} a month.",
        },
      ],
      related: ["website-design", "seo", "web-apps"],
    },

    gyms: {
      key: "gyms",
      kind: "industry",
      name: "Websites for gyms and trainers",
      meta: {
        title: "Websites for gyms, clubs and personal trainers",
        description:
          "Websites for gyms, sports clubs and personal trainers around Montréal: schedule, memberships, free trials and consultation booking. From {essential}.",
      },
      hero: {
        eyebrow: "Gyms, clubs and trainers",
        title: "From curious visitor to first",
        accent: "class",
        lead: "Someone looking for a gym wants three answers: the schedule, the price and how to try it. A site that gives them right away, and leads to a sign-up or a consultation.",
        glance: ["From **{essential}**", "Schedule and **memberships**", "Trial or **consultation**"],
      },
      illustration: "hero-gym",
      includes: {
        eyebrow: "For a gym or trainer",
        title: "What gets people through the",
        accent: "door",
        items: [
          { title: "Class schedule", body: "The week's classes, readable on a phone, easy to update from one session to the next." },
          { title: "Memberships and prices", body: "Your plans laid out clearly, so price questions don't stall the sign-up." },
          { title: "Trial or consultation", body: "A button to book a trial class or a first consultation, on every page." },
          { title: "Your coaches", body: "The faces behind the gym. That is often what gets someone to walk in." },
          { title: "Disciplines and programs", body: "One page per discipline or program, so you are found on the exact search." },
          { title: "Local SEO", body: "To show up when someone searches for a gym or a trainer in your neighbourhood." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "What we have built for sport", projects: ["coach-fitness", "members"] },
      faq: [
        {
          question: "Can you connect my booking or membership software?",
          answer:
            "In most cases, yes: we add a link or an integration to the tool you already use. Deeper integration is part of the Custom package.",
        },
        {
          question: "Have you worked with gyms before?",
          answer:
            "Yes. We built the site for Team OT13, a personal trainer, and we are building Members, management software for martial arts and sports clubs, currently in closed beta.",
        },
        {
          question: "I'm a solo trainer. Is a one-page site enough?",
          answer:
            "Often, yes. The Essential package is made for it: one polished page that presents your approach and leads to booking a consultation.",
        },
        {
          question: "How much does a website for a gym cost?",
          answer:
            "From {essential} for one page and {standard} for up to five, before taxes, plus hosting at {hosting} a month.",
        },
      ],
      related: ["website-design", "web-apps", "seo"],
    },
  },
};
