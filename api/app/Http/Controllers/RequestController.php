<?php

namespace App\Http\Controllers;

use App\Models\Request as Demande; // On renomme pour éviter le conflit avec Illuminate\Http\Request
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RequestController extends Controller
{
    /**
     * Afficher la liste des demandes.
     * Route : GET /api/requests
     */
    public function index(Request $httpRequest)
    {
        $user = $httpRequest->user();

        // Si c'est un client, il voit ses propres demandes.
        // Si c'est un intervenant, il voit les demandes publiées.
        if ($user->role === 'client') {
            $demandes = Demande::where('client_id', $user->id)->get();
        } else {
            $demandes = Demande::where('statut', 'publiee')->get();
        }

        return response()->json($demandes);
    }

    /**
     * Créer une nouvelle demande (les 4 types).
     * Route : POST /api/requests
     */
       public function store(Request $httpRequest)
    {
        // 1. Validation de base
        $validator = Validator::make($httpRequest->all(), [
            'type' => 'required|string|in:course,service,maison,construction',
            'titre' => 'required|string|max:150',
            'description' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 2. Reconstruction du payload (si le front envoie les données à plat)
        $payload = $httpRequest->input('payload', []);
        
        // Si le payload est vide, on le construit à partir des champs à plat
        if (empty($payload)) {
            if ($httpRequest->type === 'service') {
                $payload = [
                    'categorie' => $httpRequest->input('categorie', 'Général'),
                    'description' => $httpRequest->description,
                    'rendez_vous' => $httpRequest->input('date_rendez_vous', now()->addDays(7)),
                ];
            } elseif ($httpRequest->type === 'course') {
                $payload = [
                    'articles' => $httpRequest->input('articles', []),
                    'budget_plafond' => $httpRequest->input('budget_plafond', 0),
                    'lieu_livraison' => $httpRequest->input('ville', ''),
                    'delai' => $httpRequest->input('delai', now()->addDays(7)),
                ];
            }
            // Ajouter les autres types (maison, construction) ici si besoin
        }

        // 3. Création de la demande
        $demande = Demande::create([
            'client_id' => $httpRequest->user()->id,
            'type' => $httpRequest->type,
            'titre' => $httpRequest->titre,
            'description' => $httpRequest->description,
            'payload' => $payload,
            'statut' => 'publiee',
        ]);

        return response()->json($demande, 201);
    }

    /**
     * Afficher une demande spécifique.
     * Route : GET /api/requests/{id}
     */
    public function show(string $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json(['message' => 'Demande introuvable'], 404);
        }

        return response()->json($demande);
    }

    /**
     * Mettre à jour une demande (changement de statut par exemple).
     * Route : PUT/PATCH /api/requests/{id}
     */
    public function update(Request $httpRequest, string $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json(['message' => 'Demande introuvable'], 404);
        }

        // Seul le client propriétaire peut modifier sa demande
        if ($demande->client_id !== $httpRequest->user()->id) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        $demande->update($httpRequest->only(['titre', 'description', 'payload', 'statut']));

        return response()->json($demande);
    }

    /**
     * Supprimer une demande.
     * Route : DELETE /api/requests/{id}
     */
    public function destroy(string $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json(['message' => 'Demande introuvable'], 404);
        }

        $demande->delete();
        return response()->json(['message' => 'Demande supprimée']);
    }
}