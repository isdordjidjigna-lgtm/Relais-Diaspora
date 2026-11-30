## 8. État d'avancement (à mettre à jour à chaque session)

### Fait
- Analyse CDC complète.
- Plan de travail 8 jours + répartition binôme.
- Contrat **OpenAPI v1** proposé (à valider et déposer dans `docs/openapi.yaml`).
- Décision : **commencer par le back-end** (contrat → base → endpoints → front consomme).
- **Dictionnaire de données** créé et versionné (`docs/dictionnaire-donnees.md`).
- **Environnement prêt** : PHP 8.3 (Windows), Node 24 LTS (via nvm), Docker 29.9.3, Composer 2.10.

### En cours
- Conception du MCD/MLD et du contrat OpenAPI v1.

### Prochaines étapes décidées
- Valider le dictionnaire de données et le MCD/MLD.
- Geler `docs/openapi.yaml` en binôme.
- Créer le projet Laravel via Docker (sous-dossier `api/`).