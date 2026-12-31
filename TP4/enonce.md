# TP4 · Une seule connexion pour Compta et Trésorerie

Yaël Grosjean — yael.grosjean@protonmail.com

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
