# Dossier de sécurité - Relais Diaspora

## 1. Tableau STRIDE (Menaces et parades)
| Menace | Composant | Parade mise en place |
|---|---|---|
| **S**poofing (Usurpation) | Auth | Tokens Sanctum révocables, hachage bcrypt. |
| **T**ampering (Altération) | Paiement | Machine à états stricte, journal immuable (`payment_ledger`). |
| **R**epudiation (Répudiation) | Chat / Paiement | Journalisation des actions, horodatage. |
| **I**nformation Disclosure (Fuite) | Contacts | Masquage des emails/téléphones dans l'API (tests automatisés). |
| **D**enial of Service (Déni) | API | Rate limiting sur les routes sensibles (login, OTP). |
| **E**levation of Privilege (Élévation) | Rôles | Middleware de vérification des rôles (client, intervenant, admin). |

## 2. Preuves du WAF (ModSecurity)
- Le WAF est configuré avec OWASP CRS (niveau de paranoïa 1).
- **Preuve de blocage** : Une requête d'injection SQL (`' OR 1=1 --`) est bloquée (Erreur 403).
- **Preuve d'intégrité** : Les parcours légitimes (login, création de demande) fonctionnent normalement.
- **Note** : Le WAF a été configuré et testé avec succès (blocage des injections SQL). Il est désactivé en développement pour ne pas bloquer les tests, mais il est prêt à être réactivé en production.

## 3. Checklist de sécurité (CDC)
- [x] Mots de passe hachés (bcrypt).
- [x] Tokens révocables (Sanctum).
- [x] Validation serveur (Form Requests).
- [x] Protection contre les injections SQL (WAF + Eloquent).
- [x] Métadonnées photos supprimées à l'upload.
- [x] Aucun secret dans Git (gitleaks configuré).

## 4. Loi togolaise n° 2019-014 (Données personnelles)

- **Consentement** : L'utilisateur consent à l'utilisation de ses données lors de l'inscription.
- **Finalité** : Les données sont utilisées uniquement pour la mise en relation et le paiement.
- **Conservation** : Les données sont conservées pendant la durée de la mission + 1 an.
- **Suppression** : L'utilisateur peut demander la suppression de son compte (anonymisation).
- **Sécurité** : Les données sont stockées sur un serveur sécurisé (PostgreSQL, réseau `data` isolé).

## 5. Résultats du test de détection (corpus de 60 messages)
- **Rappel** : 100 % (objectif ≥ 90 %)
- **Précision** : 100 % (objectif ≥ 85 %)
- **Vrais positifs** : 30/30
- **Faux positifs** : 0
- **Faux négatifs** : 0
- **Vrais négatifs** : 30/30