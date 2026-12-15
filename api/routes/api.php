<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\MissionController;
use App\Http\Controllers\OfferController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\RequestController;
use Illuminate\Support\Facades\Route;

// Routes publiques (sans token)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Alias pour le front (si le front utilise /auth/...)
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Route webhook du PSP
Route::post('/webhooks/psp', [PaymentController::class, 'webhook']);

// Routes protégées (nécessitent un token)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Demandes
    Route::apiResource('requests', RequestController::class);

    // Offres
    Route::post('/requests/{id}/offers', [OfferController::class, 'store']);
    Route::post('/offers/{id}/accept', [OfferController::class, 'accept']);

    // Missions
    Route::get('/missions/{id}', [MissionController::class, 'show']);
    Route::post('/missions/{id}/steps', [MissionController::class, 'addStep']);
    Route::get('/missions/{id}/steps', [MissionController::class, 'getSteps']);

    // Chat
    Route::get('/missions/{id}/messages', [MessageController::class, 'index']);
    Route::post('/missions/{id}/messages', [MessageController::class, 'store']);

    // Paiement
    Route::post('/payments', [PaymentController::class, 'store']);
    Route::post('/payments/{id}/confirm', [PaymentController::class, 'confirmClient']);

    // Code de remise
    Route::post('/missions/{id}/delivery-code', [MissionController::class, 'generateDeliveryCode']);
    Route::post('/missions/{id}/validate-code', [MissionController::class, 'validateDeliveryCode']);
});
