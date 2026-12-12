# StreamFlix — Plateforme de Streaming Web & Web Mobile

Projet de fin de formation réalisé par **Rehamnia Amine** pour le **Titre Professionnel Développeur Web et Web Mobile (DWWM)**.

---

## 1. Architecture & Stack Technique

- **Front-end (`client/`) :** React 18, Vite, React Router v6, HTML5 sémantique, CSS3 natif (Design Tokens, Mobile-First, accessibilité WCAG / RGAA, icônes vectorielles SVG).
- **Back-end (`server/`) :** Node.js, Express 4 (architecture MVC : Routes → Middlewares → Contrôleurs → Services).
- **Base de données (`database/`) :**
  - **SQL relationnel (MySQL / MariaDB) :** Utilisateurs, catégories, catalogue vidéos, favoris (*Ma Liste*), historique de visionnage.
  - **NoSQL orienté documents (`server/services/nosqlLogger.js`) :** Journalisation d'audit JSON sans schéma rigide pour tracer les connexions et opérations d'administration CRUD.

---

## 2. Couverture du Référentiel DWWM (REAC)

1. **Maquetter des interfaces utilisateur :** Charte graphique cohérente (`#1B998B`, `#091413`), typographie `Outfit` + `Inter`, parcours mobile-first.
2. **Réaliser des interfaces statiques web et web mobile :** Balises HTML5 sémantiques, attributs ARIA, contrastes élevés, zones tactiles ≥ 44px, support `prefers-reduced-motion`.
3. **Développer la partie dynamique des interfaces :** Recherche et filtres multi-critères temps réel, lecteur vidéo HTML5, gestion interactive des favoris, FAQ accordéon, bandeau RGPD.
4. **Mettre en place une base de données relationnelle :** Schéma 3NF InnoDB (`utf8mb4`), clés étrangères et contraintes d'intégrité référentielle (`database/schema.sql`).
5. **Développer des composants d'accès aux données SQL et NoSQL :** Pool `mysql2/promise` avec requêtes préparées (`?`) + composant NoSQL documentaire JSON pour les logs d'activité.
6. **Développer des composants métier côté serveur :** Authentification JWT par cookie `HttpOnly`, contrôle de rôle RBAC (`user` / `admin`), CRUD complet du catalogue (Créer, Lire, Modifier, Supprimer).

---

## 3. Sécurité Web Appliquée

- **Injections SQL :** 100 % des requêtes SQL utilisent des requêtes préparées paramétrées.
- **Failles XSS :** Token JWT stocké en cookie `HttpOnly` (inaccessible via `document.cookie`), échappement natif JSX et validation serveur interdisant les schémas `javascript:` dans les URLs médias.
- **CSRF & En-têtes HTTP :** Cookie `SameSite=Lax`, CORS restreint à `CLIENT_URL`, en-têtes `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, masquage `x-powered-by`.
- **Mots de passe & Force brute :** Hachage `bcryptjs` (coût 10) et limiteur de tentatives par IP (`rateLimitMiddleware.js`).

---

## 4. Installation & Lancement en Local

### Prérequis
- Node.js (v18+)
- MySQL ou MariaDB (Laragon / XAMPP / WAMP)

### Étape 1 — Base de données
Importez `database/schema.sql` dans MySQL/phpMyAdmin (puis `database/seed.sql`, ou utilisez le script de seed automatique ci-dessous).

### Étape 2 — Serveur API (Express)
```bash
cd server
cp .env.example .env   # Renseignez vos accès MySQL et un JWT_SECRET fort
npm install
npm run seed           # Insère les 7 catégories, 16 films/séries et le compte Admin
npm run dev            # Démarre l'API sur http://localhost:5000
```

### Étape 3 — Client Web (React / Vite)
```bash
cd client
npm install
npm run dev            # Démarre l'interface sur http://localhost:5173
```

### Compte Administrateur de démonstration
- **Email :** `admin@streamflix.fr`
- **Mot de passe :** `Admin123!`
