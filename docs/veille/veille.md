# Fiches de veille - Relais Diaspora

## J1 - Sécurité
- **Sujet** : Bonnes pratiques de sécurité pour une API REST.
- **Appris** : Hachage des mots de passe (bcrypt), tokens révocables (Sanctum), validation serveur, en-têtes de sécurité.
- **Application** : Sanctum pour l'auth, Form Requests pour la validation, tests d'accès interdit.

## J2 - PWA
- **Sujet** : Progressive Web App (installable, offline).
- **Appris** : `vite-plugin-pwa` (Workbox), manifest.json, service worker, IndexedDB pour le cache.
- **Application** : Configuration de la PWA avec Vite, mode hors connexion.

## J3 - WebRTC
- **Sujet** : Appels audio sans numéro (LiveKit).
- **Appris** : WebRTC, serveur de signalisation, TURN/STUN, jetons courts.
- **Application** : LiveKit pour les appels audio, pseudonymes, aucun enregistrement.

## J4 - DevOps
- **Sujet** : Docker Compose et CI/CD.
- **Appris** : 3 réseaux cloisonnés (edge, app, data), healthchecks, GitHub Actions.
- **Application** : `docker-compose.yml` avec 3 réseaux, pipeline CI au vert.

## J5 - Détection
- **Sujet** : Détection des coordonnées dans les messages.
- **Appris** : Normalisation de texte, regex (emails, numéros), score de confiance, seuils (rappel ≥ 90%, précision ≥ 85%).
- **Application** : `DetectionService.php` avec 100% de rappel et 100% de précision sur le corpus de 60 messages.

## J6 - Paiement
- **Sujet** : Paiement à double confirmation (séquestre).
- **Appris** : Machine à états (6 étapes), idempotence (clé d'idempotence), webhook HMAC, journal append-only.
- **Application** : `PaymentController.php` avec machine à états, journal `payment_ledger`.

## J7 - WAF
- **Sujet** : Web Application Firewall (ModSecurity).
- **Appris** : OWASP CRS, niveau de paranoïa, mode DetectionOnly vs blocage.
- **Application** : Configuration du WAF (Nginx + ModSecurity + CRS) qui bloque les injections SQL.

## J8 - Soutenance
- **Sujet** : Préparation de la soutenance.
- **Appris** : Structurer un PowerPoint (10-15 slides), scénario de démonstration (3 minutes), réponses aux questions.
- **Application** : Préparation des livrables (guide utilisateur, vidéo, journal de bord).
