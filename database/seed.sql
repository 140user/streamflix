USE streamflix;

-- Catégories de test
INSERT INTO categories (name, slug) VALUES
('Action', 'action'),
('Science-Fiction', 'science-fiction'),
('Comédie', 'comedie'),
('Documentaire', 'documentaire'),
('Drame', 'drame'),
('Horreur', 'horreur'),
('Thriller', 'thriller');

-- Vidéos de test (flux MP4 libres de droits pour tester le lecteur HTML5)
INSERT INTO videos (title, description, type, release_year, duration_minutes, poster_url, video_url, category_id) VALUES
(
    'Big Buck Bunny',
    'Un lapin géant au grand cœur se retrouve confronté à trois rongeurs farceurs dans une forêt paisible.',
    'film',
    2008,
    10,
    'https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    3
),
(
    'Sintel',
    'Une jeune guerrière part à la recherche de son ami dragon dans un monde fantastique et périlleux.',
    'film',
    2010,
    15,
    'https://durian.blender.org/wp-content/uploads/2010/06/05.8b_comp_000272.jpg',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    1
),
(
    'Tears of Steel',
    'Dans un Amsterdam futuriste, une équipe de scientifiques tente de sauver le monde d''une menace robotique.',
    'serie',
    2012,
    12,
    'https://mango.blender.org/wp-content/uploads/2012/09/01_thom_celia_bridge.jpg',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    2
);
