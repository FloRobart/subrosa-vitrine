---
title: 'KeePass expliqué simplement : un fichier, un mot de passe, vos secrets à l’abri'
shortTitle: 'KeePass expliqué simplement'
description: "KeePass, .kdbx, KeePassXC, KeePassDX… Ce qu'est le format KeePass, pourquoi il est sûr, et pourquoi un format ouvert vous protège aussi de l'enfermement."
pubDate: 2026-12-10
order: 2
---

Vous avez peut-être croisé ces noms : KeePass, KeePassXC, KeePassDX, des fichiers en `.kdbx`… Derrière eux se cache une idée simple, éprouvée depuis plus de vingt ans, et sur laquelle SubRosa est construit. Voici l'essentiel, sans jargon.

## KeePass, c'est d'abord un fichier

KeePass est né en 2003 : c'est un gestionnaire de mots de passe libre et gratuit, pour Windows. Mais son héritage le plus précieux est son **format de fichier**, le `.kdbx`, que des dizaines d'applications savent aujourd'hui lire et écrire.

L'idée est la suivante : **tous vos comptes sont rangés dans un seul fichier, chiffré d'un bloc**. Sans votre mot de passe principal, ce fichier n'est qu'une suite d'octets illisibles. Vous pouvez le copier, l'envoyer ou le perdre : personne ne peut l'ouvrir sans vous.

## Que contient ce fichier ?

Un fichier KeePass contient deux parties :

- **un en-tête**, lisible par tous, qui décrit comment le fichier est chiffré : l'algorithme de chiffrement et les réglages de la dérivation de clé. Ce ne sont pas des secrets : ils servent à l'application pour savoir comment ouvrir le fichier ;
- **le contenu chiffré** : vos comptes (titre, identifiant, mot de passe, site, notes, champs supplémentaires), rangés dans des dossiers, avec l'historique de leurs modifications et une corbeille.

## Comment il est protégé

Trois mécanismes travaillent ensemble.

**La dérivation de clé.** Votre mot de passe principal n'est pas utilisé tel quel : il est transformé en clé par une fonction volontairement lente. Avec **Argon2id**, la méthode recommandée aujourd'hui, chaque essai demande aussi beaucoup de mémoire : SubRosa règle par défaut 64 Mio et 10 passes. Pour vous, l'ouverture ne prend que quelques instants. Pour un voleur qui essaie des milliards de mots de passe, chaque essai devient coûteux.

**Le chiffrement.** La clé obtenue chiffre le contenu avec **AES-256** ou **ChaCha20**, deux algorithmes standards, utilisés partout dans le monde et étudiés depuis des années.

**La vérification d'intégrité.** Le fichier est découpé en blocs, chacun accompagné d'une signature. Si un seul octet est modifié, par erreur ou par malveillance, le fichier refuse de s'ouvrir plutôt que de vous donner un contenu altéré.

## KDBX 3, KDBX 4 : quelle différence ?

Le format a évolué. La version 4, apparue en 2017, a apporté Argon2 et ChaCha20, et une meilleure protection de l'en-tête. SubRosa écrit des fichiers **KeePass 4**, et ouvre aussi les fichiers existants qui utilisent encore les anciennes fonctions de dérivation de clé, AES-KDF ou Argon2d.

## Une grande famille d'applications

Le même fichier s'ouvre dans de nombreuses applications, sur tous les systèmes :

| Système        | Applications compatibles |
| -------------- | ------------------------ |
| Android        | SubRosa, KeePassDX       |
| Windows        | KeePass, KeePassXC       |
| macOS et Linux | KeePassXC                |
| iPhone et iPad | KeePassium, Strongbox    |

Vous pouvez donc créer votre coffre avec SubRosa sur votre téléphone, et en ouvrir une copie avec KeePassXC sur votre ordinateur. C'est le même fichier, avec le même mot de passe principal.

## Pourquoi un format ouvert vous protège

Un gestionnaire de mots de passe garde ce que vous avez de plus précieux en ligne. Avec un format fermé, vos données dépendent d'une seule entreprise : si elle change ses prix, ferme ou disparaît, il ne vous reste qu'à espérer un outil d'export.

Avec KeePass, vous n'êtes **jamais enfermé** :

- le format est documenté, et lu par de nombreux logiciels indépendants ;
- votre fichier vous appartient : vous en gardez une copie où vous voulez ;
- si une application ne vous convient plus, vous en changez, et vous gardez tous vos comptes.

C'est une garantie que SubRosa vous offre dès le premier jour : si un jour il ne vous convenait plus, votre coffre vous suivrait ailleurs.

## Comment SubRosa utilise KeePass

- **À la création**, SubRosa crée un fichier KeePass 4, nommé `subrosa_keepass_<date de création>.kdbx`, dans le stockage privé de l'application : les autres applications ne peuvent pas le lire, et il est exclu des sauvegardes Android.
- **Vous avez déjà un fichier ?** « Ouvrir un fichier KeePass existant » en range une copie dans ce même stockage privé.
- **À tout moment**, vous pouvez en exporter une copie, depuis **Paramètres > Fichier KeePass**.
- **Pour les curieux**, les options avancées permettent de choisir la fonction de dérivation de clé et l'algorithme de chiffrement. Les réglages par défaut conviennent à presque tout le monde.
