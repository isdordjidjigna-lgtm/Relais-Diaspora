<?php

namespace App\Http\Controllers;

use App\Models\Mission;
use App\Models\Offer; // On renomme pour éviter le conflit avec Illuminate\Http\Request
use App\Models\Request as Demande; // <-- On importe le modèle Mission
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class OfferController extends Controller
{
    /**
     * Proposer une offre sur une demande.
     * Route : POST /api/requests/{id}/offers
     */
    public function store(Request $httpRequest, string $requestId)
    {
        // 1. On vérifie que l'utilisateur est bien un intervenant validé
        $user = $httpRequest->user();
        if ($user->role !== 'intervenant' || $user->statut_validation !== 'valide') {
            return response()->json(['message' => 'Seul un intervenant validé peut proposer une offre.'], 403);
        }

        // 2. On vérifie que la demande existe et est encore ouverte
        $demande = Demande::find($requestId);
        if (! $demande || $demande->statut !== 'publiee') {
            return response()->json(['message' => 'Demande introuvable ou déjà attribuée.'], 404);
        }

        // 3. Validation des données de l'offre
        $validator = Validator::make($httpRequest->all(), [
            'prix' => 'required|integer|min:1',
            'delai' => 'required|date|after:now',
            'message' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 4. Création de l'offre
        $intervenant = $user->intervenant;
        if (! $intervenant) {
            return response()->json(['message' => 'Profil intervenant introuvable.'], 404);
        }

        $offre = Offer::create([
            'request_id' => $demande->id,
            'intervenant_id' => $intervenant->id,
            'prix' => $httpRequest->prix,
            'delai' => $httpRequest->delai,
            'message' => $httpRequest->message,
            'statut' => 'proposee',
        ]);

        return response()->json($offre, 201);
    }

    /**
     * Accepter une offre (côté client).
     * Route : POST /api/offers/{id}/accept
     */
    public function accept(Request $httpRequest, string $offerId)
    {
        $offre = Offer::find($offerId);
        if (! $offre) {
            return response()->json(['message' => 'Offre introuvable.'], 404);
        }

        $demande = $offre->request;

        // 1. Vérifier que c'est bien le client qui a créé la demande
        if ($demande->client_id !== $httpRequest->user()->id) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        // 2. Vérifier que la demande est toujours ouverte
        if ($demande->statut !== 'publiee') {
            return response()->json(['message' => 'Cette demande a déjà été attribuée.'], 409);
        }

        // 3. Accepter l'offre et refuser les autres
        $offre->update(['statut' => 'acceptee']);

        // On refuse toutes les autres offres de cette demande
        Offer::where('request_id', $demande->id)
            ->where('id', '!=', $offre->id)
            ->update(['statut' => 'refusee']);

        // 4. Mettre à jour la demande
        $demande->update([
            'statut' => 'attribuee',
            'attribuee_at' => now(),
        ]);

        // 5. Créer la mission (Le lien entre le client et l'intervenant)
        // On utilise l'import Mission en haut du fichier
        $mission = Mission::create([
            'request_id' => $demande->id,
            'offer_id' => $offre->id,
            'client_id' => $demande->client_id,
            'intervenant_id' => $offre->intervenant_id,
            'statut' => 'en_cours',
        ]);

        return response()->json([
            'message' => 'Offre acceptée avec succès.',
            'offre' => $offre,
            'demande' => $demande,
            'mission' => $mission, // On renvoie la mission pour prouver qu'elle est créée
        ]);
    }
}
