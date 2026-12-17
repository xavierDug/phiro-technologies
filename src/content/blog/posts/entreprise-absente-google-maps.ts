import type { Post } from "@/content/blog/types";

export const post: Post = {
  slug: "entreprise-absente-google-maps",
  locale: "fr",
  translationKey: "business-missing-google-maps",
  title: "Pourquoi votre entreprise n'apparaît pas sur Google Maps",
  seoTitle: "Absent de Google Maps? Voici pourquoi",
  excerpt:
    "Les raisons les plus courantes pour lesquelles une PME n'apparaît pas dans Google Maps, et ce que vous pouvez corriger vous-même cette semaine dans votre fiche.",
  category: "Référencement",
  tags: ["Google Maps", "fiche d'établissement Google", "référencement local", "PME"],
  publishedAt: "2026-12-03",
  author: { name: "Xavier Dugal", role: "Fondateur, Phiro Technologies" },
  cover: { src: "/og/blog/fr/entreprise-absente-google-maps", alt: "Pourquoi votre entreprise n'apparaît pas sur Google Maps" },
  body: [
    {
      type: "paragraph",
      text: "Quand quelqu'un cherche « garage près de moi » ou « entraîneur Longueuil », Google montre une carte avec quelques entreprises avant tous les autres résultats. Si vous n'y êtes pas, vous êtes invisible pour une bonne partie des gens prêts à appeler. La bonne nouvelle : la plupart des causes se corrigent sans payer personne.",
    },
    { type: "heading", level: 2, id: "verifier-la-fiche", text: "D'abord, avez-vous une fiche vérifiée?" },
    {
      type: "paragraph",
      text: "Tout part de votre fiche d'établissement Google (anciennement Google My Business). Sans fiche, ou avec une fiche jamais vérifiée, vous n'apparaîtrez pas sur la carte. Cherchez le nom de votre entreprise dans Google Maps : si une fiche existe déjà sans que vous l'ayez créée, vous pouvez en revendiquer la propriété.",
    },
    { type: "heading", level: 2, id: "les-causes-courantes", text: "Les causes les plus courantes" },
    {
      type: "list",
      items: [
        "**La mauvaise catégorie principale.** C'est l'un des éléments qui décident pour quelles recherches vous apparaissez. Un atelier de mécanique classé « Entreprise » plutôt que « Atelier de réparation automobile » part avec un handicap.",
        "**Un territoire mal défini.** Si vous vous déplacez chez vos clients, indiquez vos zones desservies. Si vous les recevez, l'adresse doit être exacte.",
        "**Des informations qui ne concordent pas.** Le nom, l'adresse et le téléphone doivent être identiques sur votre fiche, votre site et les annuaires. Des variantes sèment le doute.",
        "**Une fiche vide.** Pas de photos, pas de description, pas d'heures, pas de services. Google montre plus volontiers une fiche complète.",
        "**Peu d'avis, ou des avis sans réponse.** Les avis comptent, et y répondre montre que l'entreprise est active.",
        "**Pas de site web, ou un site qui ne dit pas où vous êtes.** Votre site devrait nommer vos services et les villes que vous desservez, en toutes lettres.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "La distance compte aussi",
      text: "Google tient compte de la distance entre la personne qui cherche et votre entreprise. Vous n'apparaîtrez pas partout dans la région pour chaque recherche, et aucune optimisation ne change ça. L'objectif est d'apparaître autour de chez vous et dans vos zones desservies.",
    },
    { type: "heading", level: 2, id: "a-faire-cette-semaine", text: "À faire cette semaine" },
    {
      type: "list",
      ordered: true,
      items: [
        "Vérifiez votre fiche et choisissez la catégorie principale la plus précise possible.",
        "Remplissez tout : heures, services, zones desservies, description, lien vers votre site.",
        "Ajoutez de vraies photos : votre devanture, votre équipe, votre travail.",
        "Demandez un avis à vos cinq derniers clients satisfaits, et répondez à chaque avis reçu.",
        "Assurez-vous que le nom, l'adresse et le téléphone sont écrits exactement de la même façon sur votre site.",
      ],
    },
    { type: "heading", level: 2, id: "le-role-du-site", text: "Le rôle de votre site web" },
    {
      type: "paragraph",
      text: "La fiche et le site travaillent ensemble. Quand Google hésite entre deux entreprises, un site clair, rapide, qui décrit vos services et votre territoire l'aide à vous faire confiance. C'est pourquoi chaque site qu'on livre inclut un référencement local de base. Pour aller plus loin, voyez notre page [référencement SEO](/fr/services/referencement-seo).",
    },
  ],
  faq: [
    {
      question: "Combien de temps avant d'apparaître sur Google Maps?",
      answer:
        "La vérification de la fiche peut prendre quelques jours. Ensuite, les changements apportés à la fiche et au site prennent généralement quelques semaines à se refléter dans les résultats.",
    },
    {
      question: "Puis-je apparaître sur la carte sans adresse publique?",
      answer:
        "Oui. Si vous vous déplacez chez vos clients, vous pouvez masquer votre adresse et indiquer plutôt vos zones desservies.",
    },
    {
      question: "Payer Google aide-t-il à apparaître sur la carte?",
      answer:
        "Les annonces payantes peuvent s'afficher dans la carte, mais elles sont identifiées comme annonces. Le classement des fiches non payantes ne s'achète pas.",
    },
  ],
  related: ["combien-coute-un-site-web-quebec", "site-web-garage-ce-que-cherchent-clients"],
};
