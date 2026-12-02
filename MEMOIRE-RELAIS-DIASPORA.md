## 8. État d'avancement (à mettre à jour à chaque session)

### Fait
- Analyse CDC complète.
- Plan de travail 8 jours + répartition binôme.
- **Environnement prêt** : PHP 8.3 (Windows), Node 24 LTS (via nvm), Docker 29.9.3, Composer 2.10.
- **Git initialisé** : dépôt distant créé sur GitHub (`https://github.com/isdordjidjigna-lgtm/Relais-Diaspora.git`).
- **Trello / Backlog** : tableau créé (Colonnes : Backlog, En cours, En revue, Terminé).
- **Conception (Livrable L2)** :
  - Dictionnaire de données (12 tables) créé et versionné.
  - Diagrammes MCD et MLD (Mermaid) créés et versionnés.
  - Diagrammes d'états (Paiement et Mission) créés et versionnés.
- **Contrat OpenAPI (Livrable L3)** : fichier `docs/openapi.yaml` complet (Auth, Requests, Offers, Messages, Calls, Payments, Webhooks, Missions, BackOffice) et pushé sur GitHub.
- **Docker (Phase 1)** : fichier `docker-compose.yml` initial créé.
- **Binôme** : a reçu les instructions et le lien GitHub pour cloner le dépôt et générer ses types TypeScript via OpenAPI.

### En cours
- **J2 : Le Socle Back-end**. Création du projet Laravel 13 via Docker.
- *Blocage temporaire* : Docker Desktop a des difficultés à télécharger l'image `composer:latest` (problème de réseau/DNS). En cours de résolution via la configuration de "registry-mirrors" et "dns" dans Docker Engine.

### Prochaines étapes décidées
- Finaliser le téléchargement de Laravel.
- Configurer le vrai `docker-compose.yml` avec PostgreSQL 18, Redis et les 3 réseaux cloisonnés (edge, app, data).
- Créer les migrations (traduction du MLD en PHP).
- Coder l'authentification (Sanctum) et les rôles.