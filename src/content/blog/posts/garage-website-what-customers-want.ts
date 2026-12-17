import type { Post } from "@/content/blog/types";

/** English translation of `site-web-garage-ce-que-cherchent-clients`. */
export const post: Post = {
  slug: "garage-website-what-customers-want",
  locale: "en",
  translationKey: "garage-website-what-customers-want",
  title: "Garage websites: what your customers are actually looking for",
  seoTitle: "Garage websites: what customers want",
  excerpt:
    "What a customer looks for on a garage's website before calling, in the order they look for it, and what you can leave out without any regret.",
  category: "Websites",
  tags: ["garage website", "auto repair shop", "local SEO", "appointment booking"],
  publishedAt: "2026-12-01",
  author: { name: "Xavier Dugal", role: "Founder, Phiro Technologies" },
  cover: { src: "/og/blog/en/garage-website-what-customers-want", alt: "Garage websites: what your customers are actually looking for" },
  body: [
    {
      type: "paragraph",
      text: "We've spent a lot of time with repair shops. We built [GarageOps](/projects/garageops), shop management software, and the [OCH Planner store](/projects/och-planner) where garages order their oil-change reminder stickers. One thing keeps coming up: a garage's customer isn't browsing a website, they want an answer. Here's what they look for, in order.",
    },
    { type: "heading", level: 2, id: "what-they-look-for", text: "What the customer looks for, in order" },
    {
      type: "list",
      ordered: true,
      items: [
        "**Do you do what I need?** Brakes, tires, maintenance, diagnostics, makes you service. A clear list beats vague copy.",
        "**Are you near me?** Your address, a map and the towns you serve, visible without searching.",
        "**Are you open?** Your hours, current, including holidays and seasonal changes.",
        "**How do I reach you?** A call button, at the top of the page, on the phone.",
        "**Can I trust you?** Reviews, real photos of the shop and the team, how long you've been around.",
      ],
    },
    {
      type: "paragraph",
      text: "If those five answers are on the first page and readable on a phone, your site already does better than most.",
    },
    { type: "heading", level: 2, id: "tire-season", text: "Tire season" },
    {
      type: "paragraph",
      text: "In Québec, winter tires are mandatory from December 1 to March 15, and everyone calls at the same time in the fall. If you do tire changes or storage, say so clearly on the site and update the page every season: how to book, and whether you store tires.",
    },
    { type: "heading", level: 2, id: "online-booking", text: "Online booking: useful, not required" },
    {
      type: "paragraph",
      text: "An online appointment request helps customers who search in the evening, when the shop is closed. But a simple form that sends you the request, followed by a call back, is often enough. A real booking system tied to your schedule is a bigger project, worth it once the volume justifies it.",
    },
    {
      type: "callout",
      tone: "win",
      title: "What makes the difference",
      text: "Showing your work. In GarageOps, the inspection report sent to the customer makes a recommendation understandable: they see what the technician saw. On your website, real photos of your shop do the same job: they prove you exist and that you're serious.",
    },
    { type: "heading", level: 2, id: "what-to-leave-out", text: "What you can leave out" },
    {
      type: "list",
      items: [
        "A blog nobody will have time to keep up.",
        "Stock photos of smiling mechanics.",
        "A long history page at the top of the site. Keep it lower down, or on its own page.",
        "Animations that slow the page down on a phone.",
      ],
    },
    { type: "heading", level: 2, id: "and-google", text: "Where Google fits in" },
    {
      type: "paragraph",
      text: "Most customers find a garage through Google's map. Your Business Profile matters as much as your site, and both should say the same thing. We explain how to fix it in [why your business doesn't show up on Google Maps](/blog/business-not-on-google-maps). To see what we include in a shop's website, read our [websites for garages](/services/websites-for-garages) page.",
    },
  ],
  faq: [
    {
      question: "Does my garage need a website if it already has a Google profile?",
      answer:
        "The profile is enough to be found, but a site lets you explain your services, the makes you work on and how you operate. The two work together, and a clear site helps Google trust your profile.",
    },
    {
      question: "Do I need an online booking system?",
      answer:
        "Not to start. An appointment request form followed by a call back covers most needs. A system tied to your schedule is worth it once the volume of requests justifies it.",
    },
    {
      question: "What should go at the top of the home page?",
      answer: "What you repair, where you are, your hours and a call button. Everything else can come lower down.",
    },
  ],
  related: ["business-not-on-google-maps", "how-much-does-a-website-cost-quebec"],
};
