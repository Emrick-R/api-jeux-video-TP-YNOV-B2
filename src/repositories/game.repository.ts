// Repository des jeux : exécute les requêtes SQL sur la table games et convertit les lignes en objets Game.
// Seule couche du projet qui connaît le SQL et les noms de colonnes.

import {db} from '../database/database.js';
import {Game, type CreateGameInput, type GameStatus} from '../models/game.model.js';

// Forme d'une ligne renvoyée par SQLite : noms de colonnes en snake_case.
// Interne au repository : les autres couches ne manipulent que des objets Game.
interface GameRow {
    id: number;
    title: string;
    editor: string;
    release_year: number;
    genre: string;
    rating: number;
    status: GameStatus;
}

// Données complètes d'un jeu à enregistrer. Required<> rend status obligatoire :
// la valeur par défaut est appliquée par le service, jamais ici.
export type GameData = Required<CreateGameInput>;

// Convertit une ligne SQL en Game : le seul endroit où release_year devient releaseYear (TP 1.4).
function toGame(row: GameRow): Game {
    return new Game(row.id, row.title, row.editor, row.release_year, row.genre, row.rating, row.status);
}

// Requêtes préparées une seule fois au chargement du module, puis réutilisées à chaque appel.
// "?" et "@nom" sont des emplacements : les valeurs sont transmises à part, jamais collées dans le SQL.
const selectAllStatement = db.prepare('SELECT * FROM games ORDER BY id');
const selectByIdStatement = db.prepare('SELECT * FROM games WHERE id = ?');
const insertStatement = db.prepare(
    `INSERT INTO games (title, editor, release_year, genre, rating, status)
     VALUES (@title, @editor, @releaseYear, @genre, @rating, @status)`,
);
const updateStatement = db.prepare(
    `UPDATE games
     SET title = @title,
         editor = @editor,
         release_year = @releaseYear,
         genre        = @genre,
         rating       = @rating,
         status       = @status
     WHERE id = @id`,
);
const deleteStatement = db.prepare('DELETE FROM games WHERE id = ?');

export const gameRepository = {
    // Tous les jeux, triés par identifiant (tableau vide si aucun jeu).
    findAll(): Game[] {
        // "as" indique à TypeScript la forme des lignes : better-sqlite3 ne peut pas la deviner.
        const rows = selectAllStatement.all() as GameRow[];
        return rows.map(toGame);
    },

    // Un jeu par son identifiant, ou undefined s'il n'existe pas.
    findById(id: number): Game | undefined {
        const row = selectByIdStatement.get(id) as GameRow | undefined;
        return row ? toGame(row) : undefined;
    },

    // Insère un jeu et le renvoie avec l'identifiant généré par SQLite.
    create(data: GameData): Game {
        const result = insertStatement.run(data);
        // lastInsertRowid peut être un bigint : Number() le ramène à un number classique.
        const id = Number(result.lastInsertRowid);
        return new Game(id, data.title, data.editor, data.releaseYear, data.genre, data.rating, data.status);
    },

    // Remplace toutes les données d'un jeu. Renvoie undefined si aucun jeu ne porte cet identifiant.
    update(id: number, data: GameData): Game | undefined {
        const result = updateStatement.run({id, ...data});
        // changes = nombre de lignes modifiées : 0 signifie que le jeu n'existe pas.
        if (result.changes === 0) return undefined;
        return new Game(id, data.title, data.editor, data.releaseYear, data.genre, data.rating, data.status);
    },

    // Supprime un jeu. Renvoie true si un jeu a été supprimé, false s'il n'existait pas.
    deleteById(id: number): boolean {
        return deleteStatement.run(id).changes > 0;
    },
};