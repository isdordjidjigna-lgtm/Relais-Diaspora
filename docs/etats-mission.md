# Diagramme d'états : Mission (F7)

Ce diagramme modélise le cycle de vie d'une demande, depuis sa publication par le client jusqu'à sa confirmation finale. 
Le serveur bloque toute transition non prévue par cette machine à états (erreur 409).

```mermaid
stateDiagram-v2
    %% ÉTAT INITIAL : Le client publie sa demande (F2 à F5)
    [*] --> publiee : Client publie une demande
    
    %% Le client choisit une offre (F6). Une mission est alors créée.
    publiee --> attribuee : Client accepte une offre
    
    %% L'intervenant commence le travail
    attribuee --> en_cours : L'intervenant démarre la mission
    
    %% L'intervenant dépose une preuve (photo, reçu) - F7
    en_cours --> preuve_deposee : Dépôt d'une étape avec preuve
    
    %% Le prestataire est en route pour livrer (pour les courses/achats)
    preuve_deposee --> en_route : Intervenant déclare "en route"
    
    %% L'intervenant affirme avoir livré
    en_route --> livree : Intervenant déclare "livré"
    
    %% Le client valide la réception avec le code de remise (F8)
    livree --> confirmee : Client saisit le code de remise
    
    %% ANNULATION : Possible par le client ou l'intervenant selon les règles
    publiee --> annulee : Annulation
    attribuee --> annulee : Annulation
    en_cours --> annulee : Annulation (litige ou accord)
    
    %% ÉTATS FINAUX : La mission est terminée
    confirmee --> [*]
    annulee --> [*]

    %% COMMENTAIRES EXPLICATIFS
    note right of publiee
        Visible par les intervenants validés.
        Peut recevoir plusieurs offres (F6).
    end note

    note right of attribuee
        Une seule offre est acceptée.
        Un paiement (séquestre) doit être initié.
    end note

    note right of livree
        En attente du code de remise (F8)
        saisi par le client.
    end note