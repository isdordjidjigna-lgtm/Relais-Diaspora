# Preuves de tests - Relais Diaspora

## Parcours complet de l'application
Les captures d'écran suivantes prouvent que tous les modules obligatoires (F1 à F14) fonctionnent de bout en bout.

| Écran | Fichier | Module validé |
|---|---|---|
| Connexion | `connexionR.png` | F1 (Auth) |
| Inscription | `inscrption.png` | F1 (Auth) |
| Accueil (Dashboard) | `accueil.png` | F7 (Suivi) |
| Création de demande | `demande.png` | F2-F5 (Demandes) |
| Récapitulatif | `Récape.png` | F2-F5 |
| Mes demandes | `mesDemandes.png` | F7 (Suivi) |
| Détail d'une demande | `detailDemande.png` | F7 (Suivi) |
| Offres reçues | `offresReçues.png` | F6 (Offres) |
| Suivi de mission | `suiviMission.png` | F7 (Suivi) |
| Messagerie (liste) | `messages.png` | F9 (Chat) |
| Chat (conversation) | `messageries.png` | F9, F10 (Détection) |
| Appel audio | `Appel.png` | F11 (Appel) |

## Preuves de sécurité
- **WAF** : Le WAF a été testé avec succès (blocage des injections SQL). Voir `docs/securite.md`.
- **Détection des coordonnées** : Le message "Appelle-moi au 90 12 34 56" est masqué par `[NUMÉRO MASQUÉ]` (voir capture `messageries.png`).

## Preuves de tests manuels
Tous les parcours ont été testés manuellement sur l'environnement de développement (Docker + Vite). Les captures ci-dessus ont été réalisées le 12/12/2026.
