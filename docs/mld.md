
### Étape 2 : Le MLD (Mermaid)

Crée le fichier `docs/mld.md` et colle ceci. C'est la version "base de données" avec les vraies clés étrangères (FK) :

```markdown
# Modèle Logique de Données (MLD) - Relais Diaspora

```mermaid
erDiagram
    users {
        BIGINT id PK
        VARCHAR role
        VARCHAR email
        VARCHAR phone
        VARCHAR statut_validation
    }
    intervenants {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR type_intervenant
    }
    requests {
        BIGINT id PK
        BIGINT client_id FK
        VARCHAR type
        VARCHAR statut
        JSONB payload
    }
    offers {
        BIGINT id PK
        BIGINT request_id FK
        BIGINT intervenant_id FK
        INTEGER prix
        VARCHAR statut
    }
    missions {
        BIGINT id PK
        BIGINT request_id FK
        BIGINT offer_id FK
        BIGINT client_id FK
        BIGINT intervenant_id FK
        VARCHAR statut
        VARCHAR code_remise_hash
    }
    mission_steps {
        BIGINT id PK
        BIGINT mission_id FK
        BIGINT created_by FK
        VARCHAR libelle
    }
    messages {
        BIGINT id PK
        BIGINT mission_id FK
        BIGINT sender_id FK
        TEXT contenu_filtre
        BOOLEAN flagged
    }
    detection_alerts {
        BIGINT id PK
        BIGINT user_id FK
        BIGINT mission_id FK
        BIGINT message_id FK
        VARCHAR type
    }
    payments {
        BIGINT id PK
        BIGINT mission_id FK
        INTEGER montant
        VARCHAR statut
        VARCHAR idempotency_key
    }
    payment_ledger {
        BIGINT id PK
        BIGINT payment_id FK
        VARCHAR type_ecriture
        INTEGER montant
    }
    disputes {
        BIGINT id PK
        BIGINT payment_id FK
        BIGINT ouvert_par FK
        VARCHAR statut
    }
    reviews {
        BIGINT id PK
        BIGINT mission_id FK
        BIGINT auteur_id FK
        BIGINT intervenant_id FK
        SMALLINT note
    }

    users ||--o| intervenants : "user_id"
    users ||--o{ requests : "client_id"
    requests ||--o{ offers : "request_id"
    intervenants ||--o{ offers : "intervenant_id"
    requests ||--o| missions : "request_id"
    offers ||--o| missions : "offer_id"
    users ||--o{ missions : "client_id"
    intervenants ||--o{ missions : "intervenant_id"
    missions ||--o{ mission_steps : "mission_id"
    users ||--o{ mission_steps : "created_by"
    missions ||--o{ messages : "mission_id"
    users ||--o{ messages : "sender_id"
    users ||--o{ detection_alerts : "user_id"
    missions ||--o{ detection_alerts : "mission_id"
    messages ||--o{ detection_alerts : "message_id"
    missions ||--o| payments : "mission_id"
    payments ||--o{ payment_ledger : "payment_id"
    payments ||--o| disputes : "payment_id"
    users ||--o{ disputes : "ouvert_par"
    missions ||--o| reviews : "mission_id"
    users ||--o{ reviews : "auteur_id"
    intervenants ||--o{ reviews : "intervenant_id"