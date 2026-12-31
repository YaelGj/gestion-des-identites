# TP6 · Le plan d'audit de Nadège

Yaël Grosjean — yael.grosjean@protonmail.com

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
