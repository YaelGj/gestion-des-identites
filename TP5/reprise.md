# Repartir d'un TP4 terminé

Yaël Grosjean — yael.grosjean@protonmail.com

À suivre seulement si votre TP4 n'est pas terminé, ou si votre Codespace a disparu.

1. Demandez au formateur les deux fichiers donnés au débrief du TP4 : `grandarome-realm.json` et `config.json`.
2. Placez `grandarome-realm.json` dans `iam/reprise/` et `config.json` dans `iam/apps/tresorerie/`. Avec la VM, déposez-les sur GitHub avec « Add file », « Upload files », puis tapez `git pull` dans la VM.
3. Dans le dossier `iam`, tapez ces deux commandes. La première efface vos réglages de Keycloak.

```
docker compose down -v
REALM=./reprise/grandarome-realm.json docker compose up -d
```

Vous retrouvez le rôle `valider-paiement`, le compte de Samir et le client `tresorerie`.
Votre export `TP4/realm-export.json` ne convient pas ici : il ne contient pas les comptes.
