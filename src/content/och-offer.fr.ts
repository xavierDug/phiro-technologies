import type { OchOfferContent } from "@/content/och-offer";

/** Copie française pour `/fr/och-planner`. Les prix viennent de `OCH_PRICES`. */
export const ochOfferFr: OchOfferContent = {
  meta: {
    title: "Sites web pour les garages OCH Planner",
    description:
      "Un site professionnel pour votre garage, conçu pour vous. Prix partenaires OCH Planner à partir de {essential}, hébergement {hosting}/mois, en ligne en environ une semaine.",
  },
  lockupLabel: "Offre partenaire OCH Planner, réalisée par Phiro",
  hero: {
    eyebrow: "Offre partenaire OCH Planner · pour les garages",
    title: "Un site web qui garde votre garage",
    accent: "occupé",
    lead: "On le conçoit, on le bâtit et on l’héberge pour vous, à prix partenaires fixes. En ligne en environ une semaine.",
    primary: "Obtenir mon site",
    secondary: "Voir un vrai site de garage",
    factsLabel: "En bref",
    facts: [
      { label: "À partir de", value: "{essential}" },
      { label: "En ligne en", value: "~1 semaine" },
      { label: "Hébergement", value: "{hosting}/mois" },
    ],
  },
  demo: {
    label: "Démo réalisée par Phiro",
    name: "Mécanique Dufresne, Granby",
    browse: "Parcourir la démo",
    alt: "Page d’accueil du site démo de Mécanique Dufresne : bandeau sombre, bouton d’appel, heures d’ouverture et note Google",
    notes: [
      { title: "Vos clients appellent en un geste", body: "Votre numéro est un bouton, partout." },
      { title: "Ouvert? Ils le voient en premier", body: "Personne ne se déplace pour une porte fermée." },
      { title: "Vos étoiles Google, bien en vue", body: "La confiance avant même de défiler." },
      { title: "Trouvé sur Google Maps", body: "Vos services écrits comme les gens les cherchent." },
    ],
  },
  pricing: {
    eyebrow: "Prix",
    title: "Deux forfaits. Un prix",
    accent: "fixe",
    description:
      "Prix fixes pour les garages OCH Planner, en dollars canadiens avant taxes. Vous voyez le coût complet avant de remplir quoi que ce soit.",
    tiers: [
      {
        id: "essential",
        name: "Essentiel",
        blurb: "Pour un garage qui doit exister en ligne, comme il faut.",
        features: [
          "Site d’une page, pensé d’abord pour le cellulaire",
          "Services, heures, adresse et carte",
          "Appel et itinéraire en un geste",
          "Configuré pour être trouvé sur Google",
          "Une ronde de révisions",
        ],
        cta: "Commencer avec Essentiel",
      },
      {
        id: "complete",
        name: "Complet",
        blurb: "Pour un garage qui veut être trouvé et recevoir des rendez-vous.",
        tag: "Comme la démo",
        features: [
          "Tout ce qu’offre Essentiel",
          "Jusqu’à 5 pages : services, équipe, remorquage, contact",
          "Formulaire de soumission et de rendez-vous",
          "Galerie photo de votre garage et de vos travaux",
          "Référencement pour tout votre secteur",
          "Livraison prioritaire",
        ],
        cta: "Commencer avec Complet",
      },
    ],
    custom: {
      title: "Plusieurs succursales, ou un projet plus complexe?",
      body: "Systèmes de réservation, intégrations, plusieurs marques. Ce n’est pas un forfait : on en établit la portée avec vous lors d’un appel.",
      cta: "Nous écrire",
    },
    terms: [
      {
        label: "Une seule fois",
        value: "Conception, réalisation, mise en ligne",
        body: "Tout ce que comprend votre forfait, plus une ronde de révisions sur le vrai site.",
      },
      {
        label: "Chaque mois",
        value: "{hosting}",
        body: "Hébergement, SSL, domaine, surveillance et mises à jour de sécurité. Annulable en tout temps.",
      },
      {
        label: "Changements plus tard",
        value: "{revision} la ronde",
        body: "Prix fixe, confirmé avant de commencer. Aucune facturation à l’heure.",
      },
    ],
  },
  mobile: {
    eyebrow: "Mobile d’abord",
    title: "Pensé pour le téléphone dans leur",
    accent: "poche",
    lead: "Quelqu’un qui cherche un garage est souvent à côté de son auto. On conçoit cet écran en premier.",
    screens: [
      "Site démo d’un garage sur téléphone : formulaire de demande de rendez-vous",
      "Site démo d’un garage sur téléphone : bouton d’appel et heures d’ouverture",
      "Site démo d’un garage sur téléphone : l’équipe",
    ],
  },
  process: {
    eyebrow: "Démarche",
    title: "Quatre étapes. Environ une",
    accent: "semaine",
    steps: [
      { title: "Parlez-nous de votre garage", body: "Un court formulaire, depuis votre cellulaire. Services, heures, coordonnées. Cinq minutes." },
      { title: "On prépare le site", body: "Notre outil crée rapidement une première version. Une personne relit chaque ligne avant que vous la voyiez." },
      { title: "Vous révisez la vraie version", body: "Un site fonctionnel, pas une maquette. Dites-nous quoi changer; une ronde est incluse." },
      { title: "Vous êtes en ligne", body: "Domaine, hébergement et configuration sont à notre charge. Vous recevez un lien à partager à vos clients." },
    ],
    visual: {
      form: "Votre garage",
      draft: "Première version",
      checks: ["Services et heures remplis", "Chaque ligne relue par une personne"],
      review: "Vos notes",
      notes: ["Ajouter le remorquage au menu", "Ouvert le samedi aussi"],
      live: "En ligne",
      url: "votregarage.ca",
    },
  },
  start: {
    eyebrow: "Commencer",
    title: "Parlez-nous de votre",
    accent: "garage",
    lead: "Deux minutes. Aucun paiement maintenant. On vous répond en un jour ouvrable avec la suite et ce qu’il nous manque.",
    talk: "Vous préférez parler?",
    or: "ou",
    form: {
      packageLegend: "Forfait",
      business: "Nom du garage",
      businessPlaceholder: "Garage Tremblay",
      name: "Votre nom",
      email: "Courriel",
      emailPlaceholder: "vous@votregarage.com",
      phone: "Téléphone",
      phonePlaceholder: "514 555-0134",
      note: "Autre chose à savoir?",
      notePlaceholder: "Votre site actuel, vos photos, une échéance…",
      optional: "facultatif",
      submit: "Envoyer mes coordonnées",
      sending: "Envoi…",
      footnote: "Réponse en un jour ouvrable · aucun paiement maintenant",
      successTitle: "C’est reçu.",
      successBody: "On vous revient en un jour ouvrable avec la prochaine étape. Rien d’autre à faire pour l’instant.",
      errors: {
        businessName: "Indiquez le nom de votre garage.",
        contactName: "Dites-nous à qui nous parlons.",
        email: "Il nous faut un courriel pour vous répondre.",
        phone: "Il nous faut un numéro de téléphone avec l’indicatif régional.",
        tier: "Choisissez un forfait.",
        note: "Merci de faire plus court.",
        server: "Un problème est survenu de notre côté. Appelez-nous ou écrivez-nous plutôt.",
        network: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
      },
    },
  },
  faq: {
    eyebrow: "Questions",
    title: "Vos questions,",
    accent: "d’abord",
    items: [
      {
        question: "Dois-je déjà avoir un nom de domaine?",
        answer: "Non. Si vous en avez un, on le relie au nouveau site. Sinon, on en enregistre un à votre nom et on le configure pendant la réalisation.",
      },
      {
        question: "Combien de temps ça prend, vraiment?",
        answer: "La plupart des garages sont en ligne moins d’une semaine après nous avoir envoyé leurs informations. Ce qui ralentit, c’est surtout l’attente des photos.",
      },
      {
        question: "Qu’est-ce que je dois fournir?",
        answer: "Le nom du garage, vos services, vos heures, vos coordonnées et les photos que vous avez déjà. Rien de technique.",
      },
      {
        question: "Et si je n’aime pas le résultat?",
        answer: "Vous avez une ronde complète de révisions sur le vrai site, et on corrige ce qui ne va pas. Ensuite, chaque ronde de changements coûte {revision}, prix confirmé avant de commencer.",
      },
      {
        question: "Quel est le rôle d’OCH Planner?",
        answer: "Phiro conçoit le logiciel d’OCH Planner. Cette offre permet aux garages OCH Planner d’obtenir un site web de la même équipe, à prix partenaires fixes.",
      },
      {
        question: "Qui réalise le site?",
        answer: "Phiro, un studio web montréalais. De vraies personnes, la même équipe qui vous répondra après l’envoi du formulaire.",
      },
    ],
  },
  closing: {
    title: "Votre téléphone",
    accent: "sonne",
    cta: "Obtenir mon site",
    note: "À partir de {essential} · offre partenaire OCH Planner",
    builtBy: "Réalisé par Phiro, Montréal",
  },
};
