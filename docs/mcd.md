# Modèle Conceptuel de Données (MCD) - Relais Diaspora

```mermaid
erDiagram
    USER ||--o| INTERVENANT : "a un profil"
    USER ||--o{ REQUEST : "publie (client)"
    USER ||--o{ MESSAGE : "envoie"
    USER ||--o{ DETECTION_ALERT : "déclenche"
    USER ||--o{ DISPUTE : "ouvre"
    USER ||--o{ REVIEW : "rédige"
    
    REQUEST ||--o{ OFFER : "reçoit"
    REQUEST ||--o| MISSION : "devient"
    
    INTERVENANT ||--o{ OFFER : "propose"
    INTERVENANT ||--o{ MISSION : "exécute"
    INTERVENANT ||--o{ REVIEW : "reçoit"
    
    MISSION ||--o{ MISSION_STEP : "contient"
    MISSION ||--o{ MESSAGE : "contexte du chat"
    MISSION ||--o| PAYMENT : "est payée par"
    
    MESSAGE ||--o| DETECTION_ALERT : "peut générer"
    
    PAYMENT ||--o{ PAYMENT_LEDGER : "génère des écritures"
    PAYMENT ||--o| DISPUTE : "peut faire l'objet"
    
    USER {
        bigint id PK
        string role
        string statut_validation
    }
    REQUEST {
        bigint id PK
        bigint client_id FK
        string type
        string statut
    }
    MISSION {
        bigint id PK
        bigint request_id FK
        bigint offer_id FK
        string statut
    }
    PAYMENT {
        bigint id PK
        bigint mission_id FK
        string statut
        int montant
    }