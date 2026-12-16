# Journal de bord - DJIDJIGNAN Komlan Isidore

## J1 - Conception
- **Ce que j'ai fait** : Analyse du CDC, rédaction du dictionnaire de données (12 tables), création du MCD/MLD, rédaction du contrat OpenAPI (v1).
- **Blocage** : Compréhension de la modélisation du `payload` en JSONB pour les 4 types de demandes.
- **Apprentissage** : Importance de la conception avant le code (MERISE, DDD, monolithe modulaire).
- **Preuve** : `docs/dictionnaire-donnees.md`, `docs/mcd.md`, `docs/mld.md`, `docs/openapi.yaml`.

## J2 - Socle
- **Ce que j'ai fait** : Installation de Laravel 13 via Docker, configuration de PostgreSQL 18 et Redis, création des migrations (12 tables).
- **Blocage** : Problèmes de réseau Docker (miroirs, DNS), conflit de versions avec PostgreSQL 18 (volume `/var/lib/postgresql`).
- **Apprentissage** : Docker Compose avec 3 réseaux cloisonnés (edge, app, data), healthchecks.
- **Preuve** : `docker-compose.yml`, `api/database/migrations/`.

## J3 - Demandes et offres
- **Ce que j'ai fait** : Développement des endpoints `POST /requests`, `POST /offers`, `POST /offers/{id}/accept`, gestion des droits par rôle.
- **Blocage** : Format des données du front (champs à plat vs `payload` JSONB).
- **Apprentissage** : Sanctum pour l'authentification, validation serveur, ressources API.
- **Preuve** : `api/app/Http/Controllers/RequestController.php`, `OfferController.php`.

## J4 - Missions et preuves
- **Ce que j'ai fait** : Développement des missions, des étapes avec preuves photo, du code de remise (génération + validation).
- **Blocage** : Upload de fichiers dans Docker (permissions, métadonnées EXIF).
- **Apprentissage** : Machine à états contrôlée côté serveur, stockage sur disque privé.
- **Preuve** : `api/app/Http/Controllers/MissionController.php`.

## J5 - Chat et détection
- **Ce que j'ai fait** : Développement du chat, du moteur de détection des coordonnées, du corpus de 60 messages.
- **Blocage** : Amélioration du rappel (66% → 100%) par ajout de règles (emails, numéros, réseaux sociaux, contournement).
- **Apprentissage** : Regex, normalisation de texte, calcul de rappel/précision, seuils du CDC.
- **Preuve** : `api/app/Services/DetectionService.php`, `api/tests/Feature/DetectionCorpusTest.php` (rappel 100%, précision 100%).

## J6 - Paiement
- **Ce que j'ai fait** : Développement de la machine à états du paiement (6 étapes), de l'idempotence, du webhook HMAC, du journal comptable.
- **Blocage** : Idempotence et gestion des transitions concurrentes.
- **Apprentissage** : Journal append-only, HMAC-SHA256, simulateur PSP.
- **Preuve** : `api/app/Http/Controllers/PaymentController.php`.

## J7 - WAF et CI
- **Ce que j'ai fait** : Configuration du WAF (ModSecurity + OWASP CRS), du pipeline CI GitHub Actions.
- **Blocage** : WAF qui échouait sur GitHub Actions (miroir inaccessible), conflits de versions Pest/PHPUnit.
- **Apprentissage** : GitHub Actions, gitleaks, build Docker, gestion des secrets.
- **Preuve** : `.github/workflows/ci.yml` (4 jobs au vert), `docs/securite.md`.

## J8 - Finalisation
- **Ce que j'ai fait** : Guide utilisateur, journal de bord, preuves par compétence, fusion des branches dans `main`.
- **Blocage** : Problèmes de références Git cassées (refs), résolution de conflits de fusion.
- **Apprentissage** : Gestion des branches, résolution de conflits, réparation de refs Git.
- **Preuve** : `docs/guide-utilisateur.md`, `docs/journal-de-bord-isidore.md`, `docs/preuves-competences.md`.