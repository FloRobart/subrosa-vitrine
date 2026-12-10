---
title: 'Passer à un gestionnaire de mots de passe, pas à pas'
shortTitle: 'Passer à un gestionnaire'
description: "Vous réutilisez les mêmes mots de passe ? Comment passer à un gestionnaire sans tout changer d'un coup : par où commencer, quoi changer d'abord, et comment s'y tenir."
pubDate: 2026-12-10
order: 3
---

Le même mot de passe pour la boîte mail, la banque et le site de pizzas ? Vous n'êtes pas seul : retenir un mot de passe différent pour chacun de ses dizaines de comptes est impossible. Un gestionnaire de mots de passe règle ce problème, et il n'est pas nécessaire de tout changer en un soir. Voici une méthode progressive.

## Pourquoi réutiliser un mot de passe est risqué

Des sites se font pirater chaque semaine, y compris de très connus. Les adresses email et les mots de passe volés finissent dans d'immenses listes, que des programmes essaient ensuite automatiquement **sur tous les autres sites** : votre messagerie, votre banque, vos réseaux sociaux. C'est ce qu'on appelle le « bourrage d'identifiants ».

Autrement dit : si vous utilisez le même mot de passe partout, **votre compte le plus sûr est aussi exposé que le site le moins bien protégé** où vous vous êtes inscrit.

## Étape 1 : installer le gestionnaire et créer le coffre

Installez [SubRosa](/installer/), puis créez votre coffre. Prenez le temps de bien choisir votre mot de passe principal : c'est le seul que vous retiendrez désormais. Notre guide [Choisir un mot de passe principal solide](/guides/mot-de-passe-principal-solide/) vous y aide.

Vos mots de passe sont déjà dans un fichier KeePass ? Ouvrez-le directement : « Ouvrir un fichier KeePass existant ». Ils sont dans un autre gestionnaire ? S'il sait exporter au format KeePass, SubRosa ouvrira ce fichier. Sinon, KeePassXC, sur ordinateur, sait importer un export au format CSV et en faire un fichier KeePass. Supprimez ensuite l'export CSV, qui contient tous vos mots de passe en clair.

## Étape 2 : commencer par les comptes essentiels

Inutile de tout faire d'un coup. Commencez par les quelques comptes qui comptent vraiment, dans cet ordre :

1. **Votre boîte mail.** C'est la clé de tous les autres : chaque « mot de passe oublié » y envoie son lien de réinitialisation. Qui contrôle votre messagerie contrôle tout le reste.
2. **Votre banque** et vos moyens de paiement.
3. **Votre opérateur téléphonique**, qui reçoit vos codes par SMS.
4. **Les sites administratifs** : impôts, santé, retraite.
5. **Les sites qui gardent votre carte bancaire** et vos réseaux sociaux.

Pour chacun : connectez-vous, ouvrez la page de changement de mot de passe, et utilisez le **générateur** de SubRosa pour créer un nouveau mot de passe long et aléatoire. Enregistrez-le dans un nouveau compte, puis validez le changement sur le site.

## Étape 3 : le reste, au fil de l'eau

Pour les autres comptes, pas besoin de marathon. Chaque fois que vous vous connectez quelque part, profitez-en : changez le mot de passe et enregistrez-le dans SubRosa. En quelques semaines, la plupart de vos comptes auront leur propre mot de passe, sans effort particulier.

Le **remplissage automatique** vous facilite la vie : une fois activé, SubRosa remplit vos identifiants dans les applications et le navigateur, et peut enregistrer ceux que vous saisissez ailleurs comme nouveau compte.

## Étape 4 : ajouter la double authentification

Sur vos comptes les plus importants, activez la **double authentification** : en plus du mot de passe, le site demande un code à usage unique, envoyé par SMS ou affiché par une application dédiée. Un mot de passe volé ne suffit alors plus.

SubRosa ne génère pas ces codes, et c'est voulu : gardez-les dans une application d'authentification séparée. Ainsi, vos deux facteurs restent à deux endroits différents.

## Étape 5 : faire le ménage

Une fois vos comptes dans SubRosa :

- **Détruisez les anciennes listes** : le carnet, la note du téléphone, le fichier sur l'ordinateur où traînaient vos mots de passe.
- **Fermez les comptes dont vous ne vous servez plus** : un compte oublié est un compte qui peut fuiter.
- Si vous le souhaitez, supprimez les mots de passe enregistrés dans votre navigateur, pour n'avoir plus qu'un seul endroit à protéger.

## Les erreurs à éviter

- **Réutiliser votre mot de passe principal** ailleurs : il ne doit servir qu'à ouvrir votre coffre.
- **Garder une copie en clair** de vos mots de passe « au cas où » : un export non chiffré annule toute la protection du coffre.
- **Ne pas noter votre mot de passe principal** : sans lui, personne ne peut ouvrir votre coffre. Écrivez-le sur papier, et rangez-le en lieu sûr.
- **Allonger à l'excès les délais de verrouillage** pour gagner du temps : le déverrouillage par empreinte est tout aussi rapide, et bien plus sûr.
