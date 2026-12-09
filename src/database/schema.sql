-- Schéma de la base SQLite : crée la table des jeux et ses contraintes.
-- Exécuté dans DB Browser (TP 1.2).
-- [Ajout hors TP] Également exécuté automatiquement au démarrage de l'API.

-- IF NOT EXISTS : le script peut être relancé sans erreur si la table existe déjà.
CREATE TABLE IF NOT EXISTS games (
    -- Identifiant généré par SQLite ; AUTOINCREMENT ne réutilise jamais l'id d'un jeu supprimé.
                                     id           INTEGER PRIMARY KEY AUTOINCREMENT,

    -- [Ajout hors TP] CHECK sur les textes : trim() retire les espaces aux extrémités,
    -- donc '   ' est refusé comme ''.
                                     title        TEXT    NOT NULL CHECK (length(trim(title)) > 0),
    editor       TEXT    NOT NULL CHECK (length(trim(editor)) > 0),

    -- [Ajout hors TP] CHECK sur l'année : typeof() refuse un décimal ou un texte non numérique.
    -- Borne haute fixe : la limite « année en cours » est vérifiée par le service.
    release_year INTEGER NOT NULL CHECK (typeof(release_year) = 'integer'
    AND release_year BETWEEN 1950 AND 2100),

    -- [Ajout hors TP] CHECK sur le texte du genre.
    genre        TEXT    NOT NULL CHECK (length(trim(genre)) > 0),

    -- Note personnelle sur 10 (contrainte demandée par le TP).
    rating       REAL    NOT NULL CHECK (rating >= 0 AND rating <= 10),

    -- [Ajout hors TP] État du jeu dans la collection.
    -- DEFAULT s'applique si aucune valeur n'est fournie.
    status       TEXT    NOT NULL DEFAULT 'playing'
    CHECK (status IN ('playing', 'paused', 'completed', 'dropped'))
    );