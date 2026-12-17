import type { Post } from "@/content/blog/types";

/** English translation of `refonte-site-web-signes`. */
export const post: Post = {
  slug: "website-redesign-signs",
  locale: "en",
  translationKey: "website-redesign-signs",
  title: "Website redesign: the signs it's time, and how not to lose Google",
  seoTitle: "Website redesign: signs it's time",
  excerpt:
    "Six signs your website is costing you customers, and the steps to rebuild it without losing the place you already hold in Google's search results.",
  category: "Websites",
  tags: ["website redesign", "301 redirects", "SEO", "small business"],
  publishedAt: "2026-12-08",
  author: { name: "Xavier Dugal", role: "Founder, Phiro Technologies" },
  cover: { src: "/og/blog/en/website-redesign-signs", alt: "Website redesign: the signs it's time" },
  body: [
    {
      type: "paragraph",
      text: "An old website doesn't collapse all at once. It slowly becomes less useful: a bit slower, a bit less clear, a bit more awkward to send to a customer. The trouble is that you get used to it. Here are the signs to watch for, then the part most redesigns get wrong: keeping what Google already knows about you.",
    },
    { type: "heading", level: 2, id: "the-signs", text: "Six signs it's time" },
    {
      type: "list",
      ordered: true,
      items: [
        "**You hesitate to give out the address.** If you'd rather send a customer to your Facebook page, the site isn't doing its job.",
        "**It's hard to read on a phone.** Tiny text, small buttons, menus that spill over. That's often where your customers look at it.",
        "**It's slow.** Open it on your phone, on mobile data. If you're waiting, so are your customers.",
        "**The information is wrong.** Old hours, old prices, services you no longer offer.",
        "**Nobody can edit it.** Whoever built it is gone, or every small change turns into a project.",
        "**It doesn't say clearly what you do and where.** A visitor should understand your services and your area within seconds.",
      ],
    },
    {
      type: "paragraph",
      text: "One of these signs can usually be fixed with a few corrections. Three or more, and a redesign often costs less than patching the old site.",
    },
    { type: "heading", level: 2, id: "keep-your-google-rankings", text: "How not to lose your place in Google" },
    {
      type: "paragraph",
      text: "Google has learned, sometimes over years, which pages on your site answer which searches. A redesign changes the addresses, titles and content. If nobody takes care of it, that accumulated work disappears and the new site starts from zero. Here's what we do on every redesign:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "**List every current page.** Every address that exists, and the ones getting visits according to Search Console.",
        "**Keep the addresses when you can.** The best redirect is the one you don't need.",
        "**Redirect every old address.** When a page moves, a 301 redirect sends visitors and Google to the new one. Never to the home page by default.",
        "**Keep the titles and content that work.** A page can be rewritten, but not stripped of what made it show up.",
        "**Submit the new sitemap** in Search Console at launch, then watch for errors over the following weeks.",
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "The most common mistake",
      text: "Launching the new site and letting every old address lead to an error page. The links in your emails, on your Google profile and on other sites stop working overnight.",
    },
    { type: "heading", level: 2, id: "what-should-not-change", text: "What shouldn't change" },
    {
      type: "paragraph",
      text: "Your name, address and phone number should stay identical everywhere: on the new site, on your Google Business Profile and in directories. If you're moving or changing numbers at the same time, update everything on the same day.",
    },
    { type: "heading", level: 2, id: "an-example", text: "An example" },
    {
      type: "paragraph",
      text: "When we rebuilt the [Soudure FLF](/projects/soudure-flf) website, the goal was for a prospect to understand a welded part before ever calling. We replaced catalogue photos with 3D models, but the content stayed in WordPress so the team could edit it as before. A redesign can change a lot while keeping what worked.",
    },
    {
      type: "paragraph",
      text: "If your site ticks several of the signs above, our [website redesign](/services/website-redesign) page explains how we go about it.",
    },
  ],
  faq: [
    {
      question: "Does a redesign lose your SEO?",
      answer:
        "Not if it's done properly. Keep addresses where you can, redirect the rest with 301 redirects, keep the content that works and watch Search Console after launch.",
    },
    {
      question: "What is a 301 redirect?",
      answer:
        "An instruction telling browsers and Google that a page has moved permanently. Visitors land on the new address, and Google carries over what it knew about the old one.",
    },
    {
      question: "Should I rebuild the site or just fix it?",
      answer:
        "If one or two things are wrong, fixes are often enough. If the site is slow, hard to read on mobile and impossible to edit, a redesign usually costs less in the long run.",
    },
  ],
  related: ["how-much-does-a-website-cost-quebec", "business-not-on-google-maps"],
};
