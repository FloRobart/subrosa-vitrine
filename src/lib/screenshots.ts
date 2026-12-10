import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/**
 * Real screenshots of the SubRosa app (demonstration vault, fictitious data), shown on the
 * site and listed in the SoftwareApplication JSON-LD. They come from the store listing of the
 * app: subrosa-app/fastlane/metadata/android/fr-FR/images/phoneScreenshots/.
 *
 * To add a screenshot, drop the image in src/assets/screenshots/ with the file name given
 * below (png, jpg or webp). Until its file exists, a screenshot is simply not displayed:
 * the site always builds.
 *
 * kind:
 * - phone: portrait capture of a phone screen, displayed in a phone frame;
 * - desktop: landscape capture of a computer window.
 */
export const SCREENSHOTS = {
  vault: {
    file: 'coffre',
    kind: 'phone',
    caption: 'Le coffre',
    alt: 'Le coffre SubRosa en thème clair : une carte propose de synchroniser ses appareils, « le coffre est chiffré sur cet appareil avant l’envoi : le serveur ne peut pas le lire », puis les dossiers Achats en ligne, Banque et assurances, Réseaux sociaux et Travail, et les premiers comptes.',
  },
  accountDetails: {
    file: 'detail-du-compte',
    kind: 'phone',
    caption: 'Un compte',
    alt: 'Le compte « Boîte mail » dans SubRosa : identifiant, mot de passe masqué, site et question secrète masquée, chacun avec son bouton de copie, puis une note et les dates de création et de modification.',
  },
  passwordGenerator: {
    file: 'generateur-de-mot-de-passe',
    kind: 'phone',
    caption: 'Le générateur',
    alt: 'Le générateur de mots de passe de SubRosa : un mot de passe de 20 caractères jugé « très fort », la longueur, les majuscules, minuscules, chiffres et symboles à choisir, et le bouton « Utiliser ce mot de passe ».',
  },
  folder: {
    file: 'dossier',
    kind: 'phone',
    caption: 'Un dossier',
    alt: 'Le dossier « Banque et assurances » dans SubRosa, avec son fil d’Ariane et trois comptes : Assurance habitation, Ma banque et Mutuelle santé.',
  },
  search: {
    file: 'recherche',
    kind: 'phone',
    caption: 'La recherche',
    alt: 'La recherche de SubRosa : en tapant « ma », les comptes Assurance habitation, Boîte mail, Ma banque, Mutuelle santé et Wi-Fi maison apparaissent avec leur identifiant.',
  },
  settings: {
    file: 'parametres',
    kind: 'phone',
    caption: 'Les paramètres',
    alt: 'Les paramètres de SubRosa : le thème (clair, sombre ou importé d’un fichier JSON), puis la sécurité : verrouillage en arrière-plan après 30 secondes et sans activité après 5 minutes, effacement du presse-papiers après 30 secondes, déverrouillage biométrique.',
  },
  darkTheme: {
    file: 'theme-sombre',
    kind: 'phone',
    caption: 'Le thème sombre',
    alt: 'Le coffre SubRosa en thème sombre, avec ses dossiers et ses comptes.',
  },
} as const;

export type ScreenshotName = keyof typeof SCREENSHOTS;

const screenshotFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/screenshots/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

/** Image of a screenshot, or undefined while its file has not been added. */
export function findScreenshotImage(name: ScreenshotName): ImageMetadata | undefined {
  const expectedFileName = SCREENSHOTS[name].file;

  for (const [filePath, imageModule] of Object.entries(screenshotFiles)) {
    const fileNameWithoutExtension = filePath
      .split('/')
      .pop()
      ?.replace(/\.\w+$/, '');
    if (fileNameWithoutExtension === expectedFileName) return imageModule.default;
  }

  return undefined;
}

export function hasScreenshot(name: ScreenshotName): boolean {
  return findScreenshotImage(name) !== undefined;
}

/** Largest width used for the screenshot listed in the JSON-LD. */
const SCHEMA_IMAGE_MAX_WIDTH = 1200;

/**
 * schema.org ImageObject of every screenshot already added, for the
 * "screenshot" property of the SoftwareApplication JSON-LD.
 */
export async function getScreenshotImageObjects(site: URL | undefined) {
  const imageObjects = [];

  for (const name of Object.keys(SCREENSHOTS) as ScreenshotName[]) {
    const image = findScreenshotImage(name);
    if (!image) continue;

    const optimizedImage = await getImage({
      src: image,
      format: 'webp',
      width: Math.min(image.width, SCHEMA_IMAGE_MAX_WIDTH),
    });

    imageObjects.push({
      '@type': 'ImageObject',
      url: new URL(optimizedImage.src, site).href,
      caption: SCREENSHOTS[name].alt,
    });
  }

  return imageObjects;
}
