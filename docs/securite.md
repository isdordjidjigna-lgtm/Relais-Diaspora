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

## 3. Checklist de sécurité (CDC)
- [x] Mots de passe hachés (bcrypt).
- [x] Tokens révocables (Sanctum).
- [x] Validation serveur (Form Requests).
- [x] Protection contre les injections SQL (WAF + Eloquent).
- [x] Métadonnées photos supprimées à l'upload.
- [x] Aucun secret dans Git (gitleaks configuré).