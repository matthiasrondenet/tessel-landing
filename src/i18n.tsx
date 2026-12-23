import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'fr' | 'en';
export type Page = 'home' | 'privacy';

const STORAGE_KEY = 'tessel-landing-lang';

interface Titled {
  title: string;
  text: string;
}

interface Faq {
  question: string;
  answer: string;
}

export type RichText = string | (string | { strong: string })[];

interface PolicyBlock {
  id: string;
  title: string;
  intro?: string;
  items?: RichText[];
  text?: string;
}

export interface Copy {
  documentTitle: string;
  description: string;
  navLabel: string;
  switchLabel: string;
  navFeatures: string;
  navHow: string;
  navPrivacy: string;
  navFaq: string;
  headerCta: string;

  // Hero
  kicker: string;
  heroLine1: string;
  heroLine2: string;
  heroText: string;
  getItOn: string;
  playStore: string;
  soon: string;
  heroChecks: string[];

  // Phone mock
  mockDate: string;
  mockMonth: string;
  mockStats: string[];
  mockDows: string[];
  mockClients: string[];
  mockTraining: string;
  mockLeave: string;
  mockOnSite: string;
  mockDayTitle: string;
  mockDayMission: string;
  mockNotLogged: string;
  mockMorning: string;
  mockAfternoon: string;
  mockRemote: string;
  confirmDay: string;
  floatTapTitle: string;
  floatTapText: string;
  floatInvoiceTitle: string;
  floatInvoiceText: string;

  // Stat band
  stats: Titled[];

  // Features
  featuresEyebrow: string;
  featuresTitle: string;
  featuresLead: string;
  features: Titled[];

  // How it works
  howEyebrow: string;
  howTitle: string;
  steps: Titled[];
  stepClient: string;
  stepClientName: string;
  stepRate: string;
  stepMonthLabel: string;
  stepSplit: string;
  stepInvoices: { number: string; period: string; amount: string; status: string }[];

  // Privacy section
  privacyEyebrow: string;
  privacyTitle: string;
  privacyText: string;
  privacyLink: string;
  privacyCards: Titled[];

  // FAQ
  faqEyebrow: string;
  faqTitle: string;
  faqMore: string;
  faqContact: string;
  faq: Faq[];

  // Final CTA
  ctaTitle: string;

  // Footer
  privacyPolicy: string;
  contact: string;

  // Privacy policy page
  policyDocumentTitle: string;
  policyDescription: string;
  policyBack: string;
  policyKicker: string;
  policyTitle: string;
  policyEffective: string;
  policyApplies: string;
  policyOtherLang: string;
  policySummary: { label: string; value: string; text: string }[];
  policyToc: string;
  policyDeleteLink: string;
  policyBlocks: PolicyBlock[];
  policyContactLabel: string;
}

const fr: Copy = {
  documentTitle: 'Tessel — Votre temps, tuile par tuile',
  description:
    'Tessel est un suivi de temps pour les freelances en mission longue. Saisissez chaque journée en un geste, voyez ce qu’il faut facturer. Sans compte, fonctionne hors ligne.',
  navLabel: 'Navigation principale',
  switchLabel: 'Passer en anglais',
  navFeatures: 'Fonctions',
  navHow: 'Comment ça marche',
  navPrivacy: 'Vie privée',
  navFaq: 'FAQ',
  headerCta: 'Obtenir l’app',

  kicker: 'Suivi de temps pour freelances',
  heroLine1: 'Votre temps,',
  heroLine2: 'tuile par tuile.',
  heroText:
    'Saisissez chaque journée en un geste, voyez exactement ce qu’il faut facturer en fin de mois et gardez toutes vos missions au même endroit. Sans compte. Vos données restent sur votre téléphone, la sauvegarde en ligne est optionnelle.',
  getItOn: 'Disponible sur',
  playStore: 'Google Play',
  soon: 'bientôt',
  heroChecks: ['Sans inscription', 'Fonctionne hors ligne', 'English & Français'],

  mockDate: 'Vendredi 25',
  mockMonth: 'Septembre 2026',
  mockStats: ['Jours facturables', 'Sur site', 'HT'],
  mockDows: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  mockClients: ['Northwind', 'Lumen'],
  mockTraining: 'Formation',
  mockLeave: 'Congé',
  mockOnSite: 'Sur site',
  mockDayTitle: 'Ven. 25 sept.',
  mockDayMission: 'Northwind · Plateforme data',
  mockNotLogged: 'Non saisi',
  mockMorning: 'Matin',
  mockAfternoon: 'Après-midi',
  mockRemote: 'Remote',
  confirmDay: 'Valider la journée',
  floatTapTitle: '1 tap',
  floatTapText: 'pour un jour habituel',
  floatInvoiceTitle: 'Facture F-2026-09',
  floatInvoiceText: 'prête à enregistrer',

  stats: [
    { title: '1 tap', text: 'pour saisir un jour habituel, prérempli depuis votre mission' },
    { title: '3 taps', text: 'pour enregistrer la facture du mois, numéro compris' },
    { title: '0 compte', text: 'rien à créer, rien envoyé à nos serveurs sans la sauvegarde optionnelle' },
  ],

  featuresEyebrow: 'Ce que fait Tessel',
  featuresTitle: 'Pensé pour le mois du freelance, pas pour un chronomètre.',
  featuresLead:
    'Tessel compte les jours et demi-journées comme votre contrat client, puis les transforme en ce que vous facturez.',
  features: [
    {
      title: 'Saisissez le jour en un tap',
      text: 'Chaque jour arrive prérempli : mission active, sur site ou remote selon vos jours habituels, jours fériés déjà marqués. Il suffit de valider.',
    },
    {
      title: 'Le mois d’un coup d’œil',
      text: 'Chaque demi-journée est une tuile, colorée par client. Congés et formations se distinguent tout de suite, et les trous sautent aux yeux.',
    },
    {
      title: 'Sachez ce qu’il faut facturer',
      text: 'Jours × TJM, TVA comprise, prochain numéro de facture prêt. Suivez les factures impayées jusqu’au paiement.',
    },
    {
      title: 'Deux clients en même temps ? Aucun souci.',
      text: 'Chaque client a sa couleur. Une demi-journée partagée entre deux s’affiche en tuile scindée et se facture pour moitié à chacun.',
    },
    {
      title: 'Votre exercice fiscal, totalisé',
      text: 'Une vue annuelle avec jours facturables et chiffre d’affaires par mois, à partir du mois où commence votre exercice.',
    },
    {
      title: 'Exportez quand il le faut',
      text: 'Un CSV de toutes les saisies pour votre comptable, ou un relevé mensuel en PDF à faire signer par votre client.',
    },
  ],

  howEyebrow: 'Comment ça marche',
  howTitle: 'Configurez une fois. Saisissez chaque jour. Facturez chaque mois.',
  steps: [
    {
      title: 'Ajoutez votre mission',
      text: 'Client, TJM, date de début et jours habituels sur site. Moins d’une minute.',
    },
    {
      title: 'Validez chaque jour',
      text: 'Un tap pour un jour habituel. Touchez une demi-journée pour changer de client, la partager entre deux, ou marquer congé ou formation.',
    },
    {
      title: 'Facturez en fin de mois',
      text: 'Votre total est déjà calculé. Enregistrez la facture, puis marquez-la payée quand l’argent arrive.',
    },
  ],
  stepClient: 'Client',
  stepClientName: 'Northwind',
  stepRate: '600 €/jour',
  stepMonthLabel: 'Matin / Après-midi',
  stepSplit: 'Northwind + Lumen',
  stepInvoices: [
    {
      number: 'F-2026-09-014',
      period: 'Septembre · 19 jours',
      amount: '11 400 €',
      status: 'Impayée',
    },
    { number: 'F-2026-08-013', period: 'Août · 20 jours', amount: '12 000 €', status: 'Payée' },
  ],

  privacyEyebrow: 'Privé par conception',
  privacyTitle: 'Vos tarifs et vos clients ne regardent personne.',
  privacyText:
    'Tessel garde tout dans une base de données sur votre téléphone. Pas de compte requis, pas de pistage. Rien ne nous parvient sans que vous activiez la sauvegarde en ligne optionnelle, désactivée par défaut et protégée par un code de récupération. Vous pouvez aussi exporter vos fichiers, et la sauvegarde Android de votre téléphone peut inclure les données de l’app.',
  privacyLink: 'Lire la politique de confidentialité',
  privacyCards: [
    { title: 'Stocké sur l’appareil', text: 'Base locale, fonctionne hors ligne' },
    { title: 'Aucun compte requis', text: 'Ni e-mail, ni mot de passe' },
    { title: 'Aucun pistage', text: 'Ni pub, ni analytics' },
    { title: 'Sauvegarde optionnelle', text: 'Désactivée par défaut, code de récupération' },
  ],

  faqEyebrow: 'FAQ',
  faqTitle: 'Vos questions, nos réponses.',
  faqMore: 'Autre chose ?',
  faqContact: 'Écrivez-nous',
  faq: [
    {
      question: 'Tessel est-il gratuit ?',
      answer: 'Oui, Tessel se télécharge et s’utilise gratuitement.',
    },
    {
      question: 'Ai-je besoin d’un compte ?',
      answer:
        'Non. Ouvrez l’app, configurez votre mission, commencez à saisir. Il n’y a rien à créer. Un compte n’est créé que si vous activez la sauvegarde en ligne.',
    },
    {
      question: 'Que se passe-t-il si je change de téléphone ?',
      answer:
        'Vos données vivent sur votre appareil. Activez la sauvegarde dans les réglages pour obtenir un code de récupération, puis saisissez-le sur le nouveau téléphone. Sinon, exportez vos fichiers CSV avant de changer puis importez-les. La sauvegarde Android, si elle est activée, peut aussi restaurer vos données, mais jamais le code de récupération.',
    },
    {
      question: 'Peut-on suivre des demi-journées, ou des heures ?',
      answer:
        'Des demi-journées et des journées entières uniquement. Le suivi horaire n’est pas prévu.',
    },
    {
      question: 'Connaît-il les jours fériés ?',
      answer:
        'Oui. Choisissez votre pays à la configuration et les jours fériés sont marqués automatiquement, calculés sur l’appareil.',
    },
    {
      question: 'Existe-t-il une version iPhone ?',
      answer: 'Pas pour l’instant. Tessel est conçu pour Android.',
    },
  ],

  ctaTitle: 'Arrêtez de reconstituer votre mois de mémoire.',

  privacyPolicy: 'Politique de confidentialité',
  contact: 'Contact',

  policyDocumentTitle: 'Politique de confidentialité — Tessel',
  policyDescription:
    'Politique de confidentialité de Tessel : ce que l’app garde sur votre téléphone, ce que contient la sauvegarde optionnelle et comment supprimer votre compte et vos données.',
  policyBack: 'Retour à l’accueil',
  policyKicker: 'Mentions légales',
  policyTitle: 'Politique de confidentialité',
  policyEffective: 'En vigueur depuis le 23 décembre 2026',
  policyApplies: 'S’applique à l’app Android Tessel et à ce site',
  policyOtherLang: 'English version',
  policySummary: [
    {
      label: 'Collecté',
      value: 'Rien par défaut',
      text: 'L’app ne nous envoie rien tant que vous n’activez pas la sauvegarde en ligne.',
    },
    {
      label: 'Partagé',
      value: 'Ni vendu, ni partagé',
      text: 'Notre hébergeur stocke la sauvegarde pour notre compte. Aucun SDK de publicité, d’analyse ou de rapport de plantage.',
    },
    {
      label: 'Stocké',
      value: 'Sur votre téléphone',
      text: 'Et dans la sauvegarde en ligne si vous l’activez. Désinstaller l’app ne la supprime pas.',
    },
  ],
  policyToc: 'Sur cette page',
  policyDeleteLink: 'Supprimer votre compte et vos données',
  policyBlocks: [
    {
      id: 'who',
      title: 'Qui sommes-nous',
      text: 'Tessel est développé et publié par YASD (« nous »). YASD est responsable du traitement des données décrit ici. Contact : tessel@yasd.io.',
    },
    {
      id: 'data',
      title: 'Données que l’app manipule',
      intro:
        'Pour fonctionner, Tessel enregistre les informations que vous saisissez dans une base de données locale, sur votre appareil :',
      items: [
        [
          { strong: 'Clients et missions' },
          ' : noms et couleurs des clients, mode de facturation, intitulés de mission, TJM, taux de TVA, dates de début et de fin, jours habituels sur site.',
        ],
        [
          { strong: 'Saisies journalières' },
          ' : pour chaque jour, le type de chaque demi-journée (mission, formation, congé, jour férié…), sur site ou remote, et la note éventuelle.',
        ],
        [
          { strong: 'Factures' },
          ' : numéros, mois facturé, dates d’émission, montants, taux de TVA et statut de paiement.',
        ],
        [
          { strong: 'Réglages' },
          ' : langue, unité de suivi, pays des jours fériés, début de l’exercice fiscal et préférences de rappel.',
        ],
      ],
      text: 'Ces données restent sur votre appareil, sauf si vous les exportez, si vous activez la sauvegarde en ligne ou si la sauvegarde Android de votre téléphone les copie (voir ci-dessous).',
    },
    {
      id: 'backup-sync',
      title: 'Sauvegarde et synchronisation optionnelles',
      intro:
        'La sauvegarde en ligne est désactivée par défaut. Si vous l’activez dans Réglages › Sauvegarde et synchro :',
      items: [
        'Un compte est créé sans nom, e-mail ni mot de passe. Il est identifié par un code de récupération que l’app vous affiche et conserve dans le trousseau sécurisé de l’appareil. Côté serveur, ce code n’est stocké que sous forme hachée.',
        'Sont conservés sur le serveur : un identifiant de compte aléatoire, sa date de création, le code haché, vos clients, missions, saisies journalières avec leurs notes, factures et réglages (les rappels ne sont pas synchronisés), ainsi que les dates de modification et de suppression nécessaires à la synchronisation.',
        'L’app envoie aussi votre code de récupération pour ouvrir ou renouveler une session, changer de code ou supprimer la sauvegarde, ainsi qu’un jeton de session. Comme pour toute connexion, le serveur voit votre adresse IP et le type de client utilisé.',
        'Les échanges avec le serveur sont chiffrés en transit (HTTPS). La sauvegarde n’est pas chiffrée de bout en bout : en tant qu’opérateur, nous avons techniquement accès à son contenu.',
        'Un élément supprimé dans l’app (saisie, mission, facture…) reste dans la sauvegarde en ligne, marqué comme supprimé, jusqu’à la suppression de cette sauvegarde.',
        'La sauvegarde est conservée tant que vous ne la supprimez pas : elle n’expire pas en cas d’inactivité.',
        'Sans votre code de récupération, nous ne pouvons pas rétablir l’accès à votre sauvegarde.',
      ],
      text: 'Nous n’utilisons ces données que pour assurer la sauvegarde et la synchronisation. Nous ne les vendons pas et ne les louons pas.',
    },
    {
      id: 'hosting',
      title: 'Hébergement, journaux et copies de secours',
      items: [
        [
          { strong: 'Hébergeur' },
          ' : le serveur et sa base de données sont hébergés chez Railway, qui agit comme sous-traitant, dans l’Union européenne (Amsterdam, Pays-Bas).',
        ],
        [
          { strong: 'Journaux techniques' },
          ' : Railway enregistre l’adresse IP et le type de client de chaque requête, et les conserve 3 jours avec notre offre actuelle. L’adresse IP sert aussi à limiter les abus. Notre serveur n’écrit pas de journal de chaque requête.',
        ],
        [
          { strong: 'Copies de secours' },
          ' : la base du serveur est copiée chaque jour, chiffrée, sur un stockage que nous exploitons nous-mêmes. Ces copies sont conservées environ 30 jours.',
        ],
      ],
    },
    {
      id: 'not',
      title: 'Ce que nous ne faisons pas',
      items: [
        'Aucun compte, e-mail ou mot de passe n’est exigé pour utiliser l’app.',
        'Aucune publicité, aucun identifiant publicitaire.',
        'Aucun SDK de publicité, d’analyse ou de rapport de plantage, aucun pistage.',
        'Nous ne vendons ni ne louons vos données, et nous ne les partageons pas à d’autres fins que l’hébergement décrit ci-dessus.',
        'Les jours fériés sont calculés sur l’appareil ; aucune requête réseau n’est faite pour cela.',
      ],
    },
    {
      id: 'export',
      title: 'Exports et partage',
      text: 'Vous pouvez exporter vos données en trois fichiers CSV, ou un relevé en PDF. Les exports sont créés sur votre appareil, puis enregistrés dans le dossier de votre choix ou confiés au menu de partage d’Android. La suite (e-mail, Google Drive, autre app) relève de votre choix, et la politique de confidentialité de la destination s’applique. L’app ne lit que les fichiers que vous choisissez d’importer.',
    },
    {
      id: 'device-backup',
      title: 'Sauvegarde Android',
      items: [
        'Si la sauvegarde Android est activée sur votre téléphone, Android peut copier les données et réglages de Tessel dans la sauvegarde de votre compte Google, ou les transférer vers un nouvel appareil. Cette sauvegarde est gérée par Google et se désactive dans les réglages de sauvegarde du téléphone.',
        'Elle ne contient jamais le code de récupération ni le jeton de session.',
        'Sur un nouveau téléphone, si vous utilisiez la sauvegarde en ligne, saisissez votre code avec « Restaurer avec un code de récupération » pour vous y reconnecter. « Activer la sauvegarde » créerait un second compte et laisserait l’ancien sur le serveur.',
      ],
    },
    {
      id: 'perms',
      title: 'Autorisations',
      text: 'Tessel utilise l’accès à Internet et à l’état du réseau pour la sauvegarde en ligne, les notifications (demandées quand vous activez un rappel) et le démarrage du téléphone pour reprogrammer ces rappels. Les rappels sont créés sur l’appareil : aucun serveur ne les envoie. L’app n’accède ni à votre position, ni à vos contacts, ni à l’appareil photo, ni au micro.',
    },
    {
      id: 'delete',
      title: 'Supprimer votre compte et vos données',
      intro:
        'Le « compte » Tessel est la sauvegarde en ligne. Ni la désinstallation de l’app, ni « Arrêter la synchro sur ce téléphone », ni l’effacement de ce seul téléphone ne la suppriment.',
      items: [
        [
          { strong: 'Dans l’app' },
          ' : ouvrez Réglages › Sauvegarde et synchro, touchez « Supprimer la sauvegarde en ligne » et confirmez. Les données du téléphone sont conservées. Si le téléphone n’est plus synchronisé, utilisez d’abord « Restaurer avec un code de récupération ».',
        ],
        [
          { strong: 'Tout supprimer d’un coup' },
          ' : Réglages › Données › « Effacer les données de ce téléphone », puis « Effacer le téléphone et la sauvegarde ».',
        ],
        [
          { strong: 'Sans l’app' },
          ' : écrivez à tessel@yasd.io en demandant la suppression et en indiquant votre code de récupération. N’envoyez ce code que pour une suppression. Nous supprimons le compte puis votre e-mail une fois la demande traitée.',
        ],
        [
          { strong: 'Sans le code' },
          ' : nous ne pouvons pas vérifier qu’un compte est le vôtre, donc nous ne le supprimons pas. Un nom de client ne constitue pas une preuve.',
        ],
        [
          { strong: 'Ce qui est supprimé' },
          ' : le compte et tous les enregistrements synchronisés (clients, missions, saisies, factures, réglages), y compris les éléments déjà supprimés dans l’app.',
        ],
        [
          { strong: 'Ce qui reste' },
          ' : les copies de secours chiffrées pendant environ 30 jours ; les journaux de l’hébergeur pendant 3 jours ; les données de votre téléphone, la sauvegarde Android de votre compte Google et les fichiers que vous avez exportés, qui restent entre vos mains.',
        ],
        [
          { strong: 'Restauration d’une copie de secours' },
          ' : pour une demande reçue par e-mail, nous gardons l’identifiant aléatoire du compte et la date de suppression tant qu’une copie de secours peut le contenir (environ 30 jours), afin de le supprimer à nouveau si une copie est restaurée. La restauration d’une copie peut faire réapparaître un compte supprimé depuis d’une autre façon, par exemple dans l’app : supprimez-le alors à nouveau avec votre code de récupération, dans l’app ou par e-mail.',
        ],
      ],
      text: 'Sans sauvegarde en ligne, nous ne détenons aucune de ces données : effacez celles du téléphone dans Réglages › Données, ou désinstallez l’app. Si la sauvegarde Android est activée, une réinstallation peut les restaurer : désactivez-la ou supprimez cette sauvegarde dans les réglages du téléphone.',
    },
    {
      id: 'kids',
      title: 'Enfants',
      text: 'Tessel est un outil professionnel destiné aux indépendants. Il ne s’adresse pas aux enfants de moins de 13 ans (ou de moins de 16 ans lorsque la loi locale l’exige), et nous ne traitons pas sciemment de données d’enfants.',
    },
    {
      id: 'site',
      title: 'Ce site web',
      text: 'Ce site n’utilise ni cookies ni analytics ; seul votre choix de langue est mémorisé dans votre navigateur. Son hébergeur, GitHub Pages, peut conserver des journaux techniques standard (adresse IP, type de navigateur) à des fins de sécurité, selon sa propre politique.',
    },
    {
      id: 'rights',
      title: 'Vos droits',
      intro:
        'Bases légales au sens du RGPD : la sauvegarde en ligne sert à fournir le service que vous demandez (exécution du contrat) ; les journaux et la limitation des abus relèvent de notre intérêt légitime à sécuriser le service.',
      text: 'Vous disposez d’un droit d’accès, de rectification, d’effacement, de portabilité, de limitation et d’opposition. Vous pouvez exercer la plupart d’entre eux dans l’app (modification, export CSV, suppression de la sauvegarde) ou en écrivant à tessel@yasd.io. Vous pouvez aussi saisir votre autorité de protection des données (en France, la CNIL).',
    },
    {
      id: 'changes',
      title: 'Modifications de cette politique',
      text: 'Si la manière dont Tessel traite les données change, nous mettrons à jour cette page et sa date d’entrée en vigueur avant la sortie du changement, et nous le mentionnerons dans les notes de version.',
    },
    {
      id: 'contact',
      title: 'Contact',
      text: 'Une question sur cette politique ou sur votre vie privée ? Écrivez à YASD. Les demandes reçues par e-mail sont supprimées une fois traitées.',
    },
  ],
  policyContactLabel: 'Écrire à tessel@yasd.io',
};

const en: Copy = {
  documentTitle: 'Tessel — Your time, tile by tile',
  description:
    'Tessel is a time tracker for freelancers on long client missions. Log each day in one tap, see what to invoice. No account, works offline.',
  navLabel: 'Main navigation',
  switchLabel: 'Switch to French',
  navFeatures: 'Features',
  navHow: 'How it works',
  navPrivacy: 'Privacy',
  navFaq: 'FAQ',
  headerCta: 'Get the app',

  kicker: 'Time tracker for freelancers',
  heroLine1: 'Your time,',
  heroLine2: 'tile by tile.',
  heroText:
    'Log each day in one tap, see exactly what to invoice at month end, and keep every mission in one place. No account. Your data stays on your phone, online backup is optional.',
  getItOn: 'Get it on',
  playStore: 'Google Play',
  soon: 'soon',
  heroChecks: ['No sign-up', 'Works offline', 'English & Français'],

  mockDate: 'Friday 25',
  mockMonth: 'September 2026',
  mockStats: ['Billable days', 'On site', 'Ex VAT'],
  mockDows: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  mockClients: ['Northwind', 'Lumen'],
  mockTraining: 'Training',
  mockLeave: 'Leave',
  mockOnSite: 'On site',
  mockDayTitle: 'Fri 25 Sep',
  mockDayMission: 'Northwind · Data platform',
  mockNotLogged: 'Not logged',
  mockMorning: 'Morning',
  mockAfternoon: 'Afternoon',
  mockRemote: 'Remote',
  confirmDay: 'Confirm day',
  floatTapTitle: '1 tap',
  floatTapText: 'on a usual day',
  floatInvoiceTitle: 'Invoice F-2026-09',
  floatInvoiceText: 'ready to log',

  stats: [
    { title: '1 tap', text: 'to log a usual day, prefilled from your mission' },
    { title: '3 taps', text: 'to log the month’s invoice, number included' },
    { title: '0 accounts', text: 'nothing to sign up for, nothing sent to our servers without the optional backup' },
  ],

  featuresEyebrow: 'What it does',
  featuresTitle: 'Built around the freelancer’s month, not a stopwatch.',
  featuresLead:
    'Tessel counts days and half-days the way your client contract does, then turns them into what you bill.',
  features: [
    {
      title: 'Log today in one tap',
      text: 'Each day comes prefilled: active mission, on-site or remote from your usual days, public holidays already marked. Just confirm.',
    },
    {
      title: 'See the month at a glance',
      text: 'Every half-day is a tile, coloured by client. Leave and training look different at a glance, and gaps stand out.',
    },
    {
      title: 'Know what to invoice',
      text: 'Days × rate, VAT included, next invoice number ready. Track unpaid invoices until they’re paid.',
    },
    {
      title: 'Two clients at once? Fine.',
      text: 'Each client gets its own colour. A half-day shared between two shows as a split tile and is billed half to each.',
    },
    {
      title: 'Your fiscal year, totalled',
      text: 'Year view with billable days and revenue per month, starting from the month your fiscal year does.',
    },
    {
      title: 'Export when you need it',
      text: 'A CSV of every entry for your accountant, or a monthly timesheet PDF for your client to sign.',
    },
  ],

  howEyebrow: 'How it works',
  howTitle: 'Set up once. Tap daily. Bill monthly.',
  steps: [
    {
      title: 'Add your mission',
      text: 'Client, daily rate, start date and the days you’re usually on site. Under a minute.',
    },
    {
      title: 'Confirm each day',
      text: 'One tap on a usual day. Tap a half-day to switch client, split it between two, or mark leave or training.',
    },
    {
      title: 'Invoice at month end',
      text: 'Your total is already computed. Log the invoice, then mark it paid when the money lands.',
    },
  ],
  stepClient: 'Client',
  stepClientName: 'Northwind',
  stepRate: '600 €/day',
  stepMonthLabel: 'Morning / Afternoon',
  stepSplit: 'Northwind + Lumen',
  stepInvoices: [
    { number: 'F-2026-09-014', period: 'September · 19 days', amount: '€11,400', status: 'Unpaid' },
    { number: 'F-2026-08-013', period: 'August · 20 days', amount: '€12,000', status: 'Paid' },
  ],

  privacyEyebrow: 'Private by design',
  privacyTitle: 'Your rates and clients are nobody’s business.',
  privacyText:
    'Tessel stores everything in a database on your phone. No account needed, no tracking. Nothing reaches us unless you turn on the optional online backup, which is off by default and protected by a recovery code. You can also export your files, and your phone’s Android backup may include the app’s data.',
  privacyLink: 'Read the privacy policy',
  privacyCards: [
    { title: 'Stored on device', text: 'Local database, works offline' },
    { title: 'No account needed', text: 'No email, no password' },
    { title: 'No tracking', text: 'No ads, no analytics' },
    { title: 'Optional backup', text: 'Off by default, recovery code' },
  ],

  faqEyebrow: 'FAQ',
  faqTitle: 'Questions, answered.',
  faqMore: 'Something else?',
  faqContact: 'Write to us',
  faq: [
    {
      question: 'Is Tessel free?',
      answer: 'Yes, Tessel is free to download and use.',
    },
    {
      question: 'Do I need an account?',
      answer:
        'No. Open the app, set up your mission, start logging. There’s nothing to sign up for. An account is only created if you turn on the online backup.',
    },
    {
      question: 'What happens if I change phones?',
      answer:
        'Your data lives on your device. Turn on backup in Settings to get a recovery code, then enter it on the new phone. Otherwise, export your CSV files before switching and import them. Android’s own backup, if it’s on, can also bring your data back, but never the recovery code.',
    },
    {
      question: 'Can I track half-days, or hours?',
      answer: 'Half-days and full days only. Hourly tracking isn’t planned.',
    },
    {
      question: 'Does it know public holidays?',
      answer:
        'Yes. Pick your country during setup and holidays are marked automatically, computed on the device.',
    },
    {
      question: 'Is there an iPhone version?',
      answer: 'Not for now. Tessel is built for Android.',
    },
  ],

  ctaTitle: 'Stop rebuilding your month from memory.',

  privacyPolicy: 'Privacy policy',
  contact: 'Contact',

  policyDocumentTitle: 'Privacy policy — Tessel',
  policyDescription:
    'Tessel privacy policy: what the app keeps on your phone, what the optional backup holds, and how to delete your account and data.',
  policyBack: 'Back to home',
  policyKicker: 'Legal',
  policyTitle: 'Privacy policy',
  policyEffective: 'Effective 23 December 2026',
  policyApplies: 'Applies to the Tessel Android app and this website',
  policyOtherLang: 'Version française',
  policySummary: [
    {
      label: 'Collected',
      value: 'Nothing by default',
      text: 'The app sends us nothing unless you turn on the online backup.',
    },
    {
      label: 'Shared',
      value: 'Not sold or shared',
      text: 'Our host stores the backup on our behalf. No advertising, analytics or crash-reporting SDK.',
    },
    {
      label: 'Stored',
      value: 'On your phone',
      text: 'And in the online backup if you turn it on. Uninstalling the app does not delete it.',
    },
  ],
  policyToc: 'On this page',
  policyDeleteLink: 'Delete your account and data',
  policyBlocks: [
    {
      id: 'who',
      title: 'Who we are',
      text: 'Tessel is developed and published by YASD (“we”, “us”). YASD is the controller of the data processing described here. Contact: tessel@yasd.io.',
    },
    {
      id: 'data',
      title: 'Data the app handles',
      intro: 'To work, Tessel stores the information you enter in a local database on your device:',
      items: [
        [
          { strong: 'Clients and missions' },
          ': client names and colours, how each client is invoiced, mission titles, daily rates, VAT rates, start and end dates, usual on-site weekdays.',
        ],
        [
          { strong: 'Day entries' },
          ': for each day, the type of each half-day (mission, training, leave, holiday…), on-site or remote, and any note you write.',
        ],
        [
          { strong: 'Invoices' },
          ': invoice numbers, billed month, issue dates, amounts, VAT rates, and whether they have been paid.',
        ],
        [
          { strong: 'Settings' },
          ': language, tracking unit, public-holiday country, fiscal-year start and reminder preferences.',
        ],
      ],
      text: 'This data stays on your device unless you export it, turn on the online backup, or your phone’s Android backup copies it (see below).',
    },
    {
      id: 'backup-sync',
      title: 'Optional backup and sync',
      intro: 'Online backup is off by default. If you turn it on in Settings › Backup & sync:',
      items: [
        'An account is created with no name, email or password. It is identified by a recovery code that the app shows you and keeps in your device’s secure keychain. On the server, this code is stored only as a hash.',
        'The server holds: a random account id, its creation date, the hashed code, your clients, missions, day entries with their notes, invoices and settings (reminders are not synced), and the change and deletion dates that sync needs.',
        'The app also sends your recovery code to open or renew a session, change the code or delete the backup, and a session token. As with any connection, the server sees your IP address and the type of client used.',
        'Traffic with the server is encrypted in transit (HTTPS). The backup is not end-to-end encrypted: as the operator, we are technically able to read its content.',
        'An item you delete in the app (entry, mission, invoice…) stays in the online backup, marked as deleted, until you delete that backup.',
        'The backup is kept until you delete it: it does not expire after inactivity.',
        'Without your recovery code, we cannot restore access to your backup.',
      ],
      text: 'We use this data only to provide backup and sync. We don’t sell or rent it.',
    },
    {
      id: 'hosting',
      title: 'Hosting, logs and safety copies',
      items: [
        [
          { strong: 'Host' },
          ': the server and its database are hosted by Railway, acting as our processor, in the European Union (Amsterdam, Netherlands).',
        ],
        [
          { strong: 'Technical logs' },
          ': Railway records the IP address and client type of each request and keeps them for 3 days on our current plan. The IP address is also used to limit abuse. Our server writes no per-request log.',
        ],
        [
          { strong: 'Safety copies' },
          ': the server database is copied every day, encrypted, to storage that we run ourselves. These copies are kept for about 30 days.',
        ],
      ],
    },
    {
      id: 'not',
      title: 'What we don’t do',
      items: [
        'No account, email address or password is required to use the app.',
        'No advertising, and no advertising identifiers are used.',
        'No advertising, analytics or crash-reporting SDK, and no tracking.',
        'We don’t sell or rent your data, and we don’t share it for anything beyond the hosting described above.',
        'Public holidays are calculated on the device; no network request is made for them.',
      ],
    },
    {
      id: 'export',
      title: 'Exports & sharing',
      text: 'You can export your data as three CSV files, or a PDF statement. Exports are created on your device, then saved to the folder you choose or handed to Android’s share sheet. Where the file goes next (email, Google Drive, another app) is your choice, and that destination’s own privacy policy applies. The app only reads the files you choose to import.',
    },
    {
      id: 'device-backup',
      title: 'Android backups',
      items: [
        'If Android backup is turned on in your phone, Android may copy Tessel’s data and settings to your Google account backup, or transfer them to a new device. This is managed by Google and can be turned off in your phone’s backup settings.',
        'It never contains the recovery code or the session token.',
        'On a new phone, if you used the online backup, enter your code with “Restore from a recovery code” to reconnect to it. “Turn on backup” would create a second account and leave the old one on the server.',
      ],
    },
    {
      id: 'perms',
      title: 'Permissions',
      text: 'Tessel uses Internet and network state access for the online backup, notifications (asked when you turn a reminder on) and start-up of the phone to reschedule those reminders. Reminders are created on the device: no server sends them. The app does not access your location, contacts, camera or microphone.',
    },
    {
      id: 'delete',
      title: 'Delete your account and data',
      intro:
        'Your Tessel “account” is the online backup. Uninstalling the app, “Stop syncing on this phone” and erasing only this phone do not delete it.',
      items: [
        [
          { strong: 'In the app' },
          ': open Settings › Backup & sync, tap “Delete online backup” and confirm. The data on the phone is kept. If the phone is no longer syncing, first use “Restore from a recovery code”.',
        ],
        [
          { strong: 'Everything at once' },
          ': Settings › Data › “Erase the data on this phone”, then “Erase phone and online backup”.',
        ],
        [
          { strong: 'Without the app' },
          ': email tessel@yasd.io, ask for deletion and give your recovery code. Only send that code for a deletion. We delete the account, then your email once the request is handled.',
        ],
        [
          { strong: 'Without the code' },
          ': we cannot verify that an account is yours, so we do not delete it. A client name is not proof.',
        ],
        [
          { strong: 'What is deleted' },
          ': the account and every synced record (clients, missions, day entries, invoices, settings), including items you had already deleted in the app.',
        ],
        [
          { strong: 'What remains' },
          ': encrypted safety copies for about 30 days; the host’s logs for 3 days; the data on your phone, the Android backup in your Google account and the files you exported, which stay in your hands.',
        ],
        [
          { strong: 'Restoring a safety copy' },
          ': for a request received by email, we keep the random account id and the deletion date for as long as a safety copy may hold the account (about 30 days), so that we can delete it again if a copy is restored. Restoring a copy may bring back an account deleted since then in another way, for example in the app: delete it again with your recovery code, in the app or by email.',
        ],
      ],
      text: 'Without the online backup, we hold none of this data: erase what is on the phone in Settings › Data, or uninstall the app. If Android backup is on, reinstalling may bring the data back: turn it off or delete that backup in your phone’s settings.',
    },
    {
      id: 'kids',
      title: 'Children',
      text: 'Tessel is a professional tool for self-employed workers and is not directed at children under 13 (or under 16 where local law requires). We do not knowingly process children’s data.',
    },
    {
      id: 'site',
      title: 'This website',
      text: 'This website uses no cookies and no analytics; only your language choice is remembered in your browser. Our hosting provider, GitHub Pages, may keep standard technical logs (such as IP address and browser type) for security, under its own policy.',
    },
    {
      id: 'rights',
      title: 'Your rights',
      intro:
        'Legal bases under the GDPR: the online backup is there to provide the service you ask for (performance of a contract); logs and abuse limiting rest on our legitimate interest in keeping the service secure.',
      text: 'You have the right to access, correct, delete and export your personal data, and to restrict or object to its processing. You can exercise most of these in the app (edit, CSV export, delete the backup) or by writing to tessel@yasd.io. You may also lodge a complaint with your data protection authority (in France, the CNIL).',
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      text: 'If the way Tessel handles data changes, we will update this page and the effective date above before the change ships, and mention it in the app’s release notes.',
    },
    {
      id: 'contact',
      title: 'Contact',
      text: 'Questions about this policy or your privacy? Write to YASD. Requests received by email are deleted once handled.',
    },
  ],
  policyContactLabel: 'Write to tessel@yasd.io',
};

const COPY: Record<Lang, Copy> = { fr, en };

// French for any French browser language, English for everything else.
const detectLang = (): Lang => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // Storage can be blocked; fall through to the browser language.
  }
  const languages = navigator.languages.length > 0 ? navigator.languages : [navigator.language];
  return languages.some((l) => l.toLowerCase().startsWith('fr')) ? 'fr': 'en';
};

interface I18n {
  lang: Lang;
  t: Copy;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

const Context = createContext<I18n | null>(null);

export const I18nProvider: React.FC<{ page: Page; children: React.ReactNode }> = ({
  page,
  children,
}) => {
  const [lang, setLangState] = useState<Lang>(detectLang);
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = page === 'privacy' ? t.policyDocumentTitle : t.documentTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', page === 'privacy' ? t.policyDescription : t.description);
  }, [lang, t, page]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not persisted; the choice still applies for this visit.
    }
  }, []);

  const toggle = useCallback(() => {
    setLang(lang === 'fr' ? 'en': 'fr');
  }, [lang, setLang]);

  const value = useMemo(() => ({ lang, t, setLang, toggle }), [lang, t, setLang, toggle]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = (): I18n => {
  const value = useContext(Context);
  if (!value) throw new Error('useI18n must be used inside I18nProvider');
  return value;
};
