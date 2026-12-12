USE streamflix;

-- Catégories complètes du catalogue
INSERT IGNORE INTO categories (id, name, slug) VALUES
(1, 'Action', 'action'),
(2, 'Science-Fiction', 'science-fiction'),
(3, 'Comédie', 'comedie'),
(4, 'Documentaire', 'documentaire'),
(5, 'Drame', 'drame'),
(6, 'Horreur', 'horreur'),
(7, 'Thriller', 'thriller');

-- Compte Administrateur de démonstration (Mot de passe : Admin123!)
INSERT IGNORE INTO users (username, email, password_hash, role) VALUES
('AdminStreamFlix', 'admin@streamflix.fr', '$2a$10$V1v3IXER9zaFzGkd5TDNbOSKBISnIJ.w6k1dwVR/R6dewdFHK.kxi', 'admin');

-- Catalogue enrichi de films et séries (affiches HD & flux MP4 HTML5 libres)
INSERT INTO videos (title, description, type, release_year, duration_minutes, poster_url, video_url, category_id) VALUES
(
    'Horizon Orbital',
    'En 2084, l''équipage de la station Hélios capte un signal inconnu provenant d''Europe, la lune glacée de Jupiter, déclenchant une mission de sauvetage périlleuse.',
    'serie', 2025, 58,
    'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', 2
),
(
    'Labyrinthe Mental',
    'Un profileur spécialisé dans la mémoire traumatique découvre que les indices de sa nouvelle enquête pointent vers son propre passé effacé.',
    'film', 2025, 131,
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 7
),
(
    'Protocole Néon',
    'Dans une mégalopole sous couvre-feu cybernétique, une ancienne coursière infiltre une tour haute sécurité pour désactiver un réseau de surveillance.',
    'film', 2024, 118,
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 1
),
(
    'Le Manoir des Ombres',
    'Isolés par une tempête hivernale dans une demeure familiale abandonnée, quatre héritiers réveillent une présence qui hante les murs depuis un siècle.',
    'film', 2024, 102,
    'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', 6
),
(
    'Les Échos du Silence',
    'Après dix ans d''absence, une pianiste virtuose retourne dans sa ville natale pour réconcilier sa famille autour d''un théâtre menacé de fermeture.',
    'film', 2024, 124,
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', 5
),
(
    'Séance de Minuit',
    'L''équipe loufoque d''un petit cinéma de quartier multiplie les stratagèmes improvisés pour sauver leur salle face à un géant du multiplexe.',
    'serie', 2024, 34,
    'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 3
),
(
    'Terres Sauvages : L''Appel du Nord',
    'Une traversée spectaculaire des vallées boréales et des sommets sauvages au fil des saisons, filmée au plus près de la faune libre.',
    'film', 2023, 86,
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 4
),
(
    'Fréquence Nocturne',
    'Chaque nuit à 3h17, l''animateur d''une radio locale reçoit des appels prédisant des disparitions inexplicables dans la ville.',
    'serie', 2023, 44,
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', 6
),
(
    'Asphalte Furieux',
    'Une unité de pilotes d''élite sillonne les pistes les plus escarpées pour intercepter des convois clandestins à haute vitesse.',
    'serie', 2023, 52,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4', 1
),
(
    'Projections d''Automne',
    'Dans les coulisses d''une archive cinématographique parisienne, un restaurateur de pellicules met au jour une correspondance oubliée.',
    'serie', 2023, 48,
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4', 5
),
(
    'Routes du Monde',
    'Des fjords brumeux aux cols désertiques, portraits d''explorateurs qui ont choisi de vivre sur les routes les plus isolées de la planète.',
    'serie', 2022, 45,
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4', 4
),
(
    'Ligne de Fuite',
    'Témoin involontaire d''une transaction secrète dans une gare de nuit, un architecte dispose de douze heures pour prouver son innocence.',
    'serie', 2024, 50,
    'https://images.unsplash.com/photo-1709996165626-7f9fbd981aba?auto=format&fit=crop&w=960&q=80',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4', 7
),
(
    'Tears of Steel',
    'Dans un Amsterdam futuriste, une équipe de scientifiques tente de sauver le monde d''une menace robotique.',
    'serie', 2012, 12,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', 2
),
(
    'Sintel',
    'Une jeune guerrière part à la recherche de son ami dragon dans un monde fantastique et périlleux.',
    'film', 2010, 15,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', 1
),
(
    'Big Buck Bunny',
    'Un lapin géant au grand cœur se retrouve confronté à trois rongeurs farceurs dans une forêt paisible.',
    'film', 2008, 10,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 3
),
(
    'Elephants Dream',
    'Deux personnages explorent une gigantesque machine surréaliste aux engrenages infinis où la réalité vacille.',
    'film', 2006, 11,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', 2
);
