/**
 * Central configuration of the showcase site.
 *
 * Everything that may change (URLs, download links, host...) lives here,
 * so that it never has to be searched for in the pages.
 */
export const SITE = {
  name: 'SubRosa',
  /** Default title, used on the home page. */
  title: 'SubRosa — Gestionnaire de mots de passe libre et gratuit, compatible KeePass',
  tagline: 'Vos mots de passe, gardés sous la rose.',
  description:
    'SubRosa, gestionnaire de mots de passe libre et gratuit pour Android, compatible KeePass : un coffre chiffré qui reste sur votre téléphone, sans pub ni pistage.',
  lang: 'fr',
  locale: 'fr_FR',
  /** Navy of the logo, also the background of the app icons. */
  themeColor: '#071F39',

  /** Page where visitors get the app: the first mention of the brand in each page links to it. */
  installPath: '/installer/',

  author: {
    name: 'Floris Robart',
    url: 'https://florobart.github.io/',
    email: 'florobart.github@gmail.com',
  },

  github: {
    app: 'https://github.com/FloRobart/subrosa-app',
    server: 'https://github.com/FloRobart/subrosa-api',
    database: 'https://github.com/FloRobart/subrosa-database',
    wrapper: 'https://github.com/FloRobart/subrosa-wrapper',
    website: 'https://github.com/FloRobart/subrosa-vitrine',
    auth: 'https://github.com/FloRobart/FlorAccess_server',
  },

  android: {
    /** The CI publishes the APK in every GitHub release of the app. */
    apk: 'https://github.com/FloRobart/subrosa-app/releases/latest',
    applicationId: 'fr.subrosa.app',
    /** minSdk 29 of the app: autofill and the whole app need Android 10. */
    minimumVersion: 'Android 10',
    fdroid: {
      url: 'https://f-droid.org/packages/fr.subrosa.app/',
      /** Set to true once F-Droid has published the app: the pages then link to it. */
      isPublished: false,
    },
  },

  /** Other free projects of the same author, which share the FlorAccess sign-in. */
  siblingProjects: {
    econoris: 'https://econoris.fr',
    hollyList: 'https://decouvrir.hollylist.florobart.fr',
  },

  license: 'GPL-3.0',
  licenseUrl: 'https://www.gnu.org/licenses/gpl-3.0.html',

  /**
   * Mandatory in the legal notice (LCEN, art. 6): name, address and phone number of the host.
   * TODO: check that the SubRosa server is really hosted by this company.
   */
  host: {
    name: 'OVH SAS',
    address: '140 Quai du Sartel, 59100 Roubaix, France',
    phone: '+33 9 72 10 10 07',
    website: 'https://www.ovhcloud.com/fr/',
  },
} as const;

export const NAV = [
  { href: '/fonctionnalites/', label: 'Fonctionnalités' },
  { href: '/installer/', label: 'Installer' },
  { href: '/guides/', label: 'Guides' },
  { href: '/faq/', label: 'FAQ' },
] as const;
