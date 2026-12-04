# Guide de passation Back-end (J5)

Ce document est destiné à mon binôme pour lui expliquer le fonctionnement du back-end que j'ai développé durant les J1 à J4.

## 1. Architecture du projet
- **Framework** : Laravel 13 (PHP 8.4).
- **Base de données** : PostgreSQL 18 (conteneur Docker).
- **Cache et files d'attente** : Redis (conteneur Docker).
- **Authentification** : Laravel Sanctum (Tokens Bearer).
- **Docker** : 3 réseaux cloisonnés (edge, app, data). Le dossier `api/` contient tout le code source.

## 2. Base de données (12 tables)
Les tables ont été créées avec les migrations Laravel. Voici les principales :
- `users` : Comptes (client, intervenant, responsable).
- `requests` : Les 4 types de demandes (champ `payload` en JSONB).
- `offers` : Les propositions de prix/délai des intervenants.
- `missions` : Créées automatiquement à l'acceptation d'une offre.
- `mission_steps` : Journal des étapes avec preuves photo (immuable).
- `messages` : Chat (à implémenter au J5).
- `payments` : Paiement à double confirmation (à implémenter au J6).

## 3. Routes de l'API (testées avec succès)
Toutes les routes sont dans `api/routes/api.php`.

### Authentification (publiques)
- `POST /api/register` : Inscription.
- `POST /api/login` : Connexion (retourne un token).

### Authentification (protégées)
- `GET /api/me` : Profil de l'utilisateur connecté.
- `POST /api/logout` : Déconnexion.

### Demandes (protégées)
- `GET /api/requests` : Liste des demandes.
- `POST /api/requests` : Créer une demande (body : `type`, `titre`, `description`, `payload`).
- `GET /api/requests/{id}` : Détails d'une demande.

### Offres (protégées)
- `POST /api/requests/{id}/offers` : Proposer une offre (body : `prix`, `delai`, `message`).
- `POST /api/offers/{id}/accept` : Accepter une offre (crée automatiquement la mission).

### Missions (protégées)
- `GET /api/missions/{id}` : Détails d'une mission.
- `POST /api/missions/{id}/steps` : Ajouter une étape avec preuve photo (multipart).
- `GET /api/missions/{id}/steps` : Historique des étapes.

## 4. Comment lancer le projet
1. Ouvrir Docker Desktop.
2. Dans le terminal, à la racine du projet :
   ```bash
   docker compose up -d db redis
   docker compose run --rm -p 8080:8000 api php artisan serve --host=0.0.0.0