import type { Post } from "@/content/blog/types";

/** English translation of `entreprise-absente-google-maps`. */
export const post: Post = {
  slug: "business-not-on-google-maps",
  locale: "en",
  translationKey: "business-missing-google-maps",
  title: "Why your business doesn't show up on Google Maps",
  seoTitle: "Why your business isn't on Google Maps",
  excerpt:
    "The most common reasons a small business doesn't appear on Google Maps, and what you can fix in your own Business Profile this week, without paying anyone.",
  category: "SEO",
  tags: ["Google Maps", "Google Business Profile", "local SEO", "small business"],
  publishedAt: "2026-12-03",
  author: { name: "Xavier Dugal", role: "Founder, Phiro Technologies" },
  cover: { src: "/og/blog/en/business-not-on-google-maps", alt: "Why your business doesn't show up on Google Maps" },
  body: [
    {
      type: "paragraph",
      text: "When someone searches \"garage near me\" or \"personal trainer Longueuil\", Google shows a map with a few businesses above every other result. If you're not there, you're invisible to a good share of the people ready to call. The good news: most of the causes can be fixed without paying anyone.",
    },
    { type: "heading", level: 2, id: "check-your-profile", text: "First, do you have a verified profile?" },
    {
      type: "paragraph",
      text: "Everything starts with your Google Business Profile (formerly Google My Business). Without one, or with one that was never verified, you won't appear on the map. Search your business name in Google Maps: if a profile already exists that you didn't create, you can claim it.",
    },
    { type: "heading", level: 2, id: "common-causes", text: "The most common causes" },
    {
      type: "list",
      items: [
        "**The wrong primary category.** It's one of the things that decides which searches you show up for. A repair shop listed as \"Business\" instead of \"Auto repair shop\" starts at a disadvantage.",
        "**A poorly defined area.** If you travel to customers, list your service areas. If they come to you, the address must be exact.",
        "**Details that don't match.** Your name, address and phone number should be identical on your profile, your site and directories. Variations create doubt.",
        "**An empty profile.** No photos, no description, no hours, no services. Google is more willing to show a complete profile.",
        "**Few reviews, or reviews left unanswered.** Reviews count, and replying shows the business is active.",
        "**No website, or a site that doesn't say where you are.** Your site should name your services and the towns you serve, in plain words.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Distance matters too",
      text: "Google takes into account how far the searcher is from your business. You won't appear across the whole region for every search, and no amount of optimisation changes that. The goal is to show up around you and in your service areas.",
    },
    { type: "heading", level: 2, id: "this-week", text: "What to do this week" },
    {
      type: "list",
      ordered: true,
      items: [
        "Verify your profile and choose the most precise primary category you can.",
        "Fill in everything: hours, services, service areas, description, a link to your site.",
        "Add real photos: your storefront, your team, your work.",
        "Ask your last five happy customers for a review, and reply to every review you get.",
        "Make sure your name, address and phone number are written exactly the same way on your site.",
      ],
    },
    { type: "heading", level: 2, id: "your-website", text: "Where your website fits" },
    {
      type: "paragraph",
      text: "The profile and the site work together. When Google hesitates between two businesses, a clear, fast site describing your services and area helps it trust you. That's why every site we deliver includes basic local SEO. To go further, see our [SEO](/services/seo) page.",
    },
  ],
  faq: [
    {
      question: "How long until I show up on Google Maps?",
      answer:
        "Verifying the profile can take a few days. After that, changes to your profile and site usually take a few weeks to be reflected in the results.",
    },
    {
      question: "Can I appear on the map without a public address?",
      answer:
        "Yes. If you travel to your customers, you can hide your address and list your service areas instead.",
    },
    {
      question: "Does paying Google help me show up on the map?",
      answer:
        "Paid ads can appear in the map, but they're labelled as ads. The ranking of unpaid listings can't be bought.",
    },
  ],
  related: ["how-much-does-a-website-cost-quebec", "garage-website-what-customers-want"],
};
