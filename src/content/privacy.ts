/**
 * Privacy policy copy (`/privacy`, `/fr/confidentialite`).
 *
 * Written for Québec's Law 25: it names the person responsible, what is
 * collected and why, who else processes it (including outside Québec), how
 * long it is kept and how to exercise each right. Update `lastUpdated` with
 * any change, and keep both locales saying the same thing.
 */

import type { Locale } from "@/lib/seo";
import { BUSINESS } from "@/lib/seo";

export interface PrivacySection {
  heading: string;
  body: string[];
  list?: string[];
}

export interface PrivacyContent {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  accent: string;
  lastUpdatedLabel: string;
  sections: PrivacySection[];
}

/** ISO date, rendered per locale. */
export const PRIVACY_LAST_UPDATED = "2026-12-09";

const RESPONSIBLE = "Xavier Dugal";

const en: PrivacyContent = {
  meta: {
    title: "Privacy policy",
    description:
      "What Phiro Technologies collects through this site, why, who processes it, how long it is kept, and how to access, correct or delete it.",
  },
  eyebrow: "Legal",
  title: "Privacy",
  accent: "policy",
  lastUpdatedLabel: "Last updated",
  sections: [
    {
      heading: "Who is responsible",
      body: [
        `${BUSINESS.legalName} is a web studio based in ${BUSINESS.addressLocality}, Québec. The person responsible for the protection of personal information is ${RESPONSIBLE}, founder. Any question or request about your information goes to ${BUSINESS.email}.`,
      ],
    },
    {
      heading: "What we collect",
      body: ["We only collect what you choose to send us through the forms on this site:"],
      list: [
        "your name, email address and, if you give it, your phone number;",
        "your business name and the details you write about your project;",
        "the choices you make in the form, such as the type of project or a preferred time to talk.",
      ],
    },
    {
      heading: "Why we collect it",
      body: [
        "To answer your enquiry, prepare a quote or a call, and follow up on that same request. We do not sell your information, use it for advertising, or add you to a mailing list.",
      ],
    },
    {
      heading: "Cookies and tracking",
      body: [
        "This site sets no advertising or tracking cookies. Your browser keeps two small session values: one so the opening animation plays only once per visit, and, if you arrived from a link in one of our emails, the reference code from that link, which is sent with your booking request so we know which conversation it continues. Both are cleared when you close the tab.",
      ],
    },
    {
      heading: "Who else processes it",
      body: [
        "Two providers handle the information on our behalf, under their own security commitments. Both store data outside Québec, in the United States:",
      ],
      list: [
        "Vercel, which hosts this website;",
        "Resend, which delivers the email that carries your form submission to us.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "If we do not work together, we delete your enquiry within 12 months of our last exchange. If you become a client, we keep what is needed for the project and for our accounting obligations, then delete it.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        `You can ask to see the information we hold about you, have it corrected, withdraw your consent or have it deleted. Write to ${BUSINESS.email}; we answer within 30 days. If you are not satisfied with our answer, you can file a complaint with the Commission d'accès à l'information du Québec.`,
      ],
    },
  ],
};

const fr: PrivacyContent = {
  meta: {
    title: "Politique de confidentialité",
    description:
      "Ce que Phiro Technologies recueille sur ce site, pourquoi, qui le traite, combien de temps il est conservé, et comment y accéder, le corriger ou le supprimer.",
  },
  eyebrow: "Légal",
  title: "Politique de",
  accent: "confidentialité",
  lastUpdatedLabel: "Dernière mise à jour",
  sections: [
    {
      heading: "Qui est responsable",
      body: [
        `${BUSINESS.legalName} est un studio web situé à ${BUSINESS.addressLocality}, au Québec. La personne responsable de la protection des renseignements personnels est ${RESPONSIBLE}, fondateur. Toute question ou demande au sujet de vos renseignements s'adresse à ${BUSINESS.email}.`,
      ],
    },
    {
      heading: "Ce que nous recueillons",
      body: ["Nous recueillons uniquement ce que vous choisissez de nous envoyer par les formulaires de ce site :"],
      list: [
        "votre nom, votre adresse courriel et, si vous le donnez, votre numéro de téléphone;",
        "le nom de votre entreprise et les détails que vous écrivez sur votre projet;",
        "les choix faits dans le formulaire, comme le type de projet ou le moment préféré pour un appel.",
      ],
    },
    {
      heading: "Pourquoi nous le recueillons",
      body: [
        "Pour répondre à votre demande, préparer une soumission ou un appel, et faire le suivi de cette même demande. Nous ne vendons pas vos renseignements, ne les utilisons pas à des fins publicitaires et ne vous ajoutons à aucune liste d'envoi.",
      ],
    },
    {
      heading: "Témoins et suivi",
      body: [
        "Ce site n'utilise aucun témoin publicitaire ni de suivi. Votre navigateur conserve deux petites valeurs de session : l'une pour que l'animation d'ouverture ne joue qu'une fois par visite et, si vous arrivez par un lien dans l'un de nos courriels, le code de référence de ce lien, envoyé avec votre demande de rendez-vous pour que nous sachions à quel échange elle fait suite. Les deux s'effacent à la fermeture de l'onglet.",
      ],
    },
    {
      heading: "Qui d'autre les traite",
      body: [
        "Deux fournisseurs traitent ces renseignements pour notre compte, selon leurs propres engagements de sécurité. Les deux les conservent à l'extérieur du Québec, aux États-Unis :",
      ],
      list: [
        "Vercel, qui héberge ce site;",
        "Resend, qui achemine jusqu'à nous le courriel contenant votre formulaire.",
      ],
    },
    {
      heading: "Combien de temps nous les conservons",
      body: [
        "Si nous ne travaillons pas ensemble, nous supprimons votre demande dans les 12 mois suivant notre dernier échange. Si vous devenez client, nous conservons ce qui est nécessaire au projet et à nos obligations comptables, puis nous le supprimons.",
      ],
    },
    {
      heading: "Vos droits",
      body: [
        `Vous pouvez demander à consulter les renseignements que nous détenons sur vous, les faire corriger, retirer votre consentement ou les faire supprimer. Écrivez à ${BUSINESS.email}; nous répondons dans un délai de 30 jours. Si notre réponse ne vous satisfait pas, vous pouvez porter plainte auprès de la Commission d'accès à l'information du Québec.`,
      ],
    },
  ],
};

export function getPrivacy(locale: Locale): PrivacyContent {
  return locale === "fr" ? fr : en;
}
