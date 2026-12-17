import type { Post } from "@/content/blog/types";

export const post: Post = {
  slug: "site-web-garage-ce-que-cherchent-clients",
  locale: "fr",
  translationKey: "garage-website-what-customers-want",
  title: "Site web pour garage : ce que vos clients cherchent vraiment",
  seoTitle: "Site de garage : ce que veut le client",
  excerpt:
    "Ce qu'un client cherche sur le site d'un garage avant d'appeler, dans l'ordre où il le cherche, et ce que vous pouvez laisser de côté sans regret.",
  category: "Sites web",
  tags: ["site web garage", "atelier mécanique", "référencement local", "prise de rendez-vous"],
  publishedAt: "2026-12-01",
  author: { name: "Xavier Dugal", role: "Fondateur, Phiro Technologies" },
  cover: { src: "/og/blog/fr/site-web-garage-ce-que-cherchent-clients", alt: "Site web pour garage : ce que vos clients cherchent vraiment" },
  body: [
    {
      type: "paragraph",
      text: "On a passé beaucoup de temps avec des ateliers mécaniques. On a construit [GarageOps](/fr/projects/garageops), un logiciel de gestion d'atelier, et la [boutique OCH Planner](/fr/projects/och-planner) où les garages commandent leurs étiquettes de rappel d'entretien. Une chose revient sans cesse : le client d'un garage ne magasine pas un site, il veut une réponse. Voici ce qu'il cherche, dans l'ordre.",
    },
    { type: "heading", level: 2, id: "ce-quil-cherche", text: "Ce que le client cherche, dans l'ordre" },
    {
      type: "list",
      ordered: true,
      items: [
        "**Est-ce que vous faites ce dont j'ai besoin?** Freins, pneus, entretien, diagnostic, marques servies. Une liste claire vaut mieux qu'un texte vague.",
        "**Êtes-vous près de moi?** L'adresse, une carte et les villes desservies, visibles sans chercher.",
        "**Êtes-vous ouverts?** Les heures, à jour, y compris les fériés et les changements de saison.",
        "**Comment je vous joins?** Un bouton pour appeler, en haut de la page, sur le téléphone.",
        "**Est-ce que je peux vous faire confiance?** Des avis, de vraies photos de l'atelier et de l'équipe, depuis combien de temps vous êtes là.",
      ],
    },
    {
      type: "paragraph",
      text: "Si ces cinq réponses sont sur la première page et lisibles sur un téléphone, votre site fait déjà mieux que la plupart.",
    },
    { type: "heading", level: 2, id: "la-saison-des-pneus", text: "La saison des pneus" },
    {
      type: "paragraph",
      text: "Au Québec, les pneus d'hiver sont obligatoires du 1er décembre au 15 mars, et tout le monde appelle en même temps à l'automne. Si vous faites la pose ou l'entreposage, dites-le clairement sur le site et mettez à jour la page chaque saison : comment prendre rendez-vous, et si vous entreposez les pneus.",
    },
    { type: "heading", level: 2, id: "le-rendez-vous-en-ligne", text: "Le rendez-vous en ligne : utile, pas obligatoire" },
    {
      type: "paragraph",
      text: "Une demande de rendez-vous en ligne aide les clients qui cherchent le soir, quand l'atelier est fermé. Mais un simple formulaire qui vous envoie la demande, suivi d'un rappel, suffit souvent. Un vrai système de réservation relié à votre horaire est un projet plus gros, à considérer quand le volume le justifie.",
    },
    {
      type: "callout",
      tone: "win",
      title: "Ce qui fait la différence",
      text: "Montrer votre travail. Dans GarageOps, le rapport d'inspection envoyé au client rend une recommandation compréhensible : il voit ce que le technicien a vu. Sur votre site, de vraies photos de votre atelier font le même travail : elles prouvent que vous existez et que vous êtes sérieux.",
    },
    { type: "heading", level: 2, id: "ce-que-vous-pouvez-laisser", text: "Ce que vous pouvez laisser de côté" },
    {
      type: "list",
      items: [
        "Un blogue que personne n'aura le temps d'alimenter.",
        "Des photos de banque d'images de mécaniciens souriants.",
        "Une longue page d'histoire en haut du site. Gardez-la plus bas, ou sur une page à part.",
        "Des animations qui ralentissent la page sur un téléphone.",
      ],
    },
    { type: "heading", level: 2, id: "et-google", text: "Et Google, dans tout ça" },
    {
      type: "paragraph",
      text: "La plupart des clients trouvent un garage par la carte de Google. Votre fiche d'établissement compte autant que votre site, et les deux doivent dire la même chose. On explique comment la corriger dans [pourquoi votre entreprise n'apparaît pas sur Google Maps](/fr/blog/entreprise-absente-google-maps). Pour voir ce qu'on inclut dans un site d'atelier, consultez notre page [site web pour garage](/fr/services/site-web-garage).",
    },
  ],
  faq: [
    {
      question: "Mon garage a-t-il besoin d'un site s'il a déjà une fiche Google?",
      answer:
        "La fiche suffit pour être trouvé, mais le site permet d'expliquer vos services, vos marques et vos façons de faire. Les deux travaillent ensemble, et un site clair aide Google à faire confiance à votre fiche.",
    },
    {
      question: "Faut-il un système de réservation en ligne?",
      answer:
        "Pas au départ. Un formulaire de demande de rendez-vous suivi d'un rappel répond à la plupart des besoins. Un système relié à votre horaire vaut la peine quand le volume de demandes le justifie.",
    },
    {
      question: "Que mettre en haut de la page d'accueil?",
      answer:
        "Ce que vous réparez, où vous êtes, vos heures et un bouton pour appeler. Tout le reste peut venir plus bas.",
    },
  ],
  related: ["entreprise-absente-google-maps", "combien-coute-un-site-web-quebec"],
};
