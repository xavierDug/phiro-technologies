import type { Post } from "@/content/blog/types";
import { BILINGUAL_RATE, DEPOSIT_RATE, OFFER_PRICES, formatPrice, type PriceKey } from "@/content/offer";

/** Prices come from the offer table, so the article can never quote stale amounts. */
const p = (key: PriceKey) => formatPrice(OFFER_PRICES[key], "fr");

export const post: Post = {
  slug: "combien-coute-un-site-web-quebec",
  locale: "fr",
  translationKey: "website-cost-quebec",
  title: "Combien coûte un site web pour une PME au Québec?",
  seoTitle: "Combien coûte un site web au Québec?",
  excerpt:
    "Ce qui fait varier le prix d'un site web, ce que vous devriez recevoir pour votre argent et les coûts mensuels à prévoir. Nos propres prix, sans détour.",
  category: "Sites web",
  tags: ["prix site web", "PME", "Québec", "création de site web"],
  publishedAt: "2026-12-10",
  author: { name: "Xavier Dugal", role: "Fondateur, Phiro Technologies" },
  cover: { src: "/og/blog/fr/combien-coute-un-site-web-quebec", alt: "Combien coûte un site web pour une PME au Québec?" },
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "C'est la première question qu'on nous pose, et la plupart des agences y répondent par « ça dépend ». C'est vrai, mais ça n'aide personne à faire un budget. Voici ce qui fait réellement varier le prix, ce que vous devriez recevoir dans chaque gamme, et nos propres prix pour que vous ayez un point de comparaison concret.",
    },
    { type: "heading", level: 2, id: "ce-qui-fait-varier-le-prix", text: "Ce qui fait varier le prix" },
    {
      type: "paragraph",
      text: "Le nombre de pages compte moins qu'on pense. Ce qui fait grimper la facture, c'est ce que le site doit **faire** en plus d'informer :",
    },
    {
      type: "list",
      items: [
        "**La réservation en ligne.** Un calendrier relié à vos disponibilités, des confirmations, des rappels.",
        "**La vente en ligne.** Fiches produit, panier, paiement, taxes, livraison.",
        "**Les comptes clients.** Connexion, historique, documents privés.",
        "**Le bilinguisme.** Deux versions de chaque page, à rédiger et à tenir à jour.",
        "**Le contenu.** Si personne n'a les textes et les photos, quelqu'un doit les produire, et ce temps se paie.",
      ],
    },
    {
      type: "paragraph",
      text: "Une entreprise de services qui veut être trouvée, inspirer confiance et recevoir des appels n'a besoin d'aucune de ces fonctions au départ. C'est là que la majorité des PME devraient commencer.",
    },
    { type: "heading", level: 2, id: "nos-prix", text: "Nos prix, pour comparer" },
    {
      type: "paragraph",
      text: "On affiche nos prix parce qu'on trouve que c'est la façon honnête de commencer une conversation. Tous les montants sont en dollars canadiens, avant taxes.",
    },
    {
      type: "table",
      head: ["Forfait", "Prix", "Pour qui"],
      rows: [
        ["Essentiel", p("essential"), "Une page soignée d'environ six sections, livrée en environ 5 jours ouvrables"],
        ["Standard", p("standard"), "Jusqu'à cinq pages, livrées en environ 2 semaines"],
        ["Sur mesure", "Sur devis", "Réservation, boutique, comptes clients, projets plus larges"],
      ],
      caption: "Les délais commencent quand on reçoit vos textes et vos photos.",
    },
    {
      type: "paragraph",
      text: `Une version bilingue ajoute ${BILINGUAL_RATE} % au prix du forfait, et chaque page supplémentaire coûte ${p("extraPage")}. Le détail complet est sur notre page [création de site web](/fr/services/creation-site-web#forfaits).`,
    },
    { type: "heading", level: 2, id: "les-couts-mensuels", text: "Les coûts mensuels, qu'on oublie souvent" },
    {
      type: "paragraph",
      text: "Un site ne se paie pas qu'une fois. Il doit être hébergé, et quelqu'un doit le garder à jour quand vos heures, vos prix ou vos photos changent. Demandez toujours ce qui est inclus après le lancement, parce que c'est souvent là que les écarts de prix se cachent.",
    },
    {
      type: "list",
      items: [
        `**Hébergement : ${p("hosting")} par mois.** Le site reste en ligne et rapide.`,
        `**Entretien : ${p("care")} par mois.** L'hébergement, plus jusqu'à une heure de modifications par mois.`,
        `**Modifications additionnelles : ${p("hourly")} de l'heure.**`,
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Ce qui doit rester à vous",
      text: "Votre nom de domaine, vos textes et vos photos devraient être à votre nom, peu importe avec qui vous travaillez. Si vous partez un jour, vous devez pouvoir les emporter.",
    },
    { type: "heading", level: 2, id: "les-questions-a-poser", text: "Les questions à poser avant de signer" },
    {
      type: "list",
      ordered: true,
      items: [
        "Combien de rondes de révisions sont incluses, et combien coûte une modification ensuite?",
        "Quand le délai commence-t-il, et qu'est-ce que vous attendez de moi?",
        "Qu'est-ce qui est inclus pour le référencement local?",
        "Combien coûte le site chaque mois après le lancement, et qu'est-ce que ça couvre?",
        "À qui appartiennent le domaine et le contenu?",
      ],
    },
    {
      type: "paragraph",
      text: "Si les réponses sont floues, le prix final le sera aussi. Chez nous, c'est un acompte de " +
        `${DEPOSIT_RATE} % pour commencer et le solde au lancement, et rien n'est mis en ligne sans votre approbation.`,
    },
    { type: "heading", level: 2, id: "par-ou-commencer", text: "Par où commencer" },
    {
      type: "paragraph",
      text: "Si vous n'êtes pas certain de ce dont vous avez besoin, commencez petit. Une page claire avec vos services, votre territoire et un bouton pour appeler fait déjà le travail principal. On peut ajouter des pages ou une fonction plus tard sans tout refaire. Pour voir ce qu'inclut un projet, consultez notre page [création de site web](/fr/services/creation-site-web).",
    },
  ],
  faq: [
    {
      question: "Pourquoi certains sites coûtent quelques centaines de dollars et d'autres des dizaines de milliers?",
      answer:
        "La différence vient surtout de ce que le site doit faire : réservation, vente en ligne, comptes clients ou intégrations avec vos logiciels. Un site vitrine pour une entreprise de services n'a pas besoin de ces fonctions.",
    },
    {
      question: "Est-ce que je dois fournir les textes et les photos?",
      answer:
        "Oui, puisque vous connaissez votre entreprise mieux que quiconque. On vous envoie une courte liste de ce qu'il nous faut, et le délai commence dès qu'on l'a.",
    },
    {
      question: "Les prix incluent-ils les taxes?",
      answer: "Non. Tous nos prix sont en dollars canadiens, avant taxes.",
    },
    {
      question: "Puis-je commencer avec une page et agrandir plus tard?",
      answer: `Oui. Chaque page supplémentaire coûte ${p("extraPage")}, et une fonction plus importante comme la réservation se fait sur devis.`,
    },
  ],
  related: ["refonte-site-web-signes", "entreprise-absente-google-maps"],
};
