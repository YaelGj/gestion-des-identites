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
