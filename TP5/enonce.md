# TP5 · Une deuxième preuve, un départ et un plan

Yaël Grosjean — yael.grosjean@protonmail.com

100 min, débrief compris.

L'essai a plu à Nadège. Elle veut protéger son propre compte, fermer celui d'Hugo Soucoupe, dont l'alternance est finie, et recevoir un plan pour tout le monde.

Vos fichiers : `TP5/rendu.md`, `TP5/briques.csv`, `TP5/contraintes.md`, `TP5/plan.md`, `TP5/reprise.md`. Remplacez chaque `TODO(...)` dans les fichiers à remettre.

## Pour redémarrer

- Pour redémarrer, ouvrez votre Codespace. Avec la VM, reconnectez-vous avec la commande `ssh` du TP4.1, puis tapez `cd` suivi du nom de votre dossier.
- Dans les deux cas, tapez `git pull` (il récupère ce que vous avez modifié sur le site de GitHub), puis `cd iam` et `docker compose up -d`.
- Si votre TP4 n'est pas terminé ou si votre Codespace a disparu (créez-en alors un comme au TP4.1), suivez TP5/reprise.md.

## TP5.1 · Imposer un code TOTP

1. Dans la console, ouvrez « Users », `nmoulin`, onglet « Details ». Dans « Required user actions », choisissez « Configure OTP », puis « Save ».
2. Dans un autre onglet, ouvrez Compta, cliquez sur « Se déconnecter » si un compte est encore connecté, puis connectez-vous avec `nmoulin`.
3. Scannez le QR code avec une application comme FreeOTP, Google Authenticator ou Microsoft Authenticator, entrez le code dans « One-time code », puis « Submit ».
4. Sans téléphone, cliquez sur « Unable to scan? » et copiez le code affiché. Dans un terminal du dossier iam, tapez `python3 outils/code_totp.py`, collez le code, puis Entrée. Recopiez le code à 6 chiffres. Laissez ce programme ouvert, la touche Entrée donne le code actuel. Ce programme sert seulement à l'essai.
5. Cliquez sur « Se déconnecter ». Prédisez à voix haute : qu'est-ce qui sera demandé ? Reconnectez-vous. Un code ne sert qu'une fois, attendez le suivant s'il est refusé.
6. Ouvrez « Authentication », onglet « Required actions », et activez « Set as default action » à la ligne « Configure OTP ». Écrivez dans TP5/rendu.md qui sera concerné.

Indice : Slide 37.

Vous devez voir : À la deuxième connexion, Keycloak demande le mot de passe, puis un code.

## TP5.2 · Fermer un compte

1. Dans un autre onglet, ouvrez Compta, cliquez sur « Se déconnecter » si un compte est encore connecté, connectez-vous avec `hsoucoupe` et laissez la page ouverte.
2. Prédisez : qu'affichera cette page après la fermeture du compte ? Écrivez-le dans TP5/rendu.md.
3. Dans la console, ouvrez « Users », `hsoucoupe`. Passez « Enabled » à « Disabled », puis confirmez avec « Disable ».
4. Ouvrez l'onglet « Sessions », cliquez sur « Logout all sessions », puis « Confirm ».
5. Rechargez la page de Compta, puis essayez de vous reconnecter. Notez ce que vous voyez dans TP5/rendu.md, « Ce que j'ai vu ».

Indice : Regardez l'onglet « Sessions » et ce qui change quand vous rechargez la page.

Vous devez voir : La nouvelle connexion est refusée avec « Account is disabled, contact your administrator. »

## TP5.3 · Comparer les quatre briques

1. Lisez TP5/contraintes.md. La première ligne de TP5/briques.csv est un exemple pris dans un théâtre, laissez-la.
2. Dans TP5/briques.csv, remplissez une ligne par brique (annuaire, SSO, MFA, provisioning), avec le besoin couvert, la facilité pour les utilisateurs, ce qu'elle protège et sa limite.
3. Dans la colonne decision, écrivez « maintenant », « plus tard » ou « non », avec une raison.

Indice : Slides 13 et 40.

Vous devez voir : Quatre lignes complètes, et chaque raison cite une contrainte du dossier.

## TP5.4 · Planifier la mise en place

1. Dans TP5/plan.md, écrivez trois étapes dans l'ordre, avec un groupe pilote, une durée et un responsable.
2. Pour chaque étape, ajoutez un critère pour continuer et un retour en arrière.
3. Écrivez ce que vous prévoyez pour aider les utilisateurs, y compris une personne sans téléphone, et pour protéger les données pendant le changement.
4. Demandez à votre binôme de vous montrer son plan, puis dites-lui une chose à corriger.
5. Enregistrez dans GitHub. Dans le Codespace, tapez `cd ..` si vous êtes dans iam, puis `git add -A`, `git commit -m "TP5"` et `git push`. Avec la VM, modifiez les fichiers sur GitHub avec le crayon.

Indice : Slide 41.

Vous devez voir : Trois étapes complètes, et une réponse pour une personne sans téléphone.

## À remettre

- `TP5/rendu.md`
- `TP5/briques.csv`
- `TP5/plan.md`
