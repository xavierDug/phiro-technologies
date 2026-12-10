import type { ServicesContent } from "@/content/services";

/**
 * Copie française des pages de services. Langue principale : ces pages visent
 * les recherches faites en français à Montréal, sur la Rive-Sud, à Laval et
 * sur la Rive-Nord. Les prix viennent de `OFFER_PRICES` via les jetons `{…}`.
 */
export const servicesFr: ServicesContent = {
  chrome: {
    hub: {
      meta: {
        title: "Services",
        description:
          "Création et refonte de sites web, référencement et applications web sur mesure pour les entreprises de Montréal, de la Rive-Sud, de Laval et de la Rive-Nord.",
      },
      eyebrow: "Services",
      title: "Ce qu'on fait, et pour",
      accent: "qui",
      lead: "Des sites web clairs et rapides pour les entreprises d'ici, et les applications derrière quand un site ne suffit plus.",
      servicesLabel: "Services",
      industriesLabel: "Secteurs où on a déjà livré",
      industriesNote: "Deux exemples, pas une limite. On travaille avec des entreprises de tous les secteurs.",
      industriesNoteLink: "Parlez-nous du vôtre",
      areaLabel: "Où nous travaillons",
      areas: ["Montréal", "Rive-Sud", "Laval", "Rive-Nord"],
    },
    book: "Réserver 15 minutes",
    seePricing: "Voir les prix",
    breadcrumbHome: "Accueil",
    breadcrumbServices: "Services",
    relatedTitle: "À lire aussi",
    guideLabel: "Du blogue",
    learnMore: "En savoir plus",
    seeCaseStudy: "Voir l'étude de cas",
    glanceLabel: "En bref",
    workLabel: "Réalisation",
  },
  pages: {
    "website-design": {
      key: "website-design",
      kind: "service",
      name: "Création de site web",
      meta: {
        title: "Création de site web à Montréal",
        description:
          "Création de sites web pour PME à Montréal, Rive-Sud, Laval et Rive-Nord. Prix fixe à partir de {essential}, en ligne en environ 5 jours ouvrables.",
      },
      hero: {
        eyebrow: "Création de site web · Montréal",
        title: "Un site qui fait sonner le",
        accent: "téléphone",
        lead: "Un site rapide et clair, pensé autour de la seule action qui compte pour vous : un appel, une demande de soumission ou une réservation.",
        glance: ["À partir de **{essential}**", "En ligne en **~5 jours ouvrables**", "Prix **fixe**"],
      },
      illustration: "hero-website",
      includes: {
        eyebrow: "Inclus",
        title: "Tout ce qu'il faut pour être",
        accent: "trouvé",
        items: [
          { title: "Pensé pour le mobile", body: "La plupart de vos visiteurs arrivent sur un téléphone. Le site est conçu pour eux d'abord." },
          { title: "Une action claire", body: "Appeler, écrire ou réserver : chaque page mène au même bouton, toujours à portée de pouce." },
          { title: "Rapide dès le départ", body: "Pas de thème lourd ni d'extensions empilées. Les pages s'affichent vite, même sur une connexion moyenne." },
          { title: "Référencement local de base", body: "Titres, descriptions et données structurées en place pour que Google comprenne qui vous êtes et où vous êtes." },
          { title: "Votre domaine, à votre nom", body: "Nous connectons votre domaine ou vous aidons à en enregistrer un. Il reste le vôtre." },
          { title: "En français, en anglais ou les deux", body: "Version bilingue offerte en option, avec les bonnes balises pour que chaque langue se classe." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "Des sites que nous avons livrés", projects: ["coach-fitness", "soudure-flf", "cn-mustang"] },
      faq: [
        {
          question: "Combien coûte un site web?",
          answer:
            "Nos forfaits commencent à {essential} pour une page soignée et à {standard} pour un site de cinq pages, avant taxes. L'hébergement est de {hosting} par mois. Un projet avec réservation, boutique ou comptes clients se fait sur devis.",
        },
        {
          question: "Combien de temps avant que le site soit en ligne?",
          answer:
            "Environ 5 jours ouvrables pour Essentiel et 2 semaines pour Standard, à partir du moment où nous avons vos textes et vos photos.",
        },
        {
          question: "Est-ce que je pourrai modifier mon site moi-même?",
          answer:
            "Pour les petits changements comme les heures, les prix ou une photo, le forfait Entretien inclut une heure de modifications par mois. Si vous préférez tout gérer vous-même, dites-le-nous dès l'appel et nous en tiendrons compte.",
        },
        {
          question: "Travaillez-vous seulement à Montréal?",
          answer:
            "Nous travaillons surtout avec des entreprises de Montréal, de la Rive-Sud, de Laval et de la Rive-Nord. Tout se fait très bien à distance, par téléphone et par courriel.",
        },
      ],
      related: ["website-redesign", "seo", "garages"],
    },

    "website-redesign": {
      key: "website-redesign",
      kind: "service",
      name: "Refonte de site web",
      meta: {
        title: "Refonte de site web à Montréal",
        description:
          "Refonte de site web pour PME : un site plus rapide, plus clair et pensé pour le mobile, sans perdre ce que Google connaît déjà. À partir de {essential}.",
      },
      hero: {
        eyebrow: "Refonte de site web",
        title: "Votre site a vieilli. Pas votre",
        accent: "entreprise",
        lead: "On garde ce qui fonctionne, on retire ce qui nuit, et on reconstruit un site rapide qui donne envie d'appeler. Sans perdre les pages que Google connaît déjà.",
        glance: ["À partir de **{essential}**", "Vos adresses **conservées**", "Prix **fixe**"],
      },
      illustration: "hero-redesign",
      includes: {
        eyebrow: "Inclus",
        title: "Une refonte sans perdre ce que vous avez",
        accent: "gagné",
        items: [
          { title: "Un regard sur l'existant", body: "Avant de toucher à quoi que ce soit, nous regardons ce que votre site fait bien et ce qui fait fuir les visiteurs." },
          { title: "Redirections en place", body: "Chaque ancienne adresse importante pointe vers sa nouvelle page, pour ne pas repartir à zéro dans Google." },
          { title: "Contenu repris et resserré", body: "Nous reprenons vos textes et vos photos, et nous coupons ce qui ne sert pas le visiteur." },
          { title: "Pensé pour le mobile", body: "La refonte part du téléphone, là où se trouvent la plupart de vos visiteurs." },
          { title: "Plus rapide", body: "Un site léger, sans extensions empilées, qui s'affiche vite même sur une connexion moyenne." },
          { title: "Mise en ligne sans coupure", body: "L'ancien site reste en ligne jusqu'au moment de basculer le domaine vers le nouveau." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "Des sites que nous avons livrés", projects: ["soudure-flf", "coach-fitness", "cn-mustang"] },
      faq: [
        {
          question: "Vais-je perdre mon classement dans Google?",
          answer:
            "Une refonte bien faite ne devrait pas vous faire perdre de terrain. Nous redirigeons les anciennes adresses vers les nouvelles et gardons vos pages qui se classent déjà. C'est souvent là que les refontes ratent.",
        },
        {
          question: "Pouvez-vous reprendre mes textes actuels?",
          answer:
            "Oui. Nous partons de votre contenu actuel, nous le resserrons et nous vous indiquons ce qui manque. Vous approuvez tout avant la mise en ligne.",
        },
        {
          question: "Mon site est sur Wix, Squarespace ou WordPress. Est-ce un problème?",
          answer:
            "Non. Nous reprenons le contenu, peu importe la plateforme, et nous gérons le changement de domaine pour que la bascule se fasse sans coupure.",
        },
        {
          question: "Combien coûte une refonte?",
          answer:
            "Les mêmes forfaits qu'un nouveau site : à partir de {essential} pour une page et de {standard} pour jusqu'à cinq pages, avant taxes. Un gros site ou des fonctions particulières se font sur devis.",
        },
      ],
      related: ["website-design", "seo", "gyms"],
    },

    seo: {
      key: "seo",
      kind: "service",
      name: "Référencement et performance",
      meta: {
        title: "Référencement SEO et performance web à Montréal",
        description:
          "Référencement technique, vitesse et SEO local pour les PME de Montréal et des environs : audit, corrections et suivi, sans promesse de première place.",
      },
      hero: {
        eyebrow: "Référencement et performance",
        title: "Être trouvé avant vos",
        accent: "concurrents",
        lead: "La plupart des sites ne se classent pas pour des raisons techniques simples : pages lentes, titres vagues, Google qui ne sait pas où vous êtes. Nous trouvons ces problèmes et nous les réglons.",
        glance: ["Audit **avant** les travaux", "Corrections **mesurables**", "Aucune **promesse de 1re place**"],
      },
      illustration: "hero-seo",
      includes: {
        eyebrow: "Ce qu'on fait",
        title: "Les causes, pas les",
        accent: "astuces",
        items: [
          { title: "Audit technique", body: "Pages indexées ou non, doublons, redirections, titres et descriptions : nous dressons la liste de ce qui bloque." },
          { title: "Vitesse", body: "Images, polices et scripts : nous allégeons ce qui ralentit l'affichage sur mobile." },
          { title: "Données structurées", body: "Nous décrivons votre entreprise à Google dans son format : nom, adresse, heures, services." },
          { title: "SEO local", body: "Votre fiche Google, votre site et vos répertoires doivent dire exactement la même chose. Nous les alignons." },
          { title: "Pages qui répondent", body: "Une page par service important, écrite pour la question que vos clients tapent vraiment." },
          { title: "Suivi", body: "Nous branchons Google Search Console pour voir ce qui change, recherche par recherche." },
        ],
      },
      pricing: {
        mode: "quoted",
        eyebrow: "Prix",
        title: "Un audit d'abord, un prix",
        accent: "ensuite",
        description:
          "Chaque site part d'un point différent. Nous commençons par regarder le vôtre, puis nous vous proposons un prix fixe pour les corrections.",
        points: [
          "Appel de 15 minutes, sans engagement",
          "Prix fixe pour les corrections, avant de commencer",
          "Travaux ponctuels à {hourly} l'heure",
        ],
      },
      steps: {
        eyebrow: "Démarche",
        title: "Du diagnostic au",
        accent: "suivi",
        description: "Rien n'est modifié sur votre site sans votre accord.",
        steps: [
          { title: "Audit", body: "Nous analysons votre site, votre fiche Google et vos concurrents directs, puis nous vous montrons ce qui bloque." },
          { title: "Corrections", body: "Nous réglons les problèmes par ordre d'impact, en commençant par ceux qui empêchent Google de bien lire votre site." },
          { title: "Suivi", body: "Nous suivons les recherches et les pages dans Search Console, et nous ajustons au besoin." },
        ],
      },
      proof: { title: "Des sites que nous avons construits", projects: ["coach-fitness", "soudure-flf"] },
      faq: [
        {
          question: "Pouvez-vous me garantir la première place dans Google?",
          answer:
            "Non, et méfiez-vous de quiconque le promet. Personne ne contrôle Google. Ce que nous garantissons, c'est un site que Google peut lire correctement, rapide et qui répond clairement aux recherches de vos clients.",
        },
        {
          question: "Combien de temps avant de voir des résultats?",
          answer:
            "Les corrections techniques sont souvent prises en compte en quelques semaines, une fois que Google repasse sur votre site. Le classement pour des recherches concurrentielles prend généralement plus de temps.",
        },
        {
          question: "Est-ce que vous vous occupez de ma fiche Google?",
          answer:
            "Nous vérifions qu'elle est complète et cohérente avec votre site : nom, adresse, téléphone, heures et services. C'est la base du référencement local.",
        },
        {
          question: "Faut-il refaire mon site pour bien se classer?",
          answer:
            "Pas toujours. Beaucoup de problèmes se règlent sur le site existant. Si la plateforme elle-même vous retient, nous vous le dirons dès l'audit.",
        },
      ],
      related: ["website-redesign", "website-design", "web-apps"],
    },

    "web-apps": {
      key: "web-apps",
      kind: "service",
      name: "Applications web sur mesure",
      meta: {
        title: "Applications web sur mesure à Montréal",
        description:
          "Développement d'applications web sur mesure : réservations, portails clients, plateformes SaaS et applications mobiles, conçues et développées à Montréal.",
      },
      hero: {
        eyebrow: "Applications web sur mesure",
        title: "Quand un site ne suffit",
        accent: "plus",
        lead: "Réservations, portails clients, tableaux de bord, application mobile : le logiciel qui remplace le chiffrier et les allers-retours par courriel sur lesquels votre entreprise repose.",
        glance: ["Web **et** mobile", "Architecture **propre**", "Sur **devis**"],
      },
      illustration: "hero-app",
      includes: {
        eyebrow: "Ce qu'on construit",
        title: "Du logiciel qui tient la",
        accent: "route",
        items: [
          { title: "Applications web", body: "Tableaux de bord, portails clients, prises de rendez-vous et outils internes, accessibles de partout." },
          { title: "Applications mobiles", body: "Une application pour vos employés sur le terrain ou pour vos clients, sur iOS et Android." },
          { title: "Paiements", body: "Abonnements, paiements en ligne et relances automatiques avec Stripe." },
          { title: "Plusieurs clients, une plateforme", body: "Une seule application qui sert plusieurs entreprises, chacune avec ses données bien séparées." },
          { title: "Bilingue", body: "Interfaces en français et en anglais, pour vos employés comme pour vos clients." },
          { title: "Maintenance", body: "Hébergement, mises à jour et améliorations après le lancement. Le projet ne s'arrête pas à la livraison." },
        ],
      },
      pricing: {
        mode: "quoted",
        eyebrow: "Prix",
        title: "Un devis clair avant de",
        accent: "commencer",
        description:
          "Chaque application est différente. Après un premier appel, nous vous remettons une portée écrite et un prix, découpés en étapes.",
        points: [
          "Appel de 15 minutes, sans engagement",
          "Portée écrite et prix avant de commencer",
          "Livraison par étapes, que vous approuvez",
        ],
      },
      steps: {
        eyebrow: "Démarche",
        title: "De l'idée à la",
        accent: "production",
        description: "Vous voyez le logiciel avancer à chaque étape, pas seulement à la fin.",
        steps: [
          { title: "Portée", body: "Nous partons de votre façon de travailler aujourd'hui et nous définissons ensemble la première version utile." },
          { title: "Construction", body: "Nous développons par étapes courtes, avec une version de test que vous pouvez essayer." },
          { title: "Lancement et suite", body: "Mise en production, formation de votre équipe, puis améliorations selon ce que l'usage révèle." },
        ],
      },
      proof: { title: "Des plateformes que nous avons construites", projects: ["garageops", "members"] },
      faq: [
        {
          question: "Combien coûte une application sur mesure?",
          answer:
            "Ça dépend surtout de la portée. Après un premier appel, nous vous remettons une portée écrite avec un prix par étape, pour que vous sachiez exactement ce que vous payez avant de commencer.",
        },
        {
          question: "Avec quelles technologies travaillez-vous?",
          answer:
            "Next.js et TypeScript pour le web, .NET pour le serveur, Flutter pour le mobile, Stripe pour les paiements, et Azure pour l'hébergement. Des outils éprouvés que d'autres développeurs peuvent reprendre.",
        },
        {
          question: "À qui appartient le code?",
          answer:
            "Les conditions sont précisées dans l'entente avant de commencer. Pour un projet sur mesure, l'objectif est que vous ne soyez jamais prisonnier de nous.",
        },
        {
          question: "Faites-vous aussi le site vitrine?",
          answer:
            "Oui. Nous concevons souvent le site public et l'application ensemble, pour que l'un mène naturellement à l'autre.",
        },
      ],
      related: ["garages", "gyms", "website-design"],
    },

    garages: {
      key: "garages",
      kind: "industry",
      name: "Site web pour garage",
      meta: {
        title: "Site web pour garage et atelier mécanique",
        description:
          "Sites web pour garages et ateliers mécaniques de Montréal, Rive-Sud et Laval : services, prix, demandes de rendez-vous et appel en un clic. À partir de {essential}.",
      },
      hero: {
        eyebrow: "Garages et ateliers mécaniques",
        title: "Des baies pleines, pas une boîte vocale",
        accent: "pleine",
        lead: "Vos clients cherchent un garage sur leur téléphone, souvent en panne. Un site clair qui montre vos services et prend la demande de rendez-vous, même quand vous êtes sous un véhicule.",
        glance: ["À partir de **{essential}**", "Demandes de **rendez-vous**", "Appel en **un clic**"],
      },
      illustration: "hero-garage",
      includes: {
        eyebrow: "Pour un garage",
        title: "Ce que vos clients cherchent",
        accent: "vraiment",
        items: [
          { title: "Vos services, clairement", body: "Changement d'huile, freins, pneus, inspection : chaque service avec ce qu'il comprend, et vos prix si vous voulez les afficher." },
          { title: "Demandes de rendez-vous", body: "Un formulaire court qui demande le véhicule, le service et un moment. La réservation en ligne complète est offerte sur devis." },
          { title: "Appel en un clic", body: "Le bouton pour appeler reste visible sur mobile. Pour une crevaison, personne ne remplit un formulaire." },
          { title: "Heures et emplacement", body: "Heures, adresse et itinéraire visibles d'un coup d'œil, cohérents avec votre fiche Google." },
          { title: "Pneus et saisons", body: "Une section facile à mettre à jour pour la pose de pneus d'hiver et d'été, quand les appels explosent." },
          { title: "Référencement local", body: "Pour apparaître quand quelqu'un cherche un garage dans votre secteur, pas à l'autre bout de la ville." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "Ce que nous avons construit pour l'automobile", projects: ["garageops", "och-planner"] },
      faq: [
        {
          question: "Pouvez-vous ajouter la prise de rendez-vous en ligne?",
          answer:
            "Oui. Les forfaits incluent un formulaire de demande de rendez-vous. Une vraie réservation en ligne, avec vos plages et vos baies, se fait dans le forfait Sur mesure.",
        },
        {
          question: "Avez-vous déjà travaillé avec des garages?",
          answer:
            "Oui. Nous avons développé GarageOps, une plateforme d'inspections et de rendez-vous pour ateliers mécaniques, et la boutique en ligne d'OCH Planner, qui vend des imprimantes d'étiquettes de rappel aux garages.",
        },
        {
          question: "Dois-je afficher mes prix?",
          answer:
            "C'est votre choix. Afficher un prix de départ pour les services courants rassure souvent les clients, mais le site fonctionne très bien sans.",
        },
        {
          question: "Combien coûte un site pour un garage?",
          answer:
            "Les mêmes forfaits fixes : à partir de {essential} pour une page et de {standard} pour jusqu'à cinq pages, avant taxes, plus l'hébergement à {hosting} par mois.",
        },
      ],
      related: ["website-design", "seo", "web-apps"],
    },

    gyms: {
      key: "gyms",
      kind: "industry",
      name: "Site web pour gym et entraîneur",
      meta: {
        title: "Site web pour gym, club et entraîneur privé",
        description:
          "Sites web pour gyms, clubs sportifs et entraîneurs privés à Montréal et environs : horaire, forfaits, essai gratuit et réservation de consultation. À partir de {essential}.",
      },
      hero: {
        eyebrow: "Gyms, clubs et entraîneurs",
        title: "Du visiteur curieux au premier",
        accent: "cours",
        lead: "Quelqu'un qui cherche un gym veut trois réponses : l'horaire, le prix et comment essayer. Un site qui les donne tout de suite, et qui mène à une inscription ou à une consultation.",
        glance: ["À partir de **{essential}**", "Horaire et **forfaits**", "Essai ou **consultation**"],
      },
      illustration: "hero-gym",
      includes: {
        eyebrow: "Pour un gym ou un entraîneur",
        title: "Ce qui fait passer à",
        accent: "l'action",
        items: [
          { title: "Horaire des cours", body: "Les cours de la semaine, lisibles sur un téléphone, faciles à mettre à jour d'une session à l'autre." },
          { title: "Forfaits et prix", body: "Vos abonnements présentés clairement, pour que la question du prix ne bloque pas l'inscription." },
          { title: "Essai ou consultation", body: "Un bouton pour réserver un cours d'essai ou une première consultation, sur chaque page." },
          { title: "Vos entraîneurs", body: "Les visages derrière le gym. C'est souvent ce qui décide quelqu'un à pousser la porte." },
          { title: "Disciplines et programmes", body: "Une page par discipline ou programme, pour être trouvé sur la recherche exacte." },
          { title: "Référencement local", body: "Pour apparaître quand quelqu'un cherche un gym ou un entraîneur dans votre quartier." },
        ],
      },
      pricing: { mode: "packages" },
      proof: { title: "Ce que nous avons construit pour le sport", projects: ["coach-fitness", "members"] },
      faq: [
        {
          question: "Pouvez-vous intégrer mon logiciel de gestion ou de réservation?",
          answer:
            "Dans la plupart des cas, oui : nous ajoutons un lien ou une intégration vers l'outil que vous utilisez déjà. Une intégration plus poussée se fait dans le forfait Sur mesure.",
        },
        {
          question: "Avez-vous déjà travaillé avec des gyms?",
          answer:
            "Oui. Nous avons fait le site de Team OT13, un entraîneur privé, et nous développons Members, un logiciel de gestion pour clubs d'arts martiaux et de sport, présentement en bêta fermée.",
        },
        {
          question: "Je suis entraîneur seul. Un site d'une page suffit-il?",
          answer:
            "Souvent, oui. Le forfait Essentiel est fait pour ça : une page soignée qui présente votre approche et mène à la réservation d'une consultation.",
        },
        {
          question: "Combien coûte un site pour un gym?",
          answer:
            "À partir de {essential} pour une page et de {standard} pour jusqu'à cinq pages, avant taxes, plus l'hébergement à {hosting} par mois.",
        },
      ],
      related: ["website-design", "web-apps", "seo"],
    },
  },
};
