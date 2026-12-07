## 8. État d'avancement (à mettre à jour à chaque session)

### Fait
- **Analyse CDC complète**.
- **Plan de travail 8 jours** + répartition binôme.
- **Git initialisé** : dépôt distant `https://github.com/isdordjidjigna-lgtm/Relais-Diaspora.git`.
- **Branches** : `main` (protégée) et `feature/backend-api` (travail en cours).
- **Trello / Backlog** : tableau créé.
- **Conception (Livrable L2)** : Dictionnaire de données, MCD, MLD, diagrammes d'états, OpenAPI.
- **Infrastructure Docker** :
  - `docker-compose.yml` fonctionnel avec 3 réseaux cloisonnés (edge, app, data).
  - PostgreSQL 18, Redis et PHP 8.4 (Laravel 13) opérationnels.
- **Base de données** : **12 tables** créées via migrations (users, intervenants, requests, offers, missions, mission_steps, messages, detection_alerts, payments, payment_ledger, disputes, reviews).
- **Authentification** : Laravel Sanctum installé et configuré. `AuthController` créé avec les routes `POST /api/register`, `POST /api/login`, `GET /api/me` et `POST /api/logout`. Testé avec succès via `curl` (inscription, token généré, email/téléphone masqués dans la réponse).
- **Binôme** : a reçu les instructions pour coder les pages React (mocks en attendant l'API).

### Problèmes rencontrés et solutions (J1-J2)
1. **Docker impossible de télécharger les images (Erreur DNS `no such host`)** : 
   - *Solution* : Configuration de miroirs dans Docker Desktop (`docker.m.daocloud.io`, `dockerhub.icu`) et ajout de DNS publics (`8.8.8.8`).
2. **Erreur `429 Too Many Requests` lors du téléchargement de Laravel via Composer** :
   - *Solution* : Téléchargement du code source via `git clone` au lieu de `composer create-project`, puis installation des dépendances avec `composer install`.
3. **Erreur `401 Unauthorized` sur le miroir PHP** :
   - *Solution* : Utilisation d'un tag de version précis (`php:8.4.13-fpm-alpine`) au lieu du tag générique (`php:8.4-fpm-alpine`).
4. **Fichier YAML de Docker Compose invalide (erreur d'indentation)** :
   - *Solution* : Génération du fichier directement via la commande `cat << 'EOF'` dans le terminal pour garantir des espaces parfaits.
5. **Erreur SQLite au lieu de PostgreSQL** :
   - *Solution* : Correction du fichier `.env` (`DB_CONNECTION=pgsql`) et suppression du fichier `database.sqlite`.
6. **PostgreSQL 18 refusait de démarrer (erreur de volume)** :
   - *Solution* : Modification du chemin du volume de `/var/lib/postgresql/data` vers `/var/lib/postgresql` (changement dans l'image PostgreSQL 18+).
7. **Conflit de table `users` déjà existante** :
   - *Solution* : Suppression du fichier de migration en double et modification du fichier de migration par défaut de Laravel pour y ajouter les champs spécifiques (`role`, `statut_validation`, etc.).
8. **Docker Buildx instable (`no such job`)** :
   - *Solution* : Redémarrage de Docker Desktop et utilisation de `DOCKER_BUILDKIT=0` pour forcer l'ancien moteur de construction.

### En cours
- **J2 (Socle)** : Terminé. L'authentification est fonctionnelle.

### Prochaines étapes décidées (J3)
- Créer le `RequestController` (CRUD des 4 types de demandes).
- Créer le `OfferController` (proposition et acceptation des offres).
- Configurer les politiques d'accès (rôles client/intervenant).
- Créer les modèles manquants (Offer, Mission, Payment, etc.).

### Fait (J3 et J4)
- **J3 (Demandes et Offres)** : Endpoints `POST /requests` (4 types), `GET /requests`, `POST /requests/{id}/offers`, `POST /offers/{id}/accept` fonctionnels. La création automatique de la mission à l'acceptation d'une offre fonctionne.
- **J4 (Missions)** : Endpoints `GET /missions/{id}`, `POST /missions/{id}/steps` (avec upload de preuve photo), `GET /missions/{id}/steps`. Le journal des étapes est immuable.

### Fait (J1 à J6)
- **J1** : Conception (dictionnaire, MCD, MLD, OpenAPI, diagrammes).
- **J2** : Socle Docker (3 réseaux), Laravel, PostgreSQL, 12 tables, Auth (Sanctum).
- **J3** : Demandes (4 types), Offres, Acceptation.
- **J4** : Missions, Étapes avec preuves photo.
- **J5** : Chat, Moteur de détection, Alertes.
- **J6** : Paiement (6 états), Webhook HMAC, Journal comptable.
- **Seeders** : Comptes de démonstration (client, intervenant, responsable).
- **README** : Documentation complète avec instructions de lancement.

### En cours
- **J7** : Appels (LiveKit), WAF (ModSecurity), PWA offline, accessibilité.

### Prochaines étapes
- Configurer le WAF en mode blocage.
- Coder les appels audio avec LiveKit.
- Mettre en place la PWA (offline).
- Finaliser les tests Playwright.

### Fait (J1 à J7)
- J1 à J6 : Terminés (Conception, Base de données, Demandes, Offres, Missions, Chat, Détection, Paiement).
- J7 (partiel) : 
  - Configuration WAF (Nginx + ModSecurity) construite.
  - Preuve de blocage des injections SQL (l'API renvoie une erreur quand le WAF est actif).
  - Le WAF est désactivé temporairement dans docker-compose.yml pour ne pas bloquer le développement (le port 8080 est directement sur l'API).
- Documentation : README complet, seeders (comptes de démo) fonctionnels.

### En cours
- Finir le J7 : Appels audio (LiveKit), PWA offline, Accessibilité.

### Prochaines étapes
- Réactiver le WAF proprement (ou garder la configuration actuelle si le temps manque).
- Coder les appels avec LiveKit.
- Préparer la PWA pour le mode hors-connexion.