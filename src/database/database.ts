// Connexion SQLite : ouvre game.db et, au premier lancement, crée la table et insère les jeux de démonstration.

import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import {projectRoot} from '../config/paths.js';

// Dossier qui contient game.db, schema.sql et seed.sql.
const databaseDir = path.join(projectRoot, 'src/database');
const databasePath = path.join(databaseDir, 'game.db');

// [Ajout hors TP] On regarde AVANT l'ouverture si la base existe déjà,
// car l'ouverture crée le fichier automatiquement s'il est absent.
const isNewDatabase = !fs.existsSync(databasePath);

// Ouvre la base (TP 1.5). Cette connexion unique est partagée par tout le projet.
export const db = new Database(databasePath);

// [Ajout hors TP] Crée la table si elle n'existe pas (schema.sql utilise IF NOT EXISTS).
// exec() exécute un script SQL complet, contrairement à prepare() qui n'accepte qu'une instruction.
db.exec(fs.readFileSync(path.join(databaseDir, 'schema.sql'), 'utf8'));

// [Ajout hors TP] Insère les jeux de démonstration uniquement dans une base qui vient d'être créée :
// une collection vidée volontairement par l'utilisateur ne doit pas être re-remplie au redémarrage.
if (isNewDatabase) {
    db.exec(fs.readFileSync(path.join(databaseDir, 'seed.sql'), 'utf8'));
}