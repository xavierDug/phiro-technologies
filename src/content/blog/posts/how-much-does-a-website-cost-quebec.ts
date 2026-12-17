import type { Post } from "@/content/blog/types";
import { BILINGUAL_RATE, DEPOSIT_RATE, OFFER_PRICES, formatPrice, type PriceKey } from "@/content/offer";

/** Prices come from the offer table, so the article can never quote stale amounts. */
const p = (key: PriceKey) => formatPrice(OFFER_PRICES[key], "en");

/** English translation of `combien-coute-un-site-web-quebec`. */
export const post: Post = {
  slug: "how-much-does-a-website-cost-quebec",
  locale: "en",
  translationKey: "website-cost-quebec",
  title: "How much does a small business website cost in Québec?",
  seoTitle: "Small business website cost in Québec",
  excerpt:
    "What actually moves the price of a website, what you should get for your money, and the monthly costs to plan for. Our own prices, stated plainly.",
  category: "Websites",
  tags: ["website cost", "small business", "Québec", "website design"],
  publishedAt: "2026-12-10",
  author: { name: "Xavier Dugal", role: "Founder, Phiro Technologies" },
  cover: { src: "/og/blog/en/how-much-does-a-website-cost-quebec", alt: "How much does a small business website cost in Québec?" },
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "It's the first thing people ask us, and most agencies answer with \"it depends\". That's true, and it doesn't help anyone set a budget. Here is what actually moves the price, what you should get at each level, and our own prices so you have something concrete to compare against.",
    },
    { type: "heading", level: 2, id: "what-moves-the-price", text: "What moves the price" },
    {
      type: "paragraph",
      text: "The number of pages matters less than you'd think. What raises the bill is what the site has to **do** beyond informing people:",
    },
    {
      type: "list",
      items: [
        "**Online booking.** A calendar tied to your availability, confirmations, reminders.",
        "**Selling online.** Product pages, cart, payment, taxes, shipping.",
        "**Customer accounts.** Logins, history, private documents.",
        "**Two languages.** Two versions of every page, written and kept up to date.",
        "**Content.** If nobody has the text and photos, someone has to produce them, and that time gets billed.",
      ],
    },
    {
      type: "paragraph",
      text: "A service business that wants to be found, look trustworthy and get calls needs none of those features to start. That's where most small businesses should begin.",
    },
    { type: "heading", level: 2, id: "our-prices", text: "Our prices, for comparison" },
    {
      type: "paragraph",
      text: "We publish our prices because we think it's the honest way to start a conversation. All amounts are in Canadian dollars, before taxes.",
    },
    {
      type: "table",
      head: ["Package", "Price", "Who it's for"],
      rows: [
        ["Essential", p("essential"), "One polished page of about six sections, delivered in about 5 business days"],
        ["Standard", p("standard"), "Up to five pages, delivered in about 2 weeks"],
        ["Custom", "Quoted", "Booking, a store, customer accounts, larger projects"],
      ],
      caption: "Timelines start when we receive your text and photos.",
    },
    {
      type: "paragraph",
      text: `A bilingual version adds ${BILINGUAL_RATE}% to the package price, and each extra page is ${p("extraPage")}. The full breakdown is on our [website design](/services/website-design#packages) page.`,
    },
    { type: "heading", level: 2, id: "monthly-costs", text: "The monthly costs people forget" },
    {
      type: "paragraph",
      text: "You don't pay for a website once. It has to be hosted, and someone has to keep it current when your hours, prices or photos change. Always ask what's included after launch, because that's often where price differences hide.",
    },
    {
      type: "list",
      items: [
        `**Hosting: ${p("hosting")} a month.** The site stays online and fast.`,
        `**Care: ${p("care")} a month.** Hosting, plus up to one hour of changes a month.`,
        `**Extra changes: ${p("hourly")} an hour.**`,
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "What should stay yours",
      text: "Your domain name, your text and your photos should be in your name, whoever you work with. If you leave one day, you should be able to take them with you.",
    },
    { type: "heading", level: 2, id: "questions-to-ask", text: "Questions to ask before you sign" },
    {
      type: "list",
      ordered: true,
      items: [
        "How many rounds of revisions are included, and what does a change cost after that?",
        "When does the timeline start, and what do you need from me?",
        "What's included for local SEO?",
        "What does the site cost each month after launch, and what does that cover?",
        "Who owns the domain and the content?",
      ],
    },
    {
      type: "paragraph",
      text: `If the answers are vague, the final price will be too. With us it's a ${DEPOSIT_RATE}% deposit to start and the balance at launch, and nothing goes live without your approval.`,
    },
    { type: "heading", level: 2, id: "where-to-start", text: "Where to start" },
    {
      type: "paragraph",
      text: "If you're not sure what you need, start small. One clear page with your services, your area and a button to call already does the main job. Pages or features can be added later without starting over. To see what a project includes, read our [website design](/services/website-design) page.",
    },
  ],
  faq: [
    {
      question: "Why do some websites cost a few hundred dollars and others tens of thousands?",
      answer:
        "Mostly because of what the site has to do: booking, selling online, customer accounts or connections to your other software. A brochure site for a service business doesn't need those features.",
    },
    {
      question: "Do I have to provide the text and photos?",
      answer:
        "Yes, since you know your business better than anyone. We send a short list of what we need, and the timeline starts as soon as we have it.",
    },
    {
      question: "Do the prices include taxes?",
      answer: "No. All our prices are in Canadian dollars, before taxes.",
    },
    {
      question: "Can I start with one page and grow later?",
      answer: `Yes. Each extra page is ${p("extraPage")}, and a larger feature such as booking is quoted separately.`,
    },
  ],
  related: ["website-redesign-signs", "business-not-on-google-maps"],
};
