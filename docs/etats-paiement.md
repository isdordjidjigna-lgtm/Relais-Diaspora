# Diagramme d'états : Paiement (Règle B)

Ce diagramme modélise le cycle de vie d'un paiement. 
Chaque transition est contrôlée côté serveur. Toute tentative non prévue renvoie une erreur 409 (Conflict).

```mermaid
stateDiagram-v2
    %% ÉTAT INITIAL : Le client lance l'action depuis l'interface
    [*] --> initie : Client clique sur "Payer"
    
    %% ÉTAPE 1 : En attente du retour du simulateur de prestataire (PSP)
    initie --> attente_fonds : Webhook PSP (fonds reçus)
    initie --> annule : Échec PSP ou annulation
    
    %% ÉTAPE 2 : Les fonds sont bloqués (séquestre). C'est ici que la mission peut démarrer.
    attente_fonds --> sequestre : Fonds bloqués (séquestre)
    attente_fonds --> annule : Échec du PSP (retard, erreur)
    
    %% ÉTAPE 3 : Le client a validé la remise (via code secret), on déclenche le versement
    sequestre --> versement_envoye : Client valide la remise (Code secret)
    
    %% INTERRUPTION : Possibilité d'ouvrir un litige depuis le séquestre
    sequestre --> litige : Contestation du client
    
    %% ÉTAPE 4 : L'argent est virtuellement en route vers l'intervenant
    versement_envoye --> attente_confirmation : Intervention envoyée
    
    %% ÉTAPE 5 : L'intervenant doit confirmer qu'il a bien reçu l'argent
    attente_confirmation --> cloture : L'intervenant confirme la réception (OTP)
    
    %% INTERRUPTION : Si l'intervenant ne reçoit rien après 72h (CDC)
    attente_confirmation --> litige : Délai de 72h dépassé (non reçu)
    
    %% RÉSOLUTION DES LITIGES : Le responsable tranche manuellement
    litige --> cloture : Décision du responsable (versement)
    litige --> annule : Décision du responsable (remboursement)
    
    %% ÉTATS FINAUX : Le paiement est terminé, plus aucune action possible
    annule --> [*]
    cloture --> [*]

    %% NOTES EXPLICATIVES (affichées sur le diagramme)
    note right of initie
        Clé d'idempotence obligatoire
        pour éviter le double clic.
    end note

    note right of sequestre
        L'argent est bloqué. 
        La mission peut démarrer.
    end note