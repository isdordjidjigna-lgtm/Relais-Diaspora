# Architecture des Composants - Relais Diaspora

## 1. Couches applicatives (Back-end)

```mermaid
flowchart LR
  subgraph FRONT["Front PWA"]
    P["Pages"] --> S["État + cache API"]
    S --> SW["Service worker<br/>mode hors connexion"]
  end
  subgraph API["API Laravel — couches"]
    C["Contrôleurs + Policies<br/>(rôles)"] --> SV["Services métier"]
    SV --> DET["Détection de contacts<br/>normaliser → règles → score → décider → journaliser"]
    SV --> PAYM["Machine d'états du paiement<br/>transitions serveur · idempotence"]
    SV --> MIS["Machine d'états de la mission"]
    SV --> LED["Registre append-only<br/>montants en FCFA entiers"]
    SV --> CALL["Appels : jeton court + pseudonyme"]
    SV --> R["Repositories Eloquent"]
  end
  DB[("PostgreSQL")]
  Q[("Redis")]
  P -->|REST /api| C
  P -->|WebSocket| RV["Reverb"]
  R --> DB
  SV --> Q
  PAYM --> LED
