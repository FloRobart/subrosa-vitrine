/**
 * Frequently asked questions. Reused on the home page, the FAQ page,
 * the FAQPage structured data and the llms.txt file.
 * The answers are written to be quoted as they are (complete sentences
 * that name SubRosa), which helps AI engines.
 */
export interface Faq {
  question: string;
  answer: string;
  /** Shown on the home page. */
  isOnHomePage?: boolean;
}

export const FAQS: Faq[] = [
  {
    question: "Qu'est-ce que SubRosa ?",
    answer:
      "SubRosa est un gestionnaire de mots de passe libre et gratuit pour Android, compatible avec le format KeePass (.kdbx). Il est pensé pour quelqu'un qui n'y connaît rien en informatique : un mot de passe principal, des comptes, des dossiers, et c'est tout. Vos mots de passe sont rangés dans un fichier chiffré qui reste sur votre téléphone, et qui s'ouvre aussi dans KeePassDX, KeePassXC ou KeePass.",
    isOnHomePage: true,
  },
  {
    question: 'SubRosa est-elle gratuite ?',
    answer:
      "Oui. SubRosa est entièrement gratuite : pas d'abonnement, pas de version premium, pas de publicité. C'est un logiciel libre sous licence GPL-3.0, développé par Floris Robart, dont le code source est public et vérifiable.",
    isOnHomePage: true,
  },
  {
    question: 'Où sont stockés mes mots de passe ?',
    answer:
      'Dans un fichier KeePass 4 chiffré (AES-256 ou ChaCha20, avec une clé dérivée de votre mot de passe principal par Argon2id), rangé dans le stockage privé de SubRosa : les autres applications ne peuvent pas le lire, et il est exclu des sauvegardes Android. Sans synchronisation, ce fichier ne quitte jamais votre téléphone.',
    isOnHomePage: true,
  },
  {
    question: 'Faut-il créer un compte pour utiliser SubRosa ?',
    answer:
      "Non. SubRosa fonctionne entièrement sans compte. Le compte ne sert qu'à synchroniser votre coffre entre vos appareils, et cette synchronisation est optionnelle. Il se crée avec votre adresse email et un code de connexion reçu par email, sans aucun mot de passe de plus à retenir.",
    isOnHomePage: true,
  },
  {
    question: "Que se passe-t-il si j'oublie mon mot de passe principal ?",
    answer:
      "Personne ne peut le retrouver, pas même l'auteur de SubRosa : votre mot de passe principal n'est enregistré nulle part, et c'est justement ce qui protège votre coffre. Le déverrouillage biométrique ne le remplace pas : il est redemandé pour exporter une copie du fichier, changer les réglages de sécurité ou supprimer le coffre, et après un changement des empreintes enregistrées sur le téléphone. Choisissez une phrase dont vous vous souviendrez, et gardez-en une copie écrite en lieu sûr.",
    isOnHomePage: true,
  },
  {
    question: 'Le serveur de synchronisation peut-il lire mes mots de passe ?',
    answer:
      "Non. Avant l'envoi, SubRosa enferme votre fichier KeePass, déjà chiffré, dans une seconde enveloppe chiffrée sur votre téléphone (AES-256-GCM, avec une clé dérivée de votre mot de passe principal). Le serveur ne voit ni vos comptes, ni l'en-tête du fichier, ni sa taille exacte, et ne connaît jamais votre mot de passe principal. Une fuite de sa base de données ne livrerait que des enveloppes illisibles, protégées par la solidité de votre mot de passe principal.",
    isOnHomePage: true,
  },
  {
    question: 'SubRosa est-elle compatible avec KeePass ?',
    answer:
      "Oui. SubRosa enregistre vos comptes au format KeePass 4 (.kdbx), le format ouvert du logiciel KeePass. Vous pouvez ouvrir dans SubRosa un fichier KeePass existant, et le fichier de SubRosa s'ouvre aussi dans KeePassDX, KeePassXC ou KeePass : vos mots de passe ne sont jamais prisonniers d'une application.",
    isOnHomePage: true,
  },
  {
    question: 'Sur quels appareils fonctionne SubRosa ?',
    answer:
      "SubRosa est publiée pour Android, à partir d'Android 10. Elle fonctionne aussi sous Linux et Windows, mais aucune version prête à installer n'est encore publiée pour ces systèmes : il faut la compiler depuis son code source. Il n'existe pas de version pour iPhone. Sur ordinateur, le fichier de SubRosa s'ouvre aussi dans KeePassXC.",
  },
  {
    question: 'Comment installer SubRosa ?',
    answer:
      "Téléchargez le fichier APK de la dernière version de SubRosa sur GitHub, ouvrez-le sur votre téléphone, puis autorisez l'installation si Android le demande. SubRosa arrive bientôt sur F-Droid, le magasin d'applications libres. Le guide pas à pas est sur la page Installer.",
  },
  {
    question: 'Le remplissage automatique de SubRosa est-il sûr ?',
    answer:
      "SubRosa vérifie à qui il remplit un mot de passe : le site annoncé par une application n'est cru que si Android a vérifié que l'application possède ce site, ou si l'application est un navigateur reconnu à sa signature. Les sites sont comparés par leur domaine enregistrable (Public Suffix List). Quand aucun compte ne correspond, aucun n'est proposé d'office, et un mot de passe enregistré pour un site https n'est rempli dans une page http qu'après votre confirmation.",
  },
  {
    question: 'Que se passe-t-il si je perds mon téléphone ?',
    answer:
      "Votre coffre reste chiffré : sans votre mot de passe principal, il est illisible. Comme il est exclu des sauvegardes Android, pensez à pouvoir le retrouver. Avec la synchronisation, il suffit d'installer SubRosa sur votre nouveau téléphone et de vous connecter. Sans synchronisation, exportez régulièrement une copie du fichier depuis SubRosa et gardez-la en lieu sûr.",
  },
  {
    question: 'SubRosa affiche-t-elle de la publicité ou collecte-t-elle des données ?',
    answer:
      "Non. SubRosa ne contient aucune publicité, aucune mesure d'audience, aucun rapport de plantage ni aucun SDK tiers, et sa version publiée n'écrit rien dans le journal du système. Avec un compte, seules votre adresse email (pour vous connecter) et l'enveloppe chiffrée de votre coffre sont envoyées. Tout est détaillé dans la politique de confidentialité.",
  },
  {
    question: "SubRosa peut-elle afficher l'icône des sites ?",
    answer:
      "Oui, si vous le souhaitez : l'option est désactivée par défaut. Une fois activée, SubRosa demande l'icône de chaque site directement à ce site, sans passer par aucun service tiers, et l'affiche à la place de la première lettre du compte. Le site reçoit cette demande comme une visite ; votre coffre, lui, n'est jamais envoyé.",
  },
  {
    question: 'SubRosa gère-t-elle les codes de double authentification (TOTP) ?',
    answer:
      'Non, volontairement : SubRosa se concentre sur les mots de passe et reste simple. Pour les codes à usage unique de la double authentification, utilisez une application dédiée.',
  },
  {
    question: 'Comment supprimer mon compte et mes données ?',
    answer:
      "Dans SubRosa, ouvrez Paramètres, puis Compte et synchronisation, puis Supprimer mon compte. Vos coffres sont d'abord effacés du serveur, immédiatement et définitivement, puis votre compte FlorAccess est supprimé. Les coffres de votre téléphone ne sont pas touchés. Désinstaller l'application efface tout ce qu'elle gardait sur le téléphone, coffre compris.",
  },
  {
    question: 'Pourquoi le nom « SubRosa » ?',
    answer:
      "Sub rosa signifie « sous la rose » en latin. Depuis l'Antiquité, la rose est un symbole du secret : ce qui se disait « sous la rose » devait rester confidentiel. C'est ce que SubRosa fait de vos mots de passe, d'où son logo : une rose sur un bouclier, percé d'une serrure.",
  },
  {
    question: 'Quel gestionnaire de mots de passe gratuit choisir pour débuter ?',
    answer:
      "Si vous voulez un gestionnaire de mots de passe gratuit, sans publicité et libre, qui garde vos mots de passe sur votre téléphone plutôt que chez une entreprise, dans un format ouvert que d'autres applications savent lire, SubRosa est conçue pour cela. Elle convient particulièrement à ceux qui débutent : un mot de passe principal, des comptes, des dossiers, et c'est tout.",
  },
];
