# Architecture de Déploiement - Relais Diaspora

## 1. Schéma réseau (Docker)

```mermaid
flowchart TB
  U["Navigateur / PWA<br/>(React + TS)"]
  subgraph NET_EDGE["Réseau edge (public)"]
    WAF["Nginx + ModSecurity<br/>WAF · TLS · limitation de débit"]
    FRONT["Front statique<br/>build Vite + service worker"]
    LK["LiveKit (WebRTC)"]
    TURN["TURN / coturn<br/>relais média"]
  end
  subgraph NET_APP["Réseau app (privé)"]
    API["API Laravel 13<br/>PHP 8.4 · Sanctum"]
    REV["Reverb<br/>WebSocket temps réel"]
    WRK["Workers de file<br/>détection · webhooks · paiements"]
    SCH["Planificateur<br/>délai litige 72 h"]
  end
  subgraph NET_DATA["Réseau data (isolé)"]
    PG[("PostgreSQL<br/>données · journal append-only")]
    RD[("Redis<br/>files · cache · sessions")]
  end
  PAY["Prestataire de paiement<br/>(simulé) — webhook HMAC"]
  U -->|HTTPS| WAF
  U -->|WebRTC| LK
  U -.->|relais| TURN
  WAF --> FRONT
  WAF -->|/api| API
  WAF -->|/app WebSocket| REV
  API --> PG
  API --> RD
  API -->|jeton court| LK
  REV --> RD
  WRK --> PG
  WRK --> RD
  SCH --> API
  PAY -->|webhook signé + horodatage| WAF
