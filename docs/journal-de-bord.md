# Journal de bord - [Ton Nom]

## J1 - Conception
- **Ce que j'ai fait** : Analyse du CDC, rédaction du dictionnaire de données, création du MCD/MLD, rédaction du contrat OpenAPI.
- **Blocage** : Compréhension des 4 types de demandes et de la modélisation du `payload` en JSONB.
- **Apprentissage** : Importance de la conception avant le code (MERISE, DDD).
- **Preuve** : `docs/dictionnaire-donnees.md`, `docs/mcd.md`, `docs/openapi.yaml`.

## J2 - Socle
- **Ce que j'ai fait** : Installation de Laravel 13 via Docker, configuration de PostgreSQL et Redis, création des migrations (12 tables).
- **Blocage** : Problèmes de réseau Docker (miroirs), conflit de versions avec PostgreSQL 18 (volume `/var/lib/postgresql`).
- **Apprentissage** : Docker Compose avec 3 réseaux cloisonnés (edge, app, data).
- **Preuve** : `docker-compose.yml`, `api/database/migrations/`.

## J3 - Demandes et offres
- **Ce que j'ai fait** : Développement des endpoints `POST /requests`, `POST /offers`, `POST /offers/{id}/accept`.
- **Blocage** : Format des données du front (champs à plat vs `payload`).
- **Apprentissage** : Sanctum pour l'authentification, validation serveur avec Form Requests.
- **Preuve** : `api/app/Http/Controllers/RequestController.php`, `OfferController.php`.

## J4 - Missions et preuves
- **Ce que j'ai fait** : Développement des missions, des étapes avec preuves photo, du code de remise.
- **Blocage** : Upload de fichiers dans Docker (permissions).
- **Apprentissage** : Machine à états contrôlée côté serveur.
- **Preuve** : `api/app/Http/Controllers/MissionController.php`.

## J5 - Chat et détection
- **Ce que j'ai fait** : Développement du chat, du moteur de détection des coordonnées, du corpus de 60 messages.
- **Blocage** : Amélioration du rappel (66% → 100%).
- **Apprentissage** : Regex pour les numéros et emails, normalisation de texte.
- **Preuve** : `api/app/Services/DetectionService.php`, `api/tests/Feature/DetectionCorpusTest.php`.

## J6 - Paiement
- **Ce que j'ai fait** : Développement de la machine à états du paiement (6 étapes), de l'idempotence, du webhook HMAC.
- **Blocage** : Idempotence et gestion des transitions.
- **Apprentissage** : Journal comptable append-only, HMAC-SHA256.
- **Preuve** : `api/app/Http/Controllers/PaymentController.php`.

## J7 - WAF et CI
- **Ce que j'ai fait** : Configuration du WAF (ModSecurity), du pipeline CI GitHub Actions.
- **Blocage** : WAF qui échoue sur GitHub Actions (miroir inaccessible), conflits de versions Pest.
- **Apprentissage** : GitHub Actions, gitleaks, Docker build.
- **Preuve** : `.github/workflows/ci.yml`, `docs/securite.md`.

## J8 - Finalisation
- **Ce que j'ai fait** : Guide utilisateur, journal de bord, preuves par compétence.
- **Blocage** : Problèmes de Git (références cassées).
- **Apprentissage** : Gestion des branches, résolution de conflits.
- **Preuve** : `docs/guide-utilisateur.md`, `docs/journal-de-bord.md`.