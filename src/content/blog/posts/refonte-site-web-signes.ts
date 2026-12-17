import type { Post } from "@/content/blog/types";

export const post: Post = {
  slug: "refonte-site-web-signes",
  locale: "fr",
  translationKey: "website-redesign-signs",
  title: "Refonte de site web : les signes qu'il est temps, et comment ne pas perdre Google",
  seoTitle: "Refonte de site web : quand la faire",
  excerpt:
    "Six signes que votre site vous coûte des clients, et les étapes pour refaire un site sans perdre la place que vous avez déjà dans les résultats de Google.",
  category: "Sites web",
  tags: ["refonte de site web", "redirections 301", "référencement", "PME"],
  publishedAt: "2026-12-08",
  author: { name: "Xavier Dugal", role: "Fondateur, Phiro Technologies" },
  cover: { src: "/og/blog/fr/refonte-site-web-signes", alt: "Refonte de site web : les signes qu'il est temps" },
  body: [
    {
      type: "paragraph",
      text: "Un vieux site ne s'écroule pas d'un coup. Il devient lentement moins utile : un peu plus lent, un peu moins clair, un peu plus gênant à envoyer à un client. Le problème, c'est qu'on s'y habitue. Voici les signes à surveiller, puis la partie que la plupart des refontes ratent : garder ce que Google sait déjà de vous.",
    },
    { type: "heading", level: 2, id: "les-signes", text: "Six signes qu'il est temps" },
    {
      type: "list",
      ordered: true,
      items: [
        "**Vous hésitez à donner l'adresse.** Si vous préférez envoyer un client sur votre page Facebook, le site ne fait plus son travail.",
        "**Il est difficile à lire sur un téléphone.** Texte minuscule, boutons trop petits, menus qui débordent. C'est souvent là que vos clients le regardent.",
        "**Il est lent.** Ouvrez-le sur votre téléphone, en données cellulaires. Si vous attendez, vos clients aussi.",
        "**L'information est fausse.** Anciennes heures, anciens prix, services que vous n'offrez plus.",
        "**Personne ne peut le modifier.** La personne qui l'a fait est partie, ou chaque petit changement devient un projet.",
        "**Il ne dit pas clairement ce que vous faites ni où.** Un visiteur devrait comprendre vos services et votre territoire en quelques secondes.",
      ],
    },
    {
      type: "paragraph",
      text: "Un seul de ces signes peut se régler avec des corrections. Trois ou plus, et une refonte coûte souvent moins cher que de rapiécer l'ancien site.",
    },
    { type: "heading", level: 2, id: "ne-pas-perdre-google", text: "Comment ne pas perdre votre place dans Google" },
    {
      type: "paragraph",
      text: "Google a appris, parfois pendant des années, quelles pages de votre site répondent à quelles recherches. Une refonte change les adresses, les titres et le contenu. Si personne ne s'en occupe, ce travail accumulé disparaît et le nouveau site repart de zéro. Voici ce qu'on fait à chaque refonte :",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "**Faire l'inventaire des pages actuelles.** Chaque adresse qui existe, et celles qui reçoivent des visites selon la Search Console.",
        "**Garder les adresses quand c'est possible.** La meilleure redirection est celle dont on n'a pas besoin.",
        "**Rediriger chaque ancienne adresse.** Quand une page change d'adresse, une redirection 301 envoie les visiteurs et Google vers la nouvelle. Jamais vers l'accueil par défaut.",
        "**Conserver les titres et le contenu qui fonctionnent.** On peut réécrire une page, mais pas retirer ce qui la faisait apparaître.",
        "**Soumettre le nouveau plan du site** dans la Search Console au lancement, puis surveiller les erreurs les semaines suivantes.",
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "L'erreur la plus courante",
      text: "Lancer le nouveau site et laisser toutes les anciennes adresses mener à une page d'erreur. Les liens dans vos courriels, sur votre fiche Google et sur d'autres sites cessent de fonctionner du jour au lendemain.",
    },
    { type: "heading", level: 2, id: "ce-qui-ne-change-pas", text: "Ce qui ne devrait pas changer" },
    {
      type: "paragraph",
      text: "Votre nom, votre adresse et votre numéro de téléphone doivent rester identiques partout : sur le nouveau site, sur votre fiche Google et dans les annuaires. Si vous déménagez ou changez de numéro en même temps, mettez tout à jour le même jour.",
    },
    { type: "heading", level: 2, id: "un-exemple", text: "Un exemple" },
    {
      type: "paragraph",
      text: "Quand on a refait le site de [Soudure FLF](/fr/projects/soudure-flf), le but était qu'un client potentiel comprenne une pièce soudée avant même d'appeler. On a remplacé les photos de catalogue par des modèles 3D, mais le contenu est resté dans WordPress pour que l'équipe le modifie comme avant. Une refonte peut changer beaucoup de choses en gardant ce qui fonctionnait.",
    },
    {
      type: "paragraph",
      text: "Si votre site coche plusieurs des signes plus haut, notre page [refonte de site web](/fr/services/refonte-site-web) explique comment on s'y prend.",
    },
  ],
  faq: [
    {
      question: "Est-ce qu'une refonte fait perdre son référencement?",
      answer:
        "Pas si elle est bien faite. Il faut garder les adresses quand c'est possible, rediriger les autres avec des redirections 301, conserver le contenu qui fonctionne et surveiller la Search Console après le lancement.",
    },
    {
      question: "Qu'est-ce qu'une redirection 301?",
      answer:
        "Une instruction qui dit aux navigateurs et à Google qu'une page a déménagé de façon permanente. Les visiteurs arrivent sur la nouvelle adresse, et Google y transfère ce qu'il savait de l'ancienne.",
    },
    {
      question: "Faut-il refaire le site ou seulement le corriger?",
      answer:
        "Si un ou deux points posent problème, des corrections suffisent souvent. Si le site est lent, difficile à lire sur mobile et impossible à modifier, une refonte revient généralement moins cher à terme.",
    },
  ],
  related: ["combien-coute-un-site-web-quebec", "entreprise-absente-google-maps"],
};
