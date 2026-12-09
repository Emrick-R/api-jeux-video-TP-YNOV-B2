// Modèle de données d'un jeu vidéo : la forme d'un jeu, partagée par toutes les couches de l'API.

// [Ajout hors TP] Liste des états possibles d'un jeu dans la collection.
// "as const" fige le tableau : TypeScript connaît les 4 valeurs exactes au lieu d'un simple string[].
export const GAME_STATUSES = ['playing', 'paused', 'completed', 'dropped'] as const;

// [Ajout hors TP] Type déduit du tableau : 'playing' | 'paused' | 'completed' | 'dropped'.
export type GameStatus = (typeof GAME_STATUSES)[number];

// Jeu complet, tel qu'il est stocké et renvoyé par l'API (TP 1.4).
export class Game {
    // "public readonly" dans les paramètres déclare et remplit la propriété en une seule fois.
    // readonly : une fois créé, un jeu n'est plus modifié ; une mise à jour produit un nouvel objet.
    constructor(
        public readonly id: number,
        public readonly title: string,
        public readonly editor: string,
        public readonly releaseYear: number,
        public readonly genre: string,
        public readonly rating: number,
        // [Ajout hors TP] État du jeu dans la collection.
        public readonly status: GameStatus,
    ) {}
}

// Données envoyées par le client pour créer (POST) ou remplacer (PUT) un jeu (TP 1.4).
// Pas d'id : c'est SQLite qui le génère.
export interface CreateGameInput {
    title: string;
    editor: string;
    releaseYear: number;
    genre: string;
    rating: number;
    // [Ajout hors TP] Facultatif ("?") : 'playing' par défaut si le client ne l'envoie pas.
    status?: GameStatus;
}