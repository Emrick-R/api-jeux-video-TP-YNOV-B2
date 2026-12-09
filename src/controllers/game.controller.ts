// Contrôleur des jeux : lit la requête HTTP, appelle le service et construit la réponse (code + JSON).
// Aucune règle métier ici : le contrôleur ne fait que traduire entre HTTP et le service.

import type {Request, Response} from 'express';
import {gameService} from '../services/game.service.js';

// Requête dont l'URL contient un paramètre :id (route '/:id'), toujours sous forme de texte.
// Sans ce type, Express 5 suppose qu'un paramètre peut aussi être un tableau (string | string[]).
type IdRequest = Request<{id: string}>;

// Une erreur levée par le service n'est pas attrapée ici : Express la transmet
// automatiquement au gestionnaire d'erreurs de app.ts, qui construit la réponse.
export const gameController = {
    getAll(_req: Request, res: Response): void {
        res.status(200).json(gameService.getAll());
    },

    // req.params.id contient l'identifiant de l'URL, toujours sous forme de texte.
    getById(req: IdRequest, res: Response): void {
        res.status(200).json(gameService.getById(req.params.id));
    },

    // req.body contient le JSON reçu, déjà transformé en objet par express.json().
    create(req: Request, res: Response): void {
        res.status(201).json(gameService.create(req.body));
    },

    update(req: IdRequest, res: Response): void {
        res.status(200).json(gameService.update(req.params.id, req.body));
    },

    remove(req: IdRequest, res: Response): void {
        gameService.remove(req.params.id);
        // 204 : succès sans corps ; end() termine la réponse sans rien envoyer.
        res.status(204).end();
    },
};