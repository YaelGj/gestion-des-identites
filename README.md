# gestion-des-identites

Dépôt modèle du module Gestion des identités. Vous y travaillez pour la direction financière de GrandArome, producteur de café.

Yaël Grosjean — yael.grosjean@protonmail.com

## Démarrer

1. Cliquez sur « Use this template », puis « Create a new repository », et choisissez « Public ». Donnez tout de suite le lien de votre dépôt au formateur avec le [formulaire de rendu](https://docs.google.com/forms/d/e/1FAIpQLSfwUEf-WUC0jZeu_ZUeIJf6G3VKmNRUmF8S1NQZdPnoPDcTdA/viewform).
2. Un dossier par TP, `TP1` à `TP6`. Commencez par `enonce.md`, les bonus sont dans `bonus.md`. Tous les énoncés sont aussi réunis dans `TP.md`.
3. Dans les fichiers à remettre, remplacez chaque `TODO(...)` par votre réponse. Pour modifier un fichier sur GitHub : ouvrez-le, cliquez sur le crayon, puis « Commit changes ».
4. Pour être guidé et remplir vos fichiers plus facilement : « Code », « Download ZIP », extrayez le fichier, puis ouvrez `guide-tp.html` avec Edge ou Chrome. La page montre les étapes, remplit les fichiers et dit lesquels envoyer sur GitHub. Pour un même fichier, choisissez la page ou le crayon, pas les deux.
5. Les TP4 et TP5 utilisent le dossier `iam/`, dans un Codespace ou dans la VM du lab (`installation-vm.md`).
6. À la racine : `support-cours.pdf`, le support du cours, et `cheatsheet.pdf`, l'aide-mémoire.

Le dépôt est public : n'y écrivez ni mot de passe personnel ni nom réel.

Les TP et le QCM de fin sont notés.

## Le dossier iam

| Fichier | À quoi il sert |
|---|---|
| `compose.yaml` | démarre Keycloak et le serveur web |
| `grandarome-realm.json` | les comptes, les rôles et l'application Compta de départ |
| `apps/` | la page d'accueil, Compta et Trésorerie |
| `outils/code_totp.py` | calcule un code TOTP sans téléphone |
| `comptes-de-test.md` | les identifiants d'essai |
