import { SITE } from '../config/site';

/**
 * schema.org structured data (JSON-LD).
 * It helps Google (rich results) and AI engines understand precisely what
 * SubRosa is: a free and open source password manager, compatible with KeePass.
 */

export const toAbsoluteUrl = (path: string, site: URL | undefined) => new URL(path, site).href;

export function organization(site: URL | undefined) {
  return {
    '@type': 'Organization',
    '@id': toAbsoluteUrl('/#organization', site),
    name: SITE.name,
    url: toAbsoluteUrl('/', site),
    logo: toAbsoluteUrl('/icons/icon-512.png', site),
    email: SITE.author.email,
    founder: person(),
    sameAs: [SITE.github.app, SITE.github.server],
  };
}

export function person() {
  return {
    '@type': 'Person',
    name: SITE.author.name,
    url: SITE.author.url,
  };
}

export function website(site: URL | undefined) {
  return {
    '@type': 'WebSite',
    '@id': toAbsoluteUrl('/#website', site),
    name: SITE.name,
    url: toAbsoluteUrl('/', site),
    description: SITE.description,
    inLanguage: 'fr-FR',
    publisher: { '@id': toAbsoluteUrl('/#organization', site) },
  };
}

/** Where the app can be downloaded: F-Droid only once it has published the app. */
export function downloadUrls(): string[] {
  const fdroid = SITE.android.fdroid;
  if (!fdroid.isPublished) return [SITE.android.apk];

  return [fdroid.url, SITE.android.apk];
}

/**
 * @param screenshots ImageObject of the real screenshots already added
 *   (see getScreenshotImageObjects); the property is omitted when there is none.
 */
export function softwareApplication(site: URL | undefined, screenshots: Record<string, unknown>[] = []) {
  return {
    '@type': 'SoftwareApplication',
    '@id': toAbsoluteUrl('/#app', site),
    name: SITE.name,
    alternateName: ['Sub Rosa', 'SubRosa mots de passe'],
    description:
      'SubRosa est un gestionnaire de mots de passe libre et gratuit pour Android, compatible avec le format KeePass (.kdbx). Le coffre est un fichier chiffré (AES-256 ou ChaCha20, clé dérivée par Argon2id) qui reste dans le stockage privé du téléphone, et le mot de passe principal ne quitte jamais l’appareil. Sans publicité ni pistage, avec une synchronisation optionnelle que le serveur ne peut pas lire.',
    url: toAbsoluteUrl('/', site),
    applicationCategory: 'SecurityApplication',
    applicationSubCategory: 'Gestionnaire de mots de passe',
    operatingSystem: `${SITE.android.minimumVersion} ou plus récent`,
    inLanguage: 'fr-FR',
    isAccessibleForFree: true,
    downloadUrl: downloadUrls(),
    license: SITE.licenseUrl,
    image: toAbsoluteUrl('/og-image.png', site),
    ...(screenshots.length > 0 ? { screenshot: screenshots } : {}),
    author: person(),
    publisher: { '@id': toAbsoluteUrl('/#organization', site) },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
    },
    featureList: [
      'Coffre au format KeePass 4 (.kdbx), compatible avec KeePassDX, KeePassXC et KeePass',
      'Chiffrement AES-256 ou ChaCha20, clé dérivée par Argon2id',
      'Mot de passe principal jamais enregistré ni transmis',
      'Comptes, dossiers, corbeille et recherche',
      'Générateur de mots de passe',
      'Presse-papiers effacé automatiquement',
      'Verrouillage automatique et déverrouillage biométrique',
      'Captures d’écran interdites et application masquée dans les applications récentes',
      'Remplissage automatique des applications et des navigateurs (Android 10 et plus)',
      'Thèmes clair, sombre et personnalisés',
      'Synchronisation optionnelle chiffrée sur l’appareil, illisible par le serveur',
      'Aucune publicité, aucune mesure d’audience, aucun SDK tiers',
      'Logiciel libre (GPL-3.0)',
    ],
  };
}

export function breadcrumbs(site: URL | undefined, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Accueil', path: '/' }, ...items].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path, site),
    })),
  };
}

export function faqPage(faqs: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
