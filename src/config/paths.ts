// Chemins du projet : centralise la localisation des fichiers (base SQLite, documentation OpenAPI).
// Code fourni par le TP (section 3.1), créé dès la 1.5 car database.ts en a besoin.

import {fileURLToPath} from 'node:url';

// import.meta.url = adresse de CE fichier (file:///C:/.../src/config/paths.ts).
// '../../' remonte de deux dossiers (config → src → racine), puis fileURLToPath
// convertit l'URL en chemin système (C:\...\api-jeux-video\).
export const projectRoot = fileURLToPath(new URL('../../', import.meta.url));