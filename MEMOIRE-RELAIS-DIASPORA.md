## 8. État d'avancement (à mettre à jour à chaque session)

### Fait
- **Analyse CDC complète**.
- **Plan de travail 8 jours** + répartition binôme.
- **Environnement prêt** : PHP 8.4 (via Docker), Node 24 LTS, Docker 29.9.3, Composer 2.10.
- **Git initialisé** : dépôt distant `https://github.com/isdordjidjigna-lgtm/Relais-Diaspora.git`.
- **Branches** : `main` (protégée) et `feature/backend-api` (travail en cours).
- **Trello / Backlog** : tableau créé.
- **Conception (Livrable L2)** :
  - Dictionnaire de données (12 tables) créé et versionné.
  - Diagrammes MCD et MLD (Mermaid) créés et versionnés.
  - Diagrammes d'états (Paiement et Mission) créés et versionnés.
- **Contrat OpenAPI (Livrable L3)** : fichier `docs/openapi.yaml` complet et pushé.
- **Infrastructure Docker** :
  - `docker-compose.yml` fonctionnel avec 3 réseaux cloisonnés (edge, app, data).
  - PostgreSQL 18, Redis et PHP 8.4 (Laravel 13) opérationnels.
  - Image Laravel construite avec succès.
- **Base de données** :
  - Laravel configuré sur PostgreSQL (`.env` corrigé).
  - **12 tables créées** via migrations : `users`, `intervenants`, `requests`, `offers`, `missions`, `mission_steps`, `messages`, `detection_alerts`, `payments`, `payment_ledger`, `disputes`, `reviews`.
- **Binôme** : a reçu les instructions pour coder les pages React (mocks en attendant l'API).

### En cours
- **J2 (Socle)** : configuration de l'authentification avec Laravel Sanctum.
- Création des modèles Eloquent et des contrôleurs d'authentification.

### Prochaines étapes décidées
- Installer et configurer Sanctum.
- Créer les routes `/auth/register` et `/auth/login`.
- Créer les modèles Eloquent (User, Request, Mission, Payment, etc.).
- Coder les endpoints de l'API (J3-J6).
- Mettre en place le moteur de détection (J5).
- Finaliser la machine à états du paiement (J6).