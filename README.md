# API Jeux Vidéo

API REST de gestion d'une collection de jeux vidéo joués, réalisée dans le cadre du TP noté
« Architecture d'API » (Ynov, Bachelor 2).

**Stack :** TypeScript, Node.js, Express 5, SQLite (better-sqlite3), OpenAPI / Swagger UI, Bruno.

## Prérequis

- Node.js LTS (testé avec Node 24)
- Bruno, pour lancer la collection de tests

## Installation et lancement

```bash
npm install
npm run dev
```

| Adresse | Contenu |
|---|---|
| http://localhost:3000/ | Vérification que l'API fonctionne |
| http://localhost:3000/api/games | Liste des jeux |
| http://localhost:3000/api/docs | Documentation Swagger UI |

Version compilée : `npm run build`, puis `npm start`.

## Base de données

La base `src/database/game.db` n'est pas versionnée (exclue par `.gitignore`, comme le demande le TP).
**Elle est créée automatiquement au premier lancement** :

1. `schema.sql` crée la table `games` et ses contraintes (exécuté à chaque démarrage, sans effet si elle existe).
2. `seed.sql` insère 10 jeux de démonstration, **uniquement si la base vient d'être créée**.

Pour repartir d'une base neuve : arrêter le serveur, supprimer `src/database/game.db`, relancer.

> Fermer DB Browser for SQLite (ou enregistrer ses modifications) avant de lancer l'API :
> une modification non enregistrée verrouille le fichier.

## Tests avec Bruno

1. Démarrer l'API (`npm run dev`).
2. Dans Bruno : **Open Collection**, puis le dossier `docs/bruno`.
3. Sélectionner l'environnement **Local**.
4. Lancer la collection avec le **Collection Runner** : 17 requêtes.
    - `01 Scenario CRUD` : création, lecture, modification et suppression d'un jeu de test (réutilisable à volonté).
    - `02 Erreurs` : cas d'erreur du TP et vérification qu'aucune donnée invalide n'est enregistrée.

## Architecture

```text
src/
├── server.ts       Démarre le serveur HTTP
├── app.ts          Configure Express, Swagger UI et la gestion des erreurs
├── config/         Chemin racine du projet
├── routes/         Méthode + chemin → contrôleur
├── controllers/    Requête HTTP ↔ réponse HTTP
├── services/       Règles métier et validation
├── repositories/   Requêtes SQL
├── database/       Connexion, schéma et données initiales
└── models/         Modèle Game et type CreateGameInput
```

Une requête traverse les couches dans un seul sens : route → contrôleur → service → repository → SQLite.

## Ajouts par rapport au TP

Chaque ajout est signalé dans le code par le commentaire `[Ajout hors TP]`.

- **Champ `status`** : `playing` (par défaut), `paused`, `completed` et `dropped`.
- **Contraintes `CHECK` étendues** : textes non vides, année entière entre 1950 et 2100, état valide.
- **Initialisation automatique** de la base (`schema.sql` + `seed.sql`).
- **Année de sortie limitée à l'année en cours** : la collection ne contient que des jeux joués.
  *Écart volontaire avec le TP, qui autorise jusqu'à 2100.*
- **Tests Bruno supplémentaires** : année future, état invalide, absence de données incorrectes.

## Convention de commit

[Conventional Commits](https://www.conventionalcommits.org/) : `type: description`
(`feat`, `fix`, `docs`, `test`, `refactor`, `chore`).