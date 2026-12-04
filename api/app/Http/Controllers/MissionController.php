<?php

namespace App\Http\Controllers;

use App\Models\Mission;
use App\Models\MissionStep;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MissionController extends Controller
{
    /**
     * Afficher les détails d'une mission.
     * Route : GET /api/missions/{id}
     */
    public function show(string $id)
    {
        $mission = Mission::with(['request', 'intervenant'])->find($id);

        if (!$mission) {
            return response()->json(['message' => 'Mission introuvable'], 404);
        }

        return response()->json($mission);
    }

    /**
     * Déclarer une étape avec preuve photo.
     * Route : POST /api/missions/{id}/steps
     */
    public function addStep(Request $httpRequest, string $id)
    {
        $mission = Mission::find($id);
        if (!$mission) {
            return response()->json(['message' => 'Mission introuvable'], 404);
        }

        // 1. Validation
        $validator = Validator::make($httpRequest->all(), [
            'libelle' => 'required|string|max:120',
            'description' => 'nullable|string',
            'preuve' => 'nullable|file|mimes:jpeg,png|max:5120', // 5MB max
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 2. Gestion de la photo (si fournie)
        $preuvePath = null;
        $preuveMime = null;
        $preuveTaille = null;

        if ($httpRequest->hasFile('preuve')) {
            $file = $httpRequest->file('preuve');
            // On stocke sur le disque privé (pas accessible en direct)
            $preuvePath = $file->store('preuves', 'local');
            $preuveMime = $file->getMimeType();
            $preuveTaille = $file->getSize();
        }

        // 3. Création de l'étape
        $step = MissionStep::create([
            'mission_id' => $mission->id,
            'libelle' => $httpRequest->libelle,
            'description' => $httpRequest->description,
            'preuve_path' => $preuvePath,
            'preuve_mime' => $preuveMime,
            'preuve_taille' => $preuveTaille,
            'created_by' => $httpRequest->user()->id,
        ]);

        return response()->json($step, 201);
    }

    /**
     * Récupérer l'historique des étapes.
     * Route : GET /api/missions/{id}/steps
     */
    public function getSteps(string $id)
    {
        $steps = MissionStep::where('mission_id', $id)->orderBy('created_at', 'asc')->get();
        return response()->json($steps);
    }
}
