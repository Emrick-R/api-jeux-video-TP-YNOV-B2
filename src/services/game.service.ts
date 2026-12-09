// Service des jeux : applique les règles métier, valide les données reçues et signale les erreurs HTTP.
// Ne connaît ni Express ni SQL : il reçoit des valeurs brutes et délègue l'accès aux données au repository.

import {GAME_STATUSES, type Game, type GameStatus} from '../models/game.model.js';
import {gameRepository, type GameData} from '../repositories/game.repository.js';

// Erreur portant un code HTTP, transformée en réponse JSON par le gestionnaire d'erreurs de app.ts (TP 3.4).
export class HttpError extends Error {
    constructor(
        public readonly status: number,
        message: string,
        public readonly details?: string[],
    ) {
        // super() appelle le constructeur de Error, qui enregistre le message.
        super(message);
        this.name = 'HttpError';
    }
}

const MIN_RELEASE_YEAR = 1950;
const MIN_RATING = 0;
const MAX_RATING = 10;

// Un ou plusieurs chiffres, sans zéro au début : refuse '3abc', '1e2', ' 3', '-1', '0' et '03'.
const ID_PATTERN = /^[1-9]\d*$/;

// Convertit l'identifiant de l'URL (toujours du texte) en entier strictement positif, ou lève une erreur 400.
function parseId(rawId: string): number {
    const id = Number(rawId);
    // isSafeInteger refuse aussi les identifiants trop grands pour être représentés exactement.
    if (!ID_PATTERN.test(rawId) || !Number.isSafeInteger(id)) {
        throw new HttpError(400, 'Identifiant invalide', ["L'identifiant doit être un entier strictement positif"]);
    }
    return id;
}

// Cherche un jeu ou lève une erreur 404.
function findOrThrow(id: number): Game {
    const game = gameRepository.findById(id);
    if (!game) throw new HttpError(404, 'Jeu introuvable');
    return game;
}

// "value is ..." : si la fonction renvoie true, TypeScript considère ensuite la valeur comme de ce type.
function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
    return typeof value === 'string' && value.trim().length > 0;
}

// [Ajout hors TP] Vérifie que la valeur est l'un des quatre états autorisés.
function isGameStatus(value: unknown): value is GameStatus {
    return typeof value === 'string' && (GAME_STATUSES as readonly string[]).includes(value);
}

// Valide le corps reçu et renvoie des données complètes et nettoyées, ou lève une erreur 400 listant tous les problèmes.
function validateGameInput(body: unknown): GameData {
    // Corps absent (pas d'en-tête JSON), tableau ou null : ce n'est pas un objet de jeu.
    if (!isObject(body)) {
        throw new HttpError(400, 'Données invalides', ['Le corps de la requête doit être un objet JSON']);
    }

    const {title, editor, releaseYear, genre, rating, status} = body;
    // [Ajout hors TP] L'année maximale est l'année en cours, recalculée à chaque requête.
    const currentYear = new Date().getFullYear();
    const errors: string[] = [];

    // Contrôles dans l'ordre des champs ; tous sont faits pour renvoyer la liste complète des erreurs.
    if (!isNonEmptyString(title)) errors.push('Le titre est obligatoire');
    if (!isNonEmptyString(editor)) errors.push("L'éditeur est obligatoire");
    // typeof === 'number' refuse "2022" : une année en texte n'est jamais convertie.
    if (typeof releaseYear !== 'number' || !Number.isInteger(releaseYear)
        || releaseYear < MIN_RELEASE_YEAR || releaseYear > currentYear) {
        errors.push(`L'année de sortie doit être un entier compris entre ${MIN_RELEASE_YEAR} et ${currentYear}`);
    }
    if (!isNonEmptyString(genre)) errors.push('Le genre est obligatoire');
    if (typeof rating !== 'number' || rating < MIN_RATING || rating > MAX_RATING) {
        errors.push(`La note doit être comprise entre ${MIN_RATING} et ${MAX_RATING}`);
    }
    // [Ajout hors TP] status est facultatif, mais s'il est présent il doit être valide.
    if (status !== undefined && !isGameStatus(status)) {
        errors.push(`L'état doit valoir : ${GAME_STATUSES.join(', ')}`);
    }

    if (errors.length > 0) throw new HttpError(400, 'Données invalides', errors);

    // Les contrôles ci-dessus garantissent les types : "as" le signale à TypeScript.
    return {
        title: (title as string).trim(),
        editor: (editor as string).trim(),
        releaseYear: releaseYear as number,
        genre: (genre as string).trim(),
        rating: rating as number,
        // [Ajout hors TP] Valeur par défaut si status n'est pas envoyé.
        status: (status as GameStatus | undefined) ?? 'playing',
    };
}

export const gameService = {
    getAll(): Game[] {
        return gameRepository.findAll();
    },

    getById(rawId: string): Game {
        return findOrThrow(parseId(rawId));
    },

    create(body: unknown): Game {
        return gameRepository.create(validateGameInput(body));
    },

    // Ordre imposé par le TP (3.3 D) : identifiant (400), existence (404), puis données (400).
    update(rawId: string, body: unknown): Game {
        const id = parseId(rawId);
        // Vérifie seulement l'existence du jeu (404) avant de valider les données (ordre du TP).
        findOrThrow(id);
        const data = validateGameInput(body);
        const updated = gameRepository.update(id, data);
        // Filet de sécurité : le jeu a pu être supprimé entre la vérification et la modification.
        if (!updated) throw new HttpError(404, 'Jeu introuvable');
        return updated;
    },

    remove(rawId: string): void {
        const id = parseId(rawId);
        if (!gameRepository.deleteById(id)) throw new HttpError(404, 'Jeu introuvable');
    },
};