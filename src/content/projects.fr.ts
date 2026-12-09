import type { Project } from "@/content/projects";

/**
 * French case studies.
 *
 * Mirrors `projects.ts` exactly: same slugs, same covers, same gallery sources
 * and frames, same metric values. Only prose differs. The slug is the join key
 * between the two locales, so it must never be translated — `/fr/projects/members`
 * and `/projects/members` are the same page in two languages, and hreflang says so.
 */
export const projectsFr: Project[] = [
  {
    slug: "members",
    title: "Members — SaaS de gestion de club",
    name: "Members",
    client: "Phiro Technologies",
    year: "2025",
    category: "SaaS",
    role: "Design produit, ingénierie full-stack, infrastructure. Conçu à l'interne avec un ingénieur externe",
    summary:
      "Le SaaS de Phiro pour les clubs d'arts martiaux et de sport : membres, paiements, horaire, présences et boutique au comptoir, dans un seul système.",
    intro:
      "Les clubs de combat et de sport fonctionnent avec un assemblage de tableurs, de terminaux de paiement et de feuilles de présence. Members réunit tout le volet administratif : abonnements, paiements Stripe, horaire des cours, présences et l'équipement vendu au comptoir. La première version est terminée et roule en bêta fermée avec des clubs partenaires.",
    cover: "/work/members-hero.webp",
    stack: [
      "Next.js",
      "TypeScript",
      ".NET 8",
      "Dapper",
      "SQL Server",
      "Stripe",
      "Firebase Auth",
      "Azure",
    ],
    challenge: {
      heading: "Le défi",
      body: [
        "Les clubs avec qui on a travaillé utilisaient trois ou quatre outils qui ne se parlaient pas. Le statut des abonnements était à un endroit, les paiements à un autre, et les présences dans un cartable à l'accueil. Quelqu'un réconciliait le tout à la main le dimanche.",
        "La contrainte la plus difficile était le multi-locataire. Un seul déploiement doit servir plusieurs clubs avec une isolation stricte des données, une facturation et une image propres à chaque club, sans l'entretien client par client qui tue tranquillement les petits SaaS.",
      ],
    },
    approach: {
      heading: "Ce qu'on a construit",
      body: [
        "Une API .NET en architecture propre, avec une couche de dépôts sur Dapper. Aucun ORM, volontairement : chaque requête sur le schéma par locataire reste explicite et facile à relire. Le locataire est résolu une seule fois, à l'entrée de la requête, et toutes les requêtes en aval en héritent.",
        "Stripe gère les abonnements, et les webhooks pilotent le statut du membre pour que le paiement et l'accès ne puissent jamais se contredire. Un paiement échoué est relancé automatiquement et le membre reçoit un rappel. Autour de ça : l'horaire avec instructeurs et salles, les ceintures et grades, un point de vente avec TPS et TVQ, les présences par code QR ou code-barres et un portail membre, en français et en anglais.",
      ],
    },
    outcome: {
      heading: "Où en est le projet",
      body: [
        "Le MVP est terminé et en bêta fermée avec les propriétaires de clubs partenaires. La présence se prend d'un scan plutôt que dans un cartable, et le tableau de bord montre les revenus du mois et les cours du jour sur un seul écran.",
      ],
    },
    gallery: [
      { src: "/work/members-hero.webp", alt: "Tableau de bord du propriétaire dans Members", frame: "safari" },
      { src: "/work/members-fiche.webp", alt: "Fiche d'un membre avec assiduité et abonnement", frame: "safari" },
      { src: "/work/members-portal-checkin.webp", alt: "Carte de membre dans le portail Members", frame: "iphone" },
      { src: "/work/members-paiements.webp", alt: "Modes de paiement et historique d'un membre", frame: "safari" },
    ],
    status: "beta",
    featured: true,
  },
  {
    slug: "garageops",
    title: "GarageOps — SaaS de gestion de garage",
    name: "GarageOps",
    client: "G-Solpro",
    year: "2025",
    category: "SaaS",
    role: "Ingénierie full-stack, application web et mobile",
    summary:
      "Une plateforme complète pour les ateliers mécaniques : inspections numériques, rendez-vous, fiches véhicule et application mobile pour les techniciens.",
    intro:
      "GarageOps gère tout le volet service d'un atelier mécanique. Le technicien inspecte le véhicule, pneus compris, depuis son téléphone, le client reçoit le rapport par texto, et l'atelier garde l'historique, le plan d'entretien et les rendez-vous de chaque véhicule dans un seul système. Conçu pour G-Solpro, l'entreprise derrière OCH Planner.",
    cover: "/work/garageops-dashboard.webp",
    stack: ["Next.js", ".NET", "Flutter", "Azure"],
    challenge: {
      heading: "Le défi",
      body: [
        "Un atelier vend du travail en l'expliquant. Quand le client ne voit pas la plaquette usée ou le pneu fissuré, la recommandation ressemble à de la vente forcée et elle est refusée.",
        "Le système est utilisé par les techniciens dans la baie et les conseillers au comptoir, souvent en même temps. L'atelier et le bureau doivent donc voir le même véhicule en temps réel.",
      ],
    },
    approach: {
      heading: "Ce qu'on a construit",
      body: [
        "Une application web pour le bureau : tableau de bord en temps réel, fiches véhicule complètes, formulaires d'inspection personnalisables en français et en anglais, plans d'entretien par marque et modèle, demandes de rendez-vous et rôles d'usagers.",
        "Une application mobile pour que les techniciens fassent leurs inspections et leur punch, et une application client avec connexion par numéro de téléphone. Les rapports partent par texto ou courriel et s'ouvrent sur une page publique, sans compte.",
      ],
    },
    outcome: {
      heading: "Le résultat",
      body: [
        "Les ateliers gèrent leurs inspections, leurs rendez-vous et le suivi client dans une seule plateforme, au bureau comme dans la baie.",
      ],
    },
    gallery: [
      { src: "/work/garageops-report.webp", alt: "Rapport d'inspection GarageOps avec score santé", frame: "safari" },
      { src: "/work/garageops-visit.webp", alt: "Page de visite GarageOps avec inspection et plan d'entretien", frame: "safari" },
      { src: "/work/garageops-mobile.webp", alt: "Application technicien GarageOps qui lit une étiquette VIN", frame: "iphone" },
    ],
    status: "live",
    featured: true,
  },
  {
    slug: "och-planner",
    title: "OCH Planner — Boutique en ligne d'imprimantes d'étiquettes pour garages",
    name: "OCH Planner",
    client: "G Solpro",
    year: "2024",
    category: "E-commerce",
    role: "Design, développement WordPress et WooCommerce",
    summary:
      "La boutique en ligne où les garages commandent les imprimantes d'étiquettes de rappel d'entretien OCH Planner, les étiquettes et le logiciel.",
    intro:
      "OCH Planner vend les étiquettes de rappel que les mécaniciens collent dans le pare-brise après un changement d'huile, avec les imprimantes thermiques et le logiciel qui les impriment. On a construit la boutique où les garages commandent : imprimantes, étiquettes, encre et licences, en français et en anglais.",
    cover: "/work/och-planner-store.webp",
    stack: ["WordPress", "WooCommerce", "PHP"],
    challenge: {
      heading: "Le défi",
      body: [
        "Le catalogue a l'air simple, mais il ne l'est pas. Un garage doit choisir entre une imprimante autonome, un système multi-usagers en réseau ou le logiciel seul avec sa propre imprimante, et chaque choix change les étiquettes et le soutien dont il a besoin.",
        "L'équipe voulait aussi gérer la boutique elle-même : ajouter des produits, changer les prix et publier des articles sans appeler un développeur.",
      ],
    },
    approach: {
      heading: "Ce qu'on a construit",
      body: [
        "Une boutique WooCommerce organisée autour de ces trois configurations, avec des fiches produit qui disent clairement ce qui est inclus, quelles imprimantes le logiciel supporte et ce que coûte le soutien après la première année.",
        "Tout est dans un WordPress standard, donc le contenu appartient au client.",
      ],
    },
    outcome: {
      heading: "Le résultat",
      body: [
        "La boutique est en ligne et le client continue de l'enrichir lui-même depuis le lancement, ce qui était justement le but de la bâtir sur WooCommerce.",
      ],
    },
    gallery: [],
    status: "live",
    liveUrl: "https://ochplanner.com/",
    featured: true,
  },
  {
    slug: "soudure-flf",
    title: "Soudure FLF — Soudure industrielle",
    name: "Soudure FLF",
    client: "Soudure FLF",
    year: "2024",
    category: "Website",
    role: "Design, développement WebGL, intégration WordPress",
    summary:
      "Le site d'un fabricant où les produits s'explorent en modèles 3D interactifs plutôt qu'en photos.",
    intro:
      "La fabrication industrielle est un métier concret qu'on vendait avec des photos de catalogue. On a refait le site de Soudure FLF autour de modèles Three.js interactifs, pour qu'un client potentiel puisse faire tourner une pièce et la comprendre avant même d'appeler.",
    cover: "/work/soudure-launch.webp",
    coverCaption: "Tel que livré. Capture de la Wayback Machine, novembre 2024.",
    stack: ["WordPress", "Three.js", "JavaScript", "PHP", "SCSS"],
    challenge: {
      heading: "Le défi",
      body: [
        "Une photo aplatit un assemblage soudé au point de le rendre illisible. L'équipe de vente répondait aux mêmes questions de géométrie à chaque appel.",
        "Le site devait aussi rester modifiable par une équipe non technique et se charger correctement sur des connexions lentes, deux objectifs qui vont directement à l'encontre de la 3D.",
      ],
    },
    approach: {
      heading: "Ce qu'on a construit",
      body: [
        "Des modèles compressés en Draco qui se chargent derrière une image fixe : la page est lisible tout de suite et devient interactive un instant plus tard. Sur une connexion lente ou avec les animations réduites, l'image fixe reste simplement en place.",
        "Tout le reste est resté dans WordPress, donc l'équipe modifiait les textes et les produits comme avant.",
      ],
    },
    outcome: {
      heading: "Le résultat",
      body: [
        "Les clients potentiels pouvaient faire tourner une pièce et en lire la géométrie avant d'appeler, au lieu de demander à l'équipe de vente de la décrire. L'entreprise a depuis un nouveau site, fait par une autre équipe.",
      ],
    },
    gallery: [
      { src: "/work/soudure-launch-mobile.webp", alt: "Accueil de Soudure FLF sur téléphone, tel que livré", frame: "iphone" },
    ],
    status: "redesigned",
    featured: true,
  },
  {
    slug: "coach-fitness",
    title: "Team OT13 — Entraînement privé",
    name: "Team OT13",
    client: "Team OT13",
    year: "2023",
    category: "Website",
    role: "Design, intégration WordPress, SEO",
    summary:
      "Un site pensé pour la conversion, pour un entraîneur privé, avec un seul objectif : des consultations réservées.",
    intro:
      "Le site d'un entraîneur privé a une seule job. On a retiré tout ce qui n'amenait pas le visiteur vers une consultation, puis on a rendu ce chemin rapide et évident sur téléphone.",
    cover: "/work/ot13-site.webp",
    stack: ["WordPress", "PHP", "Tailwind CSS", "Google Analytics"],
    challenge: {
      heading: "Le défi",
      body: [
        "L'ancien site était une brochure : beaucoup de pages, aucun chemin. Les visiteurs arrivaient, lisaient et repartaient sans prochaine étape.",
        "Presque tout le trafic était mobile et local, donc la performance mobile et la visibilité en recherche locale comptaient bien plus que le fini sur ordinateur.",
      ],
    },
    approach: {
      heading: "Ce qu'on a construit",
      body: [
        "Un site court, des services et forfaits à l'histoire du coach, où chaque page se termine sur la même action et où le bouton de réservation reste à portée de main au lieu d'être enfoui en bas.",
        "Les bases du SEO local : données structurées, pages par emplacement, images compressées, et un site qui performe sur mobile sans plugin de cache pour le soutenir.",
      ],
    },
    outcome: {
      heading: "Le résultat",
      body: [
        "Chaque page mène à une seule action, réserver une consultation, et cette action reste à portée de pouce du premier écran au dernier.",
      ],
    },
    gallery: [
      { src: "/work/ot13-mobile.webp", alt: "Accueil de Team OT13 sur téléphone", frame: "iphone" },
    ],
    status: "live",
    liveUrl: "https://teamot13.com/",
  },
  {
    slug: "cn-mustang",
    title: "Club de Natation Mustang",
    name: "CN Mustang",
    client: "Club de Natation Mustang",
    year: "2023",
    category: "Website",
    role: "Développeur principal, maintenance continue",
    summary:
      "Le site public et le centre d'information d'un club de natation, entretenu saison après saison.",
    intro:
      "Un club de natation compétitif publie sans arrêt, des horaires et résultats aux périodes d'inscription, pour des parents qui veulent la réponse en dix secondes sur leur téléphone au bord de la piscine. On a refait le site en fonction de ça.",
    cover: "/CNMustang.png",
    coverCaption: "Tel que livré. Le club a depuis un nouveau site, fait par une autre équipe.",
    stack: ["WordPress", "PHP", "JavaScript", "SCSS"],
    challenge: {
      heading: "Le défi",
      body: [
        "L'information de la saison était éparpillée entre des PDF, des publications Facebook et des courriels. Les parents posaient les mêmes questions aux bénévoles chaque semaine parce qu'il n'y avait aucun endroit fiable où regarder.",
        "Le site est entretenu par des bénévoles, pas des éditeurs web, donc tout ce qui demandait de l'aisance technique allait se dégrader en une saison.",
      ],
    },
    approach: {
      heading: "Ce qu'on a construit",
      body: [
        "Un modèle de contenu structuré pour les groupes, compétitions, événements, résultats, statistiques et nouvelles, pour que mettre la saison à jour veuille dire remplir des champs plutôt que modifier la mise en page.",
        "Une structure pensée mobile d'abord autour des questions que les parents posent vraiment, et une maintenance technique continue pour que le club n'ait jamais à penser aux mises à jour ou à la sécurité.",
      ],
    },
    outcome: {
      heading: "Le résultat",
      body: [
        "Les parents trouvaient les horaires, les résultats et les dates d'inscription au même endroit, et les bénévoles mettaient la saison à jour en remplissant des champs plutôt qu'en modifiant des mises en page.",
      ],
    },
    gallery: [],
    status: "redesigned",
    featured: true,
  },
];
