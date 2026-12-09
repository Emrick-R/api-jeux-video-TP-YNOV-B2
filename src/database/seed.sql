-- [Ajout hors TP] Jeu de données initial : les 10 jeux de démonstration (TP 1.3).
-- Exécuté une fois dans DB Browser, puis automatiquement par l'API si la table games est vide.
-- Ne pas exécuter deux fois à la main : les jeux seraient insérés en double.

-- Un seul INSERT avec plusieurs lignes VALUES : une seule instruction, donc tout ou rien.
-- id est omis : SQLite le génère.
INSERT INTO games (title, editor, release_year, genre, rating, status)
VALUES
    ('Yakuza 0', 'Sega', 2015, 'Action-aventure', 10, 'completed'),
    ('Ace Combat 8: Wings of Theve', 'Bandai Namco', 2026, 'Combat aérien', 10, 'completed'),
    ('Warhammer 40,000: Dawn of War IV', 'Deep Silver', 2026, 'Stratégie en temps réel', 7, 'playing'),
    ('Warframe', 'Digital Extremes', 2013, 'Action en ligne', 8, 'paused'),
    ('Cyberpunk 2077', 'CD Projekt', 2020, 'Action-RPG', 6, 'dropped'),
    ('Killing Floor 3', 'Tripwire Interactive', 2025, 'FPS coopératif', 6, 'playing'),
    ('Monster Hunter Wilds', 'Capcom', 2025, 'Action-RPG', 9, 'paused'),
    ('Phantom Blade Zero', 'S-GAME', 2026, 'Action-RPG', 5, 'dropped'),
    -- En SQL, une apostrophe dans un texte s'écrit en la doublant : '' .
    ('Sid Meier''s Civilization VI', '2K', 2016, 'Stratégie au tour par tour', 7, 'paused'),
    ('Elden Ring', 'Bandai Namco', 2022, 'Action-RPG', 7, 'completed');