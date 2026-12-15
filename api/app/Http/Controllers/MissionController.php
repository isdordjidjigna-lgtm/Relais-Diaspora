<?php

namespace App\Http\Controllers;

use App\Models\Mission;
use App\Models\MissionStep;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class MissionController extends Controller
{
    public function show(string $id)
    {
        $mission = Mission::with(['request', 'intervenant'])->find($id);
        if (! $mission) {
            return response()->json(['message' => 'Mission introuvable'], 404);
        }

        return response()->json($mission);
    }

    public function addStep(Request $httpRequest, string $id)
    {
        $mission = Mission::find($id);
        if (! $mission) {
            return response()->json(['message' => 'Mission introuvable'], 404);
        }

        $validator = Validator::make($httpRequest->all(), [
            'libelle' => 'required|string|max:120',
            'description' => 'nullable|string',
            'preuve' => 'nullable|file|mimes:jpeg,png|max:5120',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $preuvePath = null;
        $preuveMime = null;
        $preuveTaille = null;
        if ($httpRequest->hasFile('preuve')) {
            $file = $httpRequest->file('preuve');
            $preuvePath = $file->store('preuves', 'local');
            $preuveMime = $file->getMimeType();
            $preuveTaille = $file->getSize();
        }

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

    public function getSteps(string $id)
    {
        $steps = MissionStep::where('mission_id', $id)->orderBy('created_at', 'asc')->get();

        return response()->json($steps);
    }

    public function generateDeliveryCode(string $id)
    {
        $mission = Mission::find($id);
        if (! $mission) {
            return response()->json(['message' => 'Mission introuvable'], 404);
        }
        $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $mission->update([
            'code_remise_hash' => Hash::make($code),
            'code_remise_expires_at' => now()->addHours(24),
        ]);

        return response()->json(['message' => 'Code généré.', 'code' => $code]);
    }

    public function validateDeliveryCode(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), ['code' => 'required|string|size:6']);
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $mission = Mission::find($id);
        if (! $mission) {
            return response()->json(['message' => 'Mission introuvable'], 404);
        }
        if (! $mission->code_remise_hash) {
            return response()->json(['message' => 'Aucun code.'], 400);
        }
        if ($mission->code_remise_expires_at < now()) {
            return response()->json(['message' => 'Expiré.'], 400);
        }
        if ($mission->code_remise_utilise_at) {
            return response()->json(['message' => 'Déjà utilisé.'], 409);
        }
        if (! Hash::check($request->code, $mission->code_remise_hash)) {
            return response()->json(['message' => 'Code invalide.'], 422);
        }

        $mission->update(['code_remise_utilise_at' => now(), 'statut' => 'confirmee']);

        return response()->json(['message' => 'Code validé, mission confirmée !']);
    }
}
