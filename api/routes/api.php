<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RequestController;
use App\Http\Controllers\OfferController;
use App\Http\Controllers\MissionController;
use App\Http\Controllers\MessageController; // <-- L'IMPORT MANQUANT
use Illuminate\Support\Facades\Route;

// Routes publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Routes protégées (nécessitent un token)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Routes des demandes
    Route::apiResource('requests', RequestController::class);

    // Routes des offres
    Route::post('/requests/{id}/offers', [OfferController::class, 'store']);
    Route::post('/offers/{id}/accept', [OfferController::class, 'accept']);

    // Routes des missions
    Route::get('/missions/{id}', [MissionController::class, 'show']);
    Route::post('/missions/{id}/steps', [MissionController::class, 'addStep']);
    Route::get('/missions/{id}/steps', [MissionController::class, 'getSteps']);

    // Routes du chat
    Route::get('/missions/{id}/messages', [MessageController::class, 'index']);
    Route::post('/missions/{id}/messages', [MessageController::class, 'store']);
});
