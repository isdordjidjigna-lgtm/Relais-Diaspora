<?php

namespace App\Http\Controllers;

use App\Models\DetectionAlert;
use App\Models\Message;
use App\Models\Mission; // On importe le service
use App\Services\DetectionService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MessageController extends Controller
{
    /**
     * Liste des messages d'une mission.
     * Route : GET /api/missions/{id}/messages
     */
    public function index(string $missionId)
    {
        // On ne renvoie que le contenu filtré (jamais le contenu original)
        $messages = Message::where('mission_id', $missionId)
            ->orderBy('created_at', 'asc')
            ->get(['id', 'mission_id', 'sender_id', 'contenu_filtre', 'flagged', 'created_at']);

        return response()->json($messages);
    }

    /**
     * Envoyer un message (avec détection).
     * Route : POST /api/missions/{id}/messages
     */
    public function store(Request $httpRequest, string $missionId, DetectionService $detector)
    {
        $mission = Mission::find($missionId);
        if (! $mission) {
            return response()->json(['message' => 'Mission introuvable'], 404);
        }

        $validator = Validator::make($httpRequest->all(), [
            'contenu' => 'required|string|max:2000',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 1. On analyse le message avec le service de détection
        $analyse = $detector->analyze($httpRequest->contenu);

        // 2. On crée le message en base
        $message = Message::create([
            'mission_id' => $mission->id,
            'sender_id' => $httpRequest->user()->id,
            'contenu_original' => $httpRequest->contenu, // Gardé pour l'audit
            'contenu_filtre' => $analyse['contenu_filtre'], // Ce que verra l'autre
            'flagged' => $analyse['flagged'],
            'score_detection' => $analyse['score_detection'],
            'regles_declenchees' => $analyse['regles_declenchees'],
        ]);

        // 3. Si le message est flaggé, on crée une alerte pour le responsable
        if ($analyse['flagged']) {
            DetectionAlert::create([
                'user_id' => $httpRequest->user()->id,
                'mission_id' => $mission->id,
                'message_id' => $message->id,
                'type' => 'contact_tente',
                'gravite' => 'haute',
                'statut' => 'ouverte',
            ]);
        }

        return response()->json($message, 201);
    }
}
