# Dictionnaire de données — Relais Diaspora

**Projet** : Relais Diaspora (PWA de services à distance)
**Date** : J1
**Auteur** : [Ton Nom]
**Version** : 1.0

## Conventions
- **Type** : Type SQL PostgreSQL (`BIGINT`, `VARCHAR(n)`, `TEXT`, `INTEGER`, `BOOLEAN`, `TIMESTAMP`, `JSONB`, `DECIMAL`).
- **Oblig.** : `Oui` / `Non`.
- **Contexte DDD** : Bounded Context (Identity, Request, Mission, Messaging, Payment) pour l'architecture Laravel.

---

## 1. `users` — Utilisateur
**Contexte DDD** : Identity
**Rôle** : Tout compte de la plateforme (client, intervenant, responsable, administrateur).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK, auto-increment |
| `display_name` | VARCHAR(80) | Oui | Nom affiché (pseudonyme possible pour l'appel) | — |
| `email` | VARCHAR(255) | Oui | Identifiant de connexion | UNIQUE ; jamais exposé en API |
| `phone` | VARCHAR(30) | Oui | Contact de secours | Jamais exposé en API |
| `password_hash` | VARCHAR(255) | Oui | Hash bcrypt/argon2 | Jamais en clair |
| `role` | VARCHAR(20) | Oui | Rôle plateforme | `client` \| `intervenant` \| `responsable` \| `administrateur` |
| `statut_validation` | VARCHAR(20) | Oui | Validation du compte | `en_attente` \| `valide` \| `refuse` (obligatoire intervenants) |
| `piece_identite_ref` | VARCHAR(255) | Non | Référence pièce fictive | Disque privé |
| `consentement_rgpd_at` | TIMESTAMP | Non | Date de consentement | Loi 2019-014 |
| `created_at` | TIMESTAMP | Oui | Création | — |
| `updated_at` | TIMESTAMP | Non | Dernière modification | — |

---

## 2. `intervenants` — Profil Intervenant
**Contexte DDD** : Identity
**Rôle** : Données spécifiques au rôle `intervenant`.

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK, auto-increment |
| `user_id` | BIGINT UNSIGNED | Oui | Lien vers le compte | FK → `users.id`, UNIQUE |
| `type_intervenant` | VARCHAR(30) | Oui | Type de prestation | `livreur` \| `prestataire` \| `gardien` \| `artisan` |
| `zone_geographique` | VARCHAR(120) | Non | Zone d'intervention | — |
| `note_moyenne` | DECIMAL(3,2) | Non | Moyenne des avis | NULL si aucun avis |
| `nombre_missions` | INTEGER | Oui | Compteur de missions terminées | Défaut 0 |
| `created_at` | TIMESTAMP | Oui | Création | — |
| `updated_at` | TIMESTAMP | Non | Modification | — |

---

## 3. `requests` — Demande
**Contexte DDD** : Request
**Rôle** : Moteur unique des 4 types (course, service, maison, construction).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `client_id` | BIGINT UNSIGNED | Oui | Auteur de la demande | FK → `users.id` |
| `type` | VARCHAR(20) | Oui | Type de demande | `course` \| `service` \| `maison` \| `construction` |
| `statut` | VARCHAR(30) | Oui | État de la demande | `publiee` \| `attribuee` \| `en_cours` \| `preuve_deposee` \| `en_route` \| `livree` \| `confirmee` \| `annulee` |
| `titre` | VARCHAR(150) | Oui | Résumé court | — |
| `description` | TEXT | Oui | Description libre | Analysée par le détecteur (F10) |
| `payload` | JSONB | Oui | Champs spécifiques au type | Validé par schéma OpenAPI |
| `adresse_masquee` | BOOLEAN | Oui | Masquage adresse (maison) | Défaut false ; true avant attribution |
| `attribuee_at` | TIMESTAMP | Non | Date d'attribution | — |
| `created_at` | TIMESTAMP | Oui | Création | — |
| `updated_at` | TIMESTAMP | Non | Modification | — |

---

## 4. `offers` — Offre
**Contexte DDD** : Request
**Rôle** : Proposition d'un intervenant (prix + délai) sur une demande publiée.

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `request_id` | BIGINT UNSIGNED | Oui | Demande ciblée | FK → `requests.id` |
| `intervenant_id` | BIGINT UNSIGNED | Oui | Auteur de l'offre | FK → `intervenants.id` |
| `prix` | INTEGER | Oui | Montant proposé en FCFA | Entier (XOF) |
| `delai` | TIMESTAMP | Oui | Date/heure de livraison proposée | — |
| `statut` | VARCHAR(20) | Oui | État de l'offre | `proposee` \| `acceptee` \| `refusee` |
| `message` | TEXT | Non | Commentaire optionnel | Analysé par le détecteur |
| `created_at` | TIMESTAMP | Oui | Création | — |
| `updated_at` | TIMESTAMP | Non | Modification | — |

---

## 5. `missions` — Mission
**Contexte DDD** : Mission
**Rôle** : Exécution d'une demande attribuée (relation client ↔ intervenant).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `request_id` | BIGINT UNSIGNED | Oui | Demande d'origine | FK → `requests.id`, UNIQUE |
| `offer_id` | BIGINT UNSIGNED | Oui | Offre acceptée | FK → `offers.id`, UNIQUE |
| `client_id` | BIGINT UNSIGNED | Oui | Client (dénormalisé) | FK → `users.id` |
| `intervenant_id` | BIGINT UNSIGNED | Oui | Intervenant (dénormalisé) | FK → `intervenants.id` |
| `statut` | VARCHAR(30) | Oui | État opérationnel | Miroir de `requests.statut` |
| `code_remise_hash` | VARCHAR(255) | Non | Hash du code de remise (F8) | Jamais en clair |
| `code_remise_expires_at`| TIMESTAMP | Non | Expiration du code | — |
| `code_remise_utilise_at`| TIMESTAMP | Non | Date d'utilisation | Usage unique prouvé |
| `created_at` | TIMESTAMP | Oui | Création | — |
| `updated_at` | TIMESTAMP | Non | Modification | — |

---

## 6. `mission_steps` — Étape avec preuve
**Contexte DDD** : Mission
**Rôle** : Journal horodaté des étapes déclarées par l'intervenant, avec preuve photo (immuable).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `mission_id` | BIGINT UNSIGNED | Oui | Mission concernée | FK → `missions.id` |
| `libelle` | VARCHAR(120) | Oui | Nom de l'étape | — |
| `description` | TEXT | Non | Détail optionnel | Analysé par le détecteur |
| `preuve_path` | VARCHAR(255) | Non | Chemin disque privé | Métadonnées EXIF supprimées |
| `preuve_mime` | VARCHAR(80) | Non | Type MIME validé | `image/jpeg`, `image/png` |
| `preuve_taille` | INTEGER | Non | Taille en octets | — |
| `created_by` | BIGINT UNSIGNED | Oui | Auteur (intervenant ou client) | FK → `users.id` |
| `created_at` | TIMESTAMP | Oui | Horodatage | Jamais modifié |

---

## 7. `messages` — Message
**Contexte DDD** : Messaging
**Rôle** : Chat rattaché à une mission, avec détection des coordonnées (F9, F10).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `mission_id` | BIGINT UNSIGNED | Oui | Mission concernée | FK → `missions.id` |
| `sender_id` | BIGINT UNSIGNED | Oui | Auteur | FK → `users.id` |
| `contenu_original` | TEXT | Oui | Texte brut reçu | Jamais exposé en API |
| `contenu_filtre` | TEXT | Oui | Texte après masquage | C'est ce qui est exposé |
| `flagged` | BOOLEAN | Oui | Alerte coordonnées détectées | Défaut false |
| `score_detection` | DECIMAL(4,3) | Non | Score du moteur (0-1) | Traçabilité |
| `regles_declenchees`| JSONB | Non | Liste des règles matchées | Audit |
| `created_at` | TIMESTAMP | Oui | Horodatage | — |

---

## 8. `detection_alerts` — Alerte de détection
**Contexte DDD** : Messaging
**Rôle** : Trace des détections pour le responsable (F10, F13).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `user_id` | BIGINT UNSIGNED | Oui | Auteur de la tentative | FK → `users.id` |
| `mission_id` | BIGINT UNSIGNED | Non | Contexte mission | FK → `missions.id`, NULL si hors mission |
| `message_id` | BIGINT UNSIGNED | Non | Message déclencheur | FK → `messages.id` |
| `type` | VARCHAR(30) | Oui | Type d'alerte | `contact_tente` \| `contournement` \| `demande_contact_responsable` \| `recidive` |
| `gravite` | VARCHAR(20) | Oui | Niveau de gravité | `faible` \| `moyenne` \| `haute` |
| `statut` | VARCHAR(20) | Oui | État de l'alerte | `ouverte` \| `traitee` |
| `traitee_par` | BIGINT UNSIGNED | Non | Responsable ayant traité | FK → `users.id` |
| `traitee_at` | TIMESTAMP | Non | Date de traitement | — |
| `created_at` | TIMESTAMP | Oui | Création | — |

---

## 9. `payments` — Paiement
**Contexte DDD** : Payment
**Rôle** : Séquestre simulé + double confirmation (F12, règle B).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `mission_id` | BIGINT UNSIGNED | Oui | Mission payée | FK → `missions.id`, UNIQUE |
| `montant` | INTEGER | Oui | Montant en FCFA | Entier (XOF) |
| `devise` | VARCHAR(3) | Oui | Devise | Défaut `XOF` |
| `statut` | VARCHAR(30) | Oui | État du paiement | `initie` \| `attente_fonds` \| `sequestre` \| `versement_envoye` \| `attente_confirmation` \| `cloture` \| `litige` |
| `idempotency_key` | VARCHAR(64) | Oui | Clé d'idempotence | UNIQUE |
| `psp_ref` | VARCHAR(120) | Non | Référence du PSP | — |
| `psp_statut` | VARCHAR(30) | Non | Statut retour PSP | `succes` \| `echec` \| `retard` |
| `confirme_client_at` | TIMESTAMP | Non | Confirmation client | — |
| `confirme_intervenant_at`| TIMESTAMP | Non | Confirmation intervenant | — |
| `cloture_at` | TIMESTAMP | Non | Clôture finale | — |
| `litige_ouvert_at` | TIMESTAMP | Non | Ouverture litige | — |
| `litige_motif` | TEXT | Non | Motif du litige | — |
| `created_at` | TIMESTAMP | Oui | Création | — |
| `updated_at` | TIMESTAMP | Non | Modification | — |

---

## 10. `payment_ledger` — Écriture du journal
**Contexte DDD** : Payment
**Rôle** : Journal append-only et immuable des mouvements (règle B).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `payment_id` | BIGINT UNSIGNED | Oui | Paiement concerné | FK → `payments.id` |
| `type_ecriture` | VARCHAR(30) | Oui | Type de mouvement | `initiation` \| `fonds_recus` \| `sequestre` \| `versement_envoye` \| `confirmation` \| `cloture` \| `litige` \| `remboursement` |
| `montant` | INTEGER | Oui | Montant en FCFA | Entier |
| `sens` | VARCHAR(10) | Oui | Sens de l'écriture | `debit` \| `credit` |
| `reference` | VARCHAR(120) | Non | Référence externe | PSP, reçu |
| `metadonnees` | JSONB | Non | Contexte | — |
| `created_at` | TIMESTAMP | Oui | Horodatage | Jamais modifié |

---

## 11. `disputes` — Litige
**Contexte DDD** : Payment
**Rôle** : Traçabilité du litige et de la décision du responsable (F12).

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `payment_id` | BIGINT UNSIGNED | Oui | Paiement concerné | FK → `payments.id` |
| `ouvert_par` | BIGINT UNSIGNED | Oui | Auteur de l'ouverture | FK → `users.id` |
| `motif` | TEXT | Oui | Raison | — |
| `statut` | VARCHAR(20) | Oui | État du litige | `ouvert` \| `en_examen` \| `resolu_versement` \| `resolu_remboursement` |
| `decision` | TEXT | Non | Décision motivée | — |
| `decide_par` | BIGINT UNSIGNED | Non | Responsable décideur | FK → `users.id` |
| `decide_at` | TIMESTAMP | Non | Date de décision | — |
| `created_at` | TIMESTAMP | Oui | Ouverture | — |
| `updated_at` | TIMESTAMP | Non | Modification | — |

---

## 12. `reviews` — Avis
**Contexte DDD** : Mission
**Rôle** : Note après clôture (F16). À implémenter après les modules M.

| Nom attribut | Type | Oblig. | Description / rôle | Contrainte |
|---|---|---|---|---|
| `id` | BIGINT UNSIGNED | Oui | Identifiant technique | PK |
| `mission_id` | BIGINT UNSIGNED | Oui | Mission évaluée | FK → `missions.id`, UNIQUE |
| `auteur_id` | BIGINT UNSIGNED | Oui | Client évaluateur | FK → `users.id` |
| `intervenant_id` | BIGINT UNSIGNED | Oui | Intervenant évalué | FK → `intervenants.id` |
| `note` | SMALLINT | Oui | Note de 1 à 5 | CHECK (note >= 1 AND note <= 5) |
| `commentaire` | TEXT | Non | Commentaire | Analysé par le détecteur |
| `created_at` | TIMESTAMP | Oui | Création | — |