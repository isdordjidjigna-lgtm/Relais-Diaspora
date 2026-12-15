<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    /**
     * Inscription d'un nouvel utilisateur.
     * Route : POST /api/v1/auth/register
     */
    public function register(Request $request)
    {
        // 1. Validation des données entrantes
        $validator = Validator::make($request->all(), [
            'display_name' => 'required|string|max:80',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'required|string|max:30',
            'password' => 'required|string|min:8',
            'role' => 'required|string|in:client,intervenant',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 2. Création de l'utilisateur
        $user = User::create([
            'display_name' => $request->display_name,
            'name' => $request->display_name, // On duplique pour la compatibilité Laravel
            'email' => $request->email,
            'phone' => $request->phone,
            'password' => Hash::make($request->password), // On hash le mot de passe
            'role' => $request->role,
            // Si c'est un intervenant, il doit être validé par un responsable
            'statut_validation' => $request->role === 'intervenant' ? 'en_attente' : 'valide',
        ]);

        // 3. Réponse (on renvoie un token pour connecter l'utilisateur directement)
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Inscription réussie',
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    /**
     * Connexion d'un utilisateur existant.
     * Route : POST /api/v1/auth/login
     */
    public function login(Request $request)
    {
        // 1. Validation
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 2. Recherche de l'utilisateur
        $user = User::where('email', $request->email)->first();

        // 3. Vérification du mot de passe
        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Identifiants invalides',
            ], 401);
        }

        // 4. Génération du token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'user' => $user,
            'token' => $token,
        ], 200);
    }

    /**
     * Récupérer le profil de l'utilisateur connecté.
     * Route : GET /api/v1/me (protégée par token)
     */
    public function me(Request $request)
    {
        // On renvoie l'utilisateur, mais ses champs sensibles sont masqués
        // grâce à la propriété $hidden du modèle User
        return response()->json($request->user());
    }

    /**
     * Déconnexion (supprime le token actuel).
     * Route : POST /api/v1/auth/logout (protégée)
     */
    public function logout(Request $request)
    {
        // Supprime le token utilisé pour cette requête
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Déconnexion réussie']);
    }
}
