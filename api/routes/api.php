<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RequestController;
use App\Http\Controllers\OfferController; // <-- On importe le contrôleur des offres
use Illuminate\Support\Facades\Route;

// Routes publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Routes protégées (nécessitent un token)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Routes des demandes (CRUD complet)
    Route::apiResource('requests', RequestController::class);
    
    // Routes des offres
    // Proposer une offre sur une demande spécifique
    Route::post('/requests/{id}/offers', [OfferController::class, 'store']);
    
    // Accepter une offre spécifique
    Route::post('/offers/{id}/accept', [OfferController::class, 'accept']);
});