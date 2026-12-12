const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

const CATEGORIES = [
    { name: 'Action', slug: 'action' },
    { name: 'Science-Fiction', slug: 'science-fiction' },
    { name: 'Comédie', slug: 'comedie' },
    { name: 'Documentaire', slug: 'documentaire' },
    { name: 'Drame', slug: 'drame' },
    { name: 'Horreur', slug: 'horreur' },
    { name: 'Thriller', slug: 'thriller' }
];

const CATALOG = [
    {
        title: 'Horizon Orbital',
        description: 'En 2084, l’équipage de la station Hélios capte un signal inconnu provenant d’Europe, la lune glacée de Jupiter, déclenchant une mission de sauvetage périlleuse.',
        type: 'serie',
        release_year: 2025,
        duration_minutes: 58,
        poster_url: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
        category_slug: 'science-fiction'
    },
    {
        title: 'Labyrinthe Mental',
        description: 'Un profileur spécialisé dans la mémoire traumatique découvre que les indices de sa nouvelle enquête pointent vers son propre passé effacé.',
        type: 'film',
        release_year: 2025,
        duration_minutes: 131,
        poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        category_slug: 'thriller'
    },
    {
        title: 'Protocole Néon',
        description: 'Dans une mégalopole sous couvre-feu cybernétique, une ancienne coursière infiltre une tour haute sécurité pour désactiver un réseau de surveillance.',
        type: 'film',
        release_year: 2024,
        duration_minutes: 118,
        poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        category_slug: 'action'
    },
    {
        title: 'Le Manoir des Ombres',
        description: 'Isolés par une tempête hivernale dans une demeure familiale abandonnée, quatre héritiers réveillent une présence qui hante les murs depuis un siècle.',
        type: 'film',
        release_year: 2024,
        duration_minutes: 102,
        poster_url: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        category_slug: 'horreur'
    },
    {
        title: 'Les Échos du Silence',
        description: 'Après dix ans d’absence, une pianiste virtuose retourne dans sa ville natale pour réconcilier sa famille autour d’un théâtre menacé de fermeture.',
        type: 'film',
        release_year: 2024,
        duration_minutes: 124,
        poster_url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
        category_slug: 'drame'
    },
    {
        title: 'Séance de Minuit',
        description: 'L’équipe loufoque d’un petit cinéma de quartier multiplie les stratagèmes improvisés pour sauver leur salle face à un géant du multiplexe.',
        type: 'serie',
        release_year: 2024,
        duration_minutes: 34,
        poster_url: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        category_slug: 'comedie'
    },
    {
        title: 'Terres Sauvages : L’Appel du Nord',
        description: 'Une traversée spectaculaire des vallées boréales et des sommets sauvages au fil des saisons, filmée au plus près de la faune libre.',
        type: 'film',
        release_year: 2023,
        duration_minutes: 86,
        poster_url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        category_slug: 'documentaire'
    },
    {
        title: 'Fréquence Nocturne',
        description: 'Chaque nuit à 3h17, l’animateur d’une radio locale reçoit des appels prédisant des disparitions inexplicables dans la ville.',
        type: 'serie',
        release_year: 2023,
        duration_minutes: 44,
        poster_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
        category_slug: 'horreur'
    },
    {
        title: 'Asphalte Furieux',
        description: 'Une unité de pilotes d’élite sillonne les pistes les plus escarpées pour intercepter des convois clandestins à haute vitesse.',
        type: 'serie',
        release_year: 2023,
        duration_minutes: 52,
        poster_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
        category_slug: 'action'
    },
    {
        title: 'Projections d’Automne',
        description: 'Dans les coulisses d’une archive cinématographique parisienne, un restaurateur de pellicules met au jour une correspondance oubliée.',
        type: 'serie',
        release_year: 2023,
        duration_minutes: 48,
        poster_url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
        category_slug: 'drame'
    },
    {
        title: 'Routes du Monde',
        description: 'Des fjords brumeux aux cols désertiques, portraits d’explorateurs qui ont choisi de vivre sur les routes les plus isolées de la planète.',
        type: 'serie',
        release_year: 2022,
        duration_minutes: 45,
        poster_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
        category_slug: 'documentaire'
    },
    {
        title: 'Ligne de Fuite',
        description: 'Témoin involontaire d’une transaction secrète dans une gare de nuit, un architecte dispose de douze heures pour prouver son innocence.',
        type: 'serie',
        release_year: 2024,
        duration_minutes: 50,
        poster_url: 'https://images.unsplash.com/photo-1709996165626-7f9fbd981aba?auto=format&fit=crop&w=960&q=80',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
        category_slug: 'thriller'
    },
    {
        title: 'Tears of Steel',
        description: 'Dans un Amsterdam futuriste, une équipe de scientifiques tente de sauver le monde d’une menace robotique.',
        type: 'serie',
        release_year: 2012,
        duration_minutes: 12,
        poster_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
        category_slug: 'science-fiction'
    },
    {
        title: 'Sintel',
        description: 'Une jeune guerrière part à la recherche de son ami dragon dans un monde fantastique et périlleux.',
        type: 'film',
        release_year: 2010,
        duration_minutes: 15,
        poster_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
        category_slug: 'action'
    },
    {
        title: 'Big Buck Bunny',
        description: 'Un lapin géant au grand cœur se retrouve confronté à trois rongeurs farceurs dans une forêt paisible.',
        type: 'film',
        release_year: 2008,
        duration_minutes: 10,
        poster_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        category_slug: 'comedie'
    },
    {
        title: 'Elephants Dream',
        description: 'Deux personnages explorent une gigantesque machine surréaliste aux engrenages infinis où la réalité vacille.',
        type: 'film',
        release_year: 2006,
        duration_minutes: 11,
        poster_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        category_slug: 'science-fiction'
    }
];

async function runSeed() {
    try {
        // 1. Insérer les 7 catégories sans doublon
        for (const cat of CATEGORIES) {
            await pool.query(
                'INSERT IGNORE INTO categories (name, slug) VALUES (?, ?)',
                [cat.name, cat.slug]
            );
        }

        const [catRows] = await pool.query('SELECT id, slug FROM categories');
        const slugToId = Object.fromEntries(catRows.map((c) => [c.slug, c.id]));

        // 2. Créer un compte Administrateur de démonstration (admin@streamflix.fr / Admin123!)
        const adminHash = await bcrypt.hash('Admin123!', 10);
        await pool.query(
            'INSERT IGNORE INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
            ['AdminStreamFlix', 'admin@streamflix.fr', adminHash, 'admin']
        );

        // 3. Mettre à jour ou ajouter les 16 films et séries du catalogue
        let inserted = 0;
        let updated = 0;

        for (const item of CATALOG) {
            const categoryId = slugToId[item.category_slug];
            if (!categoryId) continue;

            const [existing] = await pool.query('SELECT id FROM videos WHERE title = ?', [item.title]);

            if (existing.length > 0) {
                await pool.query(
                    `UPDATE videos
                     SET description = ?, type = ?, release_year = ?, duration_minutes = ?,
                         poster_url = ?, video_url = ?, category_id = ?
                     WHERE id = ?`,
                    [item.description, item.type, item.release_year, item.duration_minutes, item.poster_url, item.video_url, categoryId, existing[0].id]
                );
                updated += 1;
            } else {
                await pool.query(
                    `INSERT INTO videos (title, description, type, release_year, duration_minutes, poster_url, video_url, category_id)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                    [item.title, item.description, item.type, item.release_year, item.duration_minutes, item.poster_url, item.video_url, categoryId]
                );
                inserted += 1;
            }
        }

        console.log(`Catalogue synchronisé : ${inserted} ajoutés, ${updated} mis à jour (Total : ${CATALOG.length} titres).`);
        process.exit(0);
    } catch (err) {
        console.error('Erreur seedCatalog:', err);
        process.exit(1);
    }
}

runSeed();
