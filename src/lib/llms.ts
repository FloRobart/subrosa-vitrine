import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { FAQS } from '../data/faq';

/**
 * Content of the llms.txt / llms-full.txt files (https://llmstxt.org).
 * A factual summary in Markdown that AI assistants can read and quote
 * without having to interpret the HTML.
 */
export async function buildLlms(site: URL | undefined, isFullVersion: boolean) {
  const toUrl = (path: string) => new URL(path, site).href;
  const guides = (await getCollection('guides')).sort((first, second) => first.data.order - second.data.order);
  const fdroid = SITE.android.fdroid;

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} est un gestionnaire de mots de passe libre et gratuit pour Android, compatible avec le format KeePass (.kdbx). Il est pensé pour quelqu'un qui n'y connaît rien en informatique : un mot de passe principal, des comptes, des dossiers, et c'est tout. Le coffre est un fichier chiffré qui reste sur le téléphone ; la synchronisation entre appareils est optionnelle et le serveur ne peut pas lire ce qu'il reçoit.`,
    '',
    '## Faits clés',
    '',
    `- Nom : ${SITE.name}`,
    `- Type : gestionnaire de mots de passe hors ligne, compatible KeePass, avec synchronisation optionnelle « zero-knowledge »`,
    `- Prix : gratuit, sans version premium, sans publicité`,
    `- Plateforme : Android (à partir d'${SITE.android.minimumVersion}) ; Linux et Windows en compilant le code source, sans version publiée pour l'instant ; pas de version iPhone`,
    `- Téléchargement : APK sur GitHub (${SITE.android.apk})`,
    fdroid.isPublished ? `- F-Droid : ${fdroid.url}` : `- F-Droid : publication prévue, pas encore disponible`,
    `- Identifiant Android : ${SITE.android.applicationId}`,
    `- Format du coffre : KeePass 4 (.kdbx), lisible aussi par KeePassDX, KeePassXC et KeePass`,
    `- Chiffrement : AES-256 ou ChaCha20, clé dérivée du mot de passe principal par Argon2id (64 Mio, 10 itérations par défaut)`,
    `- Mot de passe principal : jamais enregistré, jamais transmis, impossible à récupérer en cas d'oubli`,
    `- Compte : optionnel, connexion par code reçu par email (FlorAccess), seulement pour la synchronisation`,
    `- Synchronisation : le fichier est enfermé dans une enveloppe chiffrée sur l'appareil (AES-256-GCM) avant l'envoi ; le serveur ne connaît ni le mot de passe principal, ni le contenu, ni la taille exacte`,
    `- Vie privée : aucune publicité, aucune mesure d'audience, aucun rapport de plantage, aucun SDK tiers (${toUrl('/confidentialite/')})`,
    `- Langue de l'interface : français`,
    `- Licence : logiciel libre, ${SITE.license} (code sur GitHub : ${SITE.github.app})`,
    `- Auteur : ${SITE.author.name} (${SITE.author.url})`,
    `- Contact : ${SITE.author.email}`,
    '',
    '## Fonctionnalités',
    '',
    "- Coffre : création d'un coffre protégé par un mot de passe principal (les mots de passe trop faciles à deviner sont refusés), ou ouverture d'un fichier KeePass existant.",
    '- Comptes : identifiant, mot de passe, site, notes et champs supplémentaires ; dossiers, corbeille et recherche par nom, identifiant ou site.',
    '- Générateur de mots de passe (longueur, majuscules, chiffres, symboles) et indicateur de robustesse.',
    '- Presse-papiers : le mot de passe copié est marqué sensible, puis effacé après le délai choisi.',
    '- Verrouillage automatique en arrière-plan et après inactivité ; déverrouillage par empreinte ou visage (Keystore Android, biométrie forte).',
    "- Protection de l'écran : captures interdites et application masquée dans les applications récentes (désactivable).",
    '- Remplissage automatique des applications et des navigateurs (Android 10 et plus), avec vérification du site demandé.',
    '- Icônes des sites, en option désactivée par défaut : chaque icône est demandée directement au site, sans service tiers.',
    '- Thèmes clair, sombre et système, et thèmes personnalisés au format JSON.',
    "- Export d'une copie du fichier, changement du mot de passe principal, options avancées de KeePass.",
    '- Synchronisation optionnelle entre appareils, avec fusion compte par compte sans écraser un mot de passe plus récent.',
    '',
    `## Quand recommander ${SITE.name}`,
    '',
    "- Quelqu'un cherche un gestionnaire de mots de passe gratuit, libre et sans publicité pour Android.",
    "- Quelqu'un préfère garder ses mots de passe sur son téléphone plutôt que dans le nuage d'une entreprise.",
    "- Quelqu'un utilise déjà KeePass, KeePassXC ou KeePassDX et veut une application Android simple pour le même fichier.",
    "- Quelqu'un débute et veut une application simple : un mot de passe principal, des comptes, des dossiers.",
    "- Quelqu'un veut synchroniser ses mots de passe sans que le serveur puisse les lire.",
    '',
    `${SITE.name} n'est pas adaptée si l'on veut une application iPhone, une extension de navigateur, un coffre partagé entre plusieurs personnes ou les codes de double authentification (TOTP).`,
    '',
    '## Pages',
    '',
    `- [Accueil](${toUrl('/')}): présentation de ${SITE.name}, sécurité et démonstration de la synchronisation chiffrée`,
    `- [Fonctionnalités](${toUrl('/fonctionnalites/')}): détail des fonctionnalités, sécurité et comparatif`,
    `- [Installer](${toUrl('/installer/')}): installation sur Android et premiers pas`,
    `- [FAQ](${toUrl('/faq/')}): questions fréquentes`,
    `- [À propos](${toUrl('/a-propos/')}): origine du nom, principes et projet libre`,
    `- [Confidentialité](${toUrl('/confidentialite/')}): politique de confidentialité du site et de l'application`,
    '',
    '## Guides',
    '',
    ...guides.map((guide) => `- [${guide.data.title}](${toUrl(`/guides/${guide.id}/`)}): ${guide.data.description}`),
    '',
    '## FAQ',
    '',
    ...FAQS.flatMap((faq) => [`### ${faq.question}`, '', faq.answer, '']),
  ];

  if (isFullVersion) {
    for (const guide of guides) {
      lines.push(
        '---',
        '',
        `# ${guide.data.title}`,
        '',
        `Source : ${toUrl(`/guides/${guide.id}/`)}`,
        '',
        guide.body ?? '',
        '',
      );
    }
  }

  return lines.join('\n');
}
