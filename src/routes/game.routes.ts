// Routes des jeux : associe chaque méthode HTTP et chaque chemin à une fonction du contrôleur.

import {Router} from 'express';
import {gameController} from '../controllers/game.controller.js';

// Router() crée un groupe de routes ; app.ts le monte sur /api/games, d'où les chemins courts '/' et '/:id'.
export const gameRoutes = Router();

gameRoutes.get('/', gameController.getAll);
gameRoutes.post('/', gameController.create);
// ':id' déclare un paramètre d'URL : /api/games/3 donne req.params.id === '3'.
gameRoutes.get('/:id', gameController.getById);
gameRoutes.put('/:id', gameController.update);
gameRoutes.delete('/:id', gameController.remove);