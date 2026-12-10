---
title: "Choisir un mot de passe principal solide, et ne jamais l'oublier"
shortTitle: 'Mot de passe principal solide'
description: "Le mot de passe principal protège tous les autres. Comment en choisir un vraiment solide, facile à retenir, et ce qu'il faut faire pour ne jamais le perdre."
pubDate: 2026-12-10
order: 1
---

Dans un gestionnaire de mots de passe, un seul mot de passe protège tous les autres : le **mot de passe principal**. C'est le seul que vous devez retenir. C'est aussi le seul que personne ne pourra réinitialiser pour vous, pas même l'auteur de l'application. Il mérite donc quelques minutes de réflexion.

## Pourquoi il compte autant

Imaginez qu'un voleur mette la main sur le fichier de votre coffre : en volant votre téléphone, une copie exportée, ou la base de données d'un serveur. Le fichier est chiffré, il ne peut donc rien en lire. Mais il peut essayer des mots de passe, encore et encore, sur son propre ordinateur, sans que personne ne l'arrête.

Pour le freiner, SubRosa transforme votre mot de passe en clé avec **Argon2id**, une méthode volontairement lente et gourmande en mémoire : chaque essai coûte 64 Mio de mémoire et plusieurs passes de calcul. Un voleur fait donc beaucoup moins d'essais par seconde. Mais aucun frein ne sauve un mot de passe qui fait partie des premiers essayés.

## Ce qui rend un mot de passe facile à deviner

Un attaquant n'essaie pas des lettres au hasard. Il commence par ce que les gens choisissent vraiment :

- les mots de passe les plus courants : `123456`, `azerty`, `motdepasse`, `soleil`… ;
- les prénoms et les mots du dictionnaire, avec une majuscule au début et un chiffre à la fin ;
- les dates, surtout les dates de naissance : `14071992` ;
- les suites de touches du clavier : `azertyuiop`, `qsdfgh` ;
- les lettres remplacées par des chiffres ou des symboles : `p@ssw0rd`, `M4rie` ;
- les répétitions et les suites : `aaaaaa`, `abcdef`, `13579`.

Un mot de passe comme `Marie1985!` a l'air compliqué : une majuscule, des chiffres, un symbole. Pourtant, il combine un prénom, une année et un point d'exclamation, exactement ce que les outils des attaquants essaient en premier.

## La méthode de la phrase de passe

La longueur compte bien plus que les symboles. La méthode la plus simple consiste à **tirer au hasard cinq ou six mots**, et à les mettre bout à bout :

> cactus orage velours tartine lucarne

Cette phrase est longue, facile à retenir avec une petite image mentale (un cactus sous l'orage, sur un velours, avec une tartine, près d'une lucarne), et très difficile à deviner. À condition de respecter deux règles :

1. **Les mots doivent être tirés au hasard**, par exemple en ouvrant un dictionnaire à une page au hasard, ou avec des dés. Une phrase que vous inventez vous-même, une citation ou des paroles de chanson sont beaucoup plus faciles à deviner.
2. **Ne l'utilisez nulle part ailleurs.** Votre mot de passe principal ne sert qu'à ouvrir votre coffre.

Pour vous donner une idée : avec une liste de 7 776 mots, cinq mots tirés au hasard donnent plus de 28 milliards de milliards de combinaisons. Un ordinateur qui en essaierait un milliard par seconde y passerait des centaines d'années, sans même compter le frein d'Argon2id.

## Ce que SubRosa fait pour vous aider

Quand vous créez votre coffre ou changez de mot de passe principal, SubRosa vérifie votre choix comme le ferait un attaquant :

- il demande **au moins 8 caractères** ;
- il compte les essais qu'il faudrait pour trouver le mot de passe, en connaissant les mots de passe, mots et prénoms courants (en français et en anglais, avec majuscules, chiffres à la place de lettres ou à l'envers), les suites de touches des claviers AZERTY et QWERTY, les dates, les suites et les répétitions ;
- il **refuse un mot de passe trouvé en moins de 100 millions d'essais**, environ une journée pour quelqu'un qui aurait volé le fichier, et vous explique pourquoi.

C'est un minimum, pas un objectif : visez bien au-delà. Et gardez en tête la limite de cette vérification : ses listes contiennent un millier de mots, quand un attaquant en a des dizaines de milliers. Un mot absent de ses listes est compté comme des lettres au hasard, ce qui peut le surestimer.

## Ne jamais le perdre

C'est le revers de la sécurité : **sans votre mot de passe principal, votre coffre est perdu**. Personne ne peut l'ouvrir à votre place. Quelques précautions suffisent :

- **Écrivez-le sur papier** et rangez ce papier chez vous, en lieu sûr, avec vos documents importants. Pas dans une photo, pas dans une note de votre téléphone.
- **Tapez-le souvent les premiers jours**, même si le déverrouillage par empreinte est activé : c'est la répétition qui le fixe dans la mémoire.
- **Ne comptez pas uniquement sur votre empreinte.** SubRosa vous redemandera votre mot de passe principal de temps en temps : pour exporter une copie du coffre, pour changer le déverrouillage biométrique, ou si les empreintes enregistrées sur votre téléphone changent.
- Si vous le souhaitez, confiez une copie sous enveloppe fermée à une personne de confiance.

## Et s'il a été découvert ?

Vous pensez que quelqu'un a vu votre mot de passe principal ? Changez-le dans **Paramètres > Sécurité > Changer le mot de passe principal**. Si vous synchronisez vos appareils, les autres vous demanderont lequel garder : choisissez le nouveau. Si quelqu'un a pu copier le fichier de votre coffre, changez aussi les mots de passe de vos comptes les plus importants, en commençant par votre boîte mail.
