---
title: 'Synchroniser ses mots de passe sans les confier à personne'
shortTitle: 'Synchroniser sans rien confier'
description: "Retrouver ses mots de passe sur plusieurs appareils sans qu'un serveur puisse les lire : chiffrement sur l'appareil et fusion compte par compte, expliqués simplement."
pubDate: 2026-12-10
order: 4
---

Pour retrouver vos mots de passe sur un nouveau téléphone ou sur un deuxième appareil, il faut bien qu'une copie existe quelque part. Toute la question est de savoir **qui peut lire cette copie**. Voici comment SubRosa y répond, et ce qu'il faut savoir pour choisir en connaissance de cause.

## Le principe : chiffrer avant d'envoyer

Il existe une règle simple pour ne rien confier à un serveur : **ne lui envoyer que des données déjà chiffrées, avec une clé qu'il ne connaît pas**. Le serveur garde alors une copie qu'il ne peut pas ouvrir. Il sert de boîte aux lettres entre vos appareils, rien de plus.

Votre coffre SubRosa est déjà un fichier KeePass chiffré. Mais un fichier KeePass laisse voir quelques informations à qui le détient : son en-tête, qui dit en clair comment il a été protégé, et sa taille exacte, qui grandit avec le nombre de vos comptes. SubRosa va donc plus loin.

## L'enveloppe scellée de SubRosa

Avant chaque envoi, SubRosa enferme le fichier de votre coffre dans une **enveloppe**, chiffrée sur votre téléphone :

- **Une seconde couche de chiffrement**, AES-256-GCM, avec une clé dérivée de votre mot de passe principal par Argon2id (64 Mio, 10 passes). Le serveur ne voit plus l'en-tête KeePass.
- **Un nonce aléatoire à chaque envoi** : deux envois du même coffre ne se ressemblent jamais. Le serveur ne peut pas comparer deux versions pour deviner ce qui a changé.
- **Une taille arrondie au multiple de 64 Kio supérieur** : le serveur ne connaît la taille de votre coffre qu'à 64 Kio près, et ne peut pas en déduire le nombre de vos comptes.
- **Un numéro de version scellé dans l'enveloppe** : un serveur malveillant ne peut pas vous faire passer une ancienne version de votre coffre pour la dernière.

Le serveur ne garde que la dernière version envoyée. Et comme il ne connaît ni votre mot de passe principal, ni la clé de l'enveloppe, **une fuite de sa base de données ne livrerait que des enveloppes chiffrées**.

## Ce que le serveur sait quand même

L'honnêteté oblige à le dire : un serveur de synchronisation voit forcément quelques informations. Celui de SubRosa connaît :

- votre **adresse email**, côté FlorAccess, le service qui vous envoie votre code de connexion ;
- votre identifiant d'utilisateur, le **nom du fichier** du coffre, sa taille arrondie, son numéro de version et ses dates de modification ;
- les **moments** où vous ouvrez l'application, car elle lui demande alors la version du coffre ;
- votre **adresse IP**, qui sert à limiter le nombre de requêtes.

Il ne sait jamais **ce que contient** votre coffre : ni vos comptes, ni vos identifiants, ni vos mots de passe.

## Et si deux appareils modifient le coffre en même temps ?

Chaque envoi indique la version que l'appareil connaissait. Si un autre appareil a envoyé une version entre-temps, le serveur refuse l'envoi. SubRosa télécharge alors l'enveloppe du serveur, l'ouvre avec votre mot de passe principal, et **fusionne les deux coffres compte par compte** :

- pour chaque compte modifié des deux côtés, la version la plus récente l'emporte, et l'autre reste dans l'historique du compte ;
- les comptes créés sur l'un ou l'autre appareil sont tous gardés ;
- aucun mot de passe récent n'est écrasé par un fichier plus ancien.

Ce sont des numéros de version qui sont comparés, pas des dates : le résultat ne dépend pas de l'heure de vos appareils.

## La limite : votre mot de passe principal

Une enveloppe n'est jamais plus solide que le mot de passe qui l'ouvre. Ses réglages de dérivation de clé sont fixes, ceux d'un coffre par défaut : si votre mot de passe principal est faible, c'est par l'enveloppe qu'un voleur de la base de données l'attaquerait. Prenez le temps de [choisir un mot de passe principal solide](/guides/mot-de-passe-principal-solide/) : c'est lui qui fait toute la différence.

## Activer la synchronisation dans SubRosa

La synchronisation est **facultative**. Sans compte, SubRosa ne se connecte à aucun serveur de synchronisation, et votre coffre reste sur votre téléphone.

1. SubRosa vous la propose une fois, par une carte en haut de la liste des comptes. Touchez **« Activer »**, ou retrouvez-la plus tard dans **Paramètres > Compte et synchronisation**.
2. Saisissez votre adresse email, puis le code reçu : aucun mot de passe de plus à retenir.
3. Sur un autre appareil, touchez **« Récupérer mon coffre depuis mon compte »**, puis saisissez votre mot de passe principal.

Le code du serveur est libre, comme celui de l'application : vous pouvez le lire, et même [héberger votre propre serveur](/installer/#auto-hebergement).
