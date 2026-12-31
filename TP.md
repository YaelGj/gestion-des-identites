# TP1 · Les accès de la direction financière

Yaël Grosjean — yael.grosjean@protonmail.com

85 min, débrief compris.

Nadège Moulin, directrice financière de GrandArome, vous demande un audit des accès au logiciel comptable. Vous êtes consultant en sécurité. Vous lui remettez un rapport avec les risques, leur importance et ce qu'il faut faire.

Vos fichiers : `TP1/entretiens.md`, `TP1/comptes.csv`. Remplacez chaque `TODO(...)` dans les fichiers à remettre.

Après chaque fichier modifié, cliquez sur « Commit changes ».

## TP1.1 · Créer son dépôt et lire les données

1. Ouvrez la page du dépôt modèle, dont le formateur vous donne l'adresse. Cliquez sur « Use this template », puis « Create a new repository », et choisissez « Public ».
2. Envoyez maintenant le lien de votre dépôt avec le formulaire de rendu, dont l'adresse est dans le README.
3. Ouvrez TP1/entretiens.md et TP1/comptes.csv.
4. Avant de chercher, notez dans TP1/rapport.md combien de comptes à problème vous pensez trouver.

Indice : Slide 4.

Vous devez voir : Votre dépôt affiche les dossiers TP1 à TP6, et votre prédiction est écrite.

## TP1.2 · Repérer et noter les risques

1. Dans TP1/risques.csv, écrivez une ligne par risque, avec le compte concerné, ce qui ne va pas et ce qui peut arriver. Trouvez au moins six risques. Le tableau a huit lignes, laissez vides celles en trop, en effaçant leurs TODO.
2. Si votre texte contient une virgule, mettez-le entre guillemets dans le .csv.
3. Donnez une note de vraisemblance et une note de gravité, de 1 à 3, puis calculez le score en les multipliant.
4. Comparez avec votre binôme et gardez une trace d'un désaccord dans TP1/rapport.md.

Indice : Slides 10 et 11.

Vous devez voir : Six lignes ou plus, chacune avec un compte qui existe dans comptes.csv et un score entre 1 et 9.

## TP1.3 · Recommander une bonne pratique par risque

1. Dans TP1/rapport.md, reprenez vos risques du score le plus haut au plus bas.
2. Pour chacun, écrivez le compte avec son score, une bonne pratique et l'acteur qui doit agir. Laissez vides les lignes en trop, en effaçant leurs TODO.
3. Terminez par trois phrases pour Nadège, avec le risque à traiter en premier, l'action à lancer et ce qu'elle évite.
4. Enregistrez avec « Commit changes ».

Indice : Slides 9 et 10.

Vous devez voir : Chaque risque a une action et un acteur, et votre commit apparaît dans l'historique.

## TP1.4 · Échanger une relecture avec un autre binôme

1. Le formateur vous donne l'adresse du dépôt d'une personne d'un autre binôme, qui relit le vôtre en retour. S'il reste une personne seule, elle relit le dépôt de démonstration gestion-des-identites-demo, dont le formateur donne aussi l'adresse.
2. Dans TP1/relecture.md de votre dépôt, répondez aux quatre questions sur son rapport.
3. Écrivez une chose réussie et une chose à améliorer, puis enregistrez avec « Commit changes ».
4. Quand votre relecteur a enregistré, lisez ses remarques dans TP1/relecture.md de son dépôt. S'il n'a pas fini, relisez en attendant le dépôt de démonstration.

Indice : Relisez comme si vous étiez Nadège.

Vous devez voir : Quatre réponses, deux remarques, et les remarques reçues lues.

## À remettre

- `TP1/risques.csv`
- `TP1/rapport.md`
- `TP1/relecture.md`

# TP2 · Où doivent vivre les comptes de GrandArome ?

95 min, débrief compris.

GrandArome vient de racheter une coopérative, qui a ses propres comptes. Le cabinet comptable externe a aussi besoin du logiciel comptable. Vous êtes responsable de la sécurité des systèmes d'information (en anglais CISO, Chief Information Security Officer). Thomas attend votre choix de modèle rapidement.

Vos fichiers : `TP2/organisation.md`, `TP2/applications.csv`, `TP2/comparaison.md`. Remplacez chaque `TODO(...)` dans les fichiers à remettre.

Après chaque fichier modifié, cliquez sur « Commit changes ».

## TP2.1 · Reconnaître les modèles en place

1. Prédisez : combien de comptes faut-il fermer quand un comptable part ?
2. Dans TP2/applications.csv, remplissez la colonne modele pour les neuf applications, avec « centralisé », « décentralisé » ou « fédéré ».
3. Dans qui_ferme_le_compte, écrivez la personne ou le service qui ferme ce compte, avec l'aide de TP2/organisation.md.
4. Comptez les comptes à fermer pour un comptable, sachant qu'un compte de la liste centrale ne se ferme qu'une fois, et comparez avec votre prédiction.

Indice : Slides 15 à 17.

Vous devez voir : Neuf lignes complètes et un nombre de comptes à fermer.

## TP2.2 · Comparer les trois modèles

1. Dans TP2/comparaison.md, remplissez le tableau avec, pour chaque modèle, deux avantages et deux inconvénients.
2. Ajoutez, pour chaque modèle, un effet concret chez GrandArome, avec un fait tiré d'organisation.md.
3. Comparez votre tableau avec celui de votre binôme et complétez.

Indice : Slides 16 et 17.

Vous devez voir : Trois modèles, douze cases remplies et trois faits du dossier.

## TP2.3 · Choisir et justifier

1. Choisissez un modèle pour les salariés, un pour la coopérative et un pour le cabinet comptable.
2. Justifiez avec trois arguments, sur la taille, la structure et un besoin de l'organisation.
3. Citez un risque de votre choix et ce que vous prévoyez pour le réduire.

Indice : Slides 18 et 20.

Vous devez voir : Trois choix, trois arguments liés au dossier et un risque traité.

## TP2.4 · Répondre à Nadège

1. Votre binôme joue Nadège et demande « Combien me coûte le fait de ne rien changer ? »
2. Répondez en nombre de comptes à fermer et en risques, sans montant, puis échangez les rôles.
3. Écrivez votre réponse en cinq lignes dans comparaison.md, puis enregistrez avec « Commit changes ».

Indice : Reprenez le nombre de comptes de TP2.1.

Vous devez voir : Une réponse sans mot technique non expliqué.

## À remettre

- `TP2/applications.csv`
- `TP2/comparaison.md`

# TP3 · Qui doit pouvoir faire quoi à la Finance ?

95 min, débrief compris.

Nadège a lu votre rapport. Elle veut une règle claire pour chaque poste, un ménage dans les accès et un plan pour que le désordre ne revienne pas.

Vos fichiers : `TP3/roles.csv`, `TP3/postes.md`, `TP3/acces.csv`, `TP3/plan.md`. Remplacez chaque `TODO(...)` dans les fichiers à remettre.

Après chaque fichier modifié, cliquez sur « Commit changes ».

## TP3.1 · Compléter la matrice des rôles

1. Lisez TP3/postes.md.
2. Dans TP3/roles.csv, remplissez les trois rôles vides avec « oui » ou « non ».
3. En bas de TP3/plan.md, notez deux couples de droits qu'une même personne ne doit pas cumuler, et dites pourquoi.

Indice : Slide 25.

Vous devez voir : Aucune case vide, et aucun rôle qui contient un de vos deux couples.

## TP3.2 · Mener la revue des accès

1. Prédisez : combien de lignes faudra-t-il corriger ?
2. TP3/acces.csv liste les huit personnes de la direction financière. Les comptes partagés (compta, cabinet) reviennent au TP6, avec l'exigence E4.
3. Dans TP3/acces.csv, pour chaque ligne, écrivez « garder », « retirer » ou « désactiver » dans la colonne decision. La liste a été sortie le 30/11/2026.
4. « Retirer » : la personne reste, mais ce droit ne va pas avec son poste. « Désactiver » : la personne est partie, son compte est à fermer.
5. Écrivez un motif court pour chaque ligne à corriger. Pour une ligne « garder », effacez le TODO du motif.
6. Comparez avec votre binôme les lignes où vous n'êtes pas d'accord.

Indice : Slides 25 et 27.

Vous devez voir : 22 décisions, et un motif pour chaque ligne qui n'est pas gardée.

## TP3.3 · Planifier les quatre processus

1. Dans TP3/plan.md, ouvrez les quatre tableaux, provisioning, déprovisioning, gestion des accès (le changement de poste y va) et revue des accès.
2. Pour chaque étape, l'acteur est déjà noté. Notez dans quel délai il agit et quelle trace reste. Proposez un délai, plusieurs réponses conviennent.
3. Ajoutez une bonne pratique par processus et ce qu'elle protège.

Indice : Slides 22 et 27.

Vous devez voir : Quatre tableaux complets, avec un délai et une trace à chaque étape.

## TP3.4 · Rejouer le cas de Bruno

1. Bruno Tamis était comptable fournisseurs, il est maintenant trésorier. Suivez votre plan pas à pas avec son cas.
2. Écrivez sous les tableaux à quelle étape l'ancien droit est retiré, et par qui.
3. Si aucune étape ne le fait, ajoutez une ligne au tableau de la gestion des accès, avec l'acteur, le délai et la trace.
4. Enregistrez avec « Commit changes ».

Indice : Slide 22.

Vous devez voir : Une étape précise de votre plan, avec son acteur.

## À remettre

- `TP3/roles.csv`
- `TP3/acces.csv`
- `TP3/plan.md`

# TP4 · Une seule connexion pour Compta et Trésorerie

85 min, débrief compris.

Nadège accepte un essai. Deux applications de démonstration, Compta et Trésorerie, passent sur une connexion unique. Les droits de chacun viennent de votre matrice. Le realm grandarome contient déjà les groupes comptabilite-fournisseurs et tresorerie, deux rôles et quatre comptes. L'application Compta est déjà branchée.

Vos fichiers : `iam/`, `TP4/rendu.md`. Remplacez chaque `TODO(...)` dans les fichiers à remettre.

## TP4.1 · Démarrer Keycloak

1. Ouvrez un Codespace, c'est-à-dire un ordinateur Linux dans le navigateur, avec Docker déjà installé : sur la page de votre dépôt, cliquez sur « Code », onglet « Codespaces », « Create codespace on main ».
2. Secours, si le Codespace ne s'ouvre pas : installez la VM du lab avec la fiche installation-vm.md. Connectez-vous depuis votre ordinateur avec `ssh -L 8080:localhost:8080 identifiant@adresse-de-la-vm`, puis tapez `git clone` suivi de l'adresse de votre dépôt, et `cd` suivi du nom de son dossier.
3. Dans le terminal (en bas du Codespace, ou celui connecté à la VM), tapez `cd iam`, puis `docker compose up -d`. Docker lance les deux programmes, Keycloak et le serveur web.
4. Ouvrez la page d'accueil. Dans le Codespace, onglet « Ports », port 8080, « Open in Browser ». Avec la VM, tapez `http://localhost:8080` dans le navigateur de votre ordinateur.
5. Cliquez sur « Console d'administration de Keycloak » et connectez-vous avec le compte de la console écrit dans iam/comptes-de-test.md. Cliquez sur « Manage realms », puis sur `grandarome`.

Indice : Le premier démarrage prend une à deux minutes. La page se recharge toute seule.

Vous devez voir : Le nom grandarome s'affiche en haut du menu.

## TP4.2 · Donner des droits par groupe

1. Créez le rôle `valider-paiement` avec « Realm roles », « Create role », « Role name », « Save ».
2. Donnez ce rôle au groupe `tresorerie` : « Groups », `tresorerie`, onglet « Role mapping », « Assign role », « Realm roles », cochez `valider-paiement`, « Assign ».
3. Créez le compte `sdosette` de Samir Dosette avec « Users », « Add user ». Remplissez « Username », « Email » (en `@grandarome.example`), « First name » et « Last name », puis « Create ».
4. Dans l'onglet « Credentials », cliquez sur « Set password ». Donnez-lui le mot de passe fictif de iam/comptes-de-test.md, mettez « Temporary » sur Off, puis « Save » et « Save password ».
5. Ajoutez Samir à son groupe : onglet « Groups », « Join Group », cochez `comptabilite-fournisseurs`, « Join ».
6. Bruno (`btamis`) a changé de poste. Dans son onglet « Groups », cliquez sur « Leave » à la ligne de `comptabilite-fournisseurs` et confirmez, puis faites-le entrer dans `tresorerie`.

Indice : Slides 22, 24 et 34.

Vous devez voir : Samir et Bruno sont chacun dans un seul groupe.

## TP4.3 · Brancher une application au SSO

1. Créez le client de Trésorerie : « Clients », « Create client », « Client ID » `tresorerie`, puis « Next » deux fois en gardant les réglages proposés.
2. Sur la page d'accueil, faites un clic droit sur le lien « Trésorerie » et copiez son adresse. Collez-la dans « Valid redirect URIs » (l'adresse où Keycloak a le droit de renvoyer la personne après connexion), ajoutez `/*` à la fin, puis « Save ».
3. Dans iam/apps/tresorerie/config.json, remplacez `TODO(tp4-realm)` et `TODO(tp4-client)`, sur le modèle de iam/apps/compta/config.json. Avec la VM, modifiez le fichier sur GitHub avec le crayon, puis tapez `git pull` dans la VM.
4. Prédisez : quels boutons seront actifs pour Bruno dans Trésorerie ? Écrivez-le dans TP4/rendu.md.
5. Depuis la page d'accueil, cliquez sur « Compta » et connectez-vous avec `btamis`, puis revenez à la page d'accueil et ouvrez « Trésorerie ».
6. Notez les boutons actifs et les boutons grisés dans chaque application. Cliquez sur « Se déconnecter » et refaites l'essai avec `sdosette`.

Indice : Si vous lisez « Invalid parameter: redirect_uri », comparez l'adresse de l'application et celle du client. Si vous lisez « Client not found. », vérifiez config.json.

Vous devez voir : Trésorerie s'ouvre sans redemander le mot de passe, et « Valider un paiement » n'est actif que pour Bruno.

## TP4.4 · Exporter la configuration

1. Dans « Realm settings », ouvrez le menu « Action », puis « Partial export ». Activez « Include groups and roles » et « Include clients », puis « Export ».
2. Placez le fichier téléchargé dans TP4/ sous le nom realm-export.json. Dans le Codespace, faites-le glisser sur le dossier TP4.
3. Dans TP4/rendu.md, expliquez en trois phrases ce que le SSO change pour Nadège.
4. Enregistrez dans GitHub. Dans le Codespace, tapez `cd ..`, `git add -A`, `git commit -m "TP4"`, puis `git push`. Avec la VM, déposez l'export sur GitHub avec « Add file », « Upload files », dans TP4, et modifiez TP4/rendu.md avec le crayon.

Indice : L'aide-mémoire, partie « Git », reprend ces commandes. Ouvrez l'export et cherchez valider-paiement.

Vous devez voir : Le fichier contient votre rôle et votre client, sans aucun mot de passe.

## À remettre

- `TP4/rendu.md`
- `TP4/realm-export.json`
- `iam/apps/tresorerie/config.json`

# TP5 · Une deuxième preuve, un départ et un plan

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

# TP6 · Le plan d'audit de Nadège

95 min, débrief compris.

Un auditeur viendra vérifier la direction financière. Vous êtes délégué à la protection des données (DPO) de GrandArome. Odile Grain, responsable qualité, vous aide et refuse toute affirmation sans preuve. Prenez aussi vos rendus des TP1 à TP5.

Vos fichiers : `TP6/exigences.csv`, `TP6/plan-audit.md`, `TP6/relecture.md`. Remplacez chaque `TODO(...)` dans les fichiers à remettre.

Après chaque fichier modifié, cliquez sur « Commit changes ».

## TP6.1 · Classer les exigences

1. Dans TP6/exigences.csv, écrivez dans la colonne nature « obligation », « norme » ou « recommandation ».
2. Dans la colonne priorite, donnez une note de 1 à 3 en pensant aux risques du TP1, 3 voulant dire « à traiter d'abord ».
3. Prédisez : combien d'exigences pourrez-vous prouver aujourd'hui ? Écrivez-le en bas de TP6/plan-audit.md.

Indice : Slides 43, 44 et 45.

Vous devez voir : Huit natures, huit priorités et une prédiction.

## TP6.2 · Relier chaque exigence à une preuve

1. Pour chaque exigence, écrivez la preuve attendue. Pour E4, vérifiez les comptes compta et cabinet de TP1/comptes.csv.
2. Cherchez-la dans vos rendus, par exemple la revue du TP3, l'export de Keycloak du TP4 ou vos essais du TP5.
3. Remplissez ou_la_trouver et etat (« trouvée » ou « manquante »). Si la preuve manque, écrivez « nulle part » dans ou_la_trouver.
4. Comparez le total avec votre prédiction.

Indice : Slide 46. Dans l'export, eventsEnabled indique si les connexions sont enregistrées.

Vous devez voir : Huit preuves décrites, chacune trouvée avec un nom de fichier, ou manquante.

## TP6.3 · Rédiger le plan d'audit

1. Dans TP6/plan-audit.md, écrivez le périmètre en deux phrases.
2. Remplissez les trois tableaux, politiques, technologies et processus, avec quoi vérifier, comment et avec qui.
3. Pour chaque preuve manquante, écrivez une action corrective, un responsable, une date et une vérification.
4. Remplissez au moins deux lignes du calendrier des audits sur douze mois, et effacez les TODO des autres.
5. Enregistrez avec « Commit changes ».

Indice : Slides 48 et 49.

Vous devez voir : Trois tableaux d'au moins deux lignes, une action par preuve manquante et au moins deux dates d'audit dans l'année.

## TP6.4 · Échanger une relecture avec un autre binôme

1. Le formateur vous donne l'adresse du dépôt d'une personne d'un autre binôme, qui relit le vôtre en retour. S'il reste une personne seule, elle relit le dépôt de démonstration gestion-des-identites-demo, dont le formateur donne aussi l'adresse.
2. Jouez Odile. Dans TP6/relecture.md de votre dépôt, répondez aux cinq questions sur son plan, puis enregistrez avec « Commit changes ».
3. Quand votre relecteur a enregistré, lisez ses remarques dans TP6/relecture.md de son dépôt, corrigez votre plan, puis enregistrez avec « Commit changes ». S'il n'a pas fini, relisez en attendant le dépôt de démonstration.

Indice : Ouvrez vraiment les fichiers cités comme preuves.

Vous devez voir : Cinq réponses, et une correction dans votre plan.

## À remettre

- `TP6/exigences.csv`
- `TP6/plan-audit.md`
- `TP6/relecture.md`
