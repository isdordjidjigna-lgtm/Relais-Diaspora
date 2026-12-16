<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RequestController;
use App\Http\Controllers\OfferController;
use App\Http\Controllers\MissionController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\PaymentController;
use Illuminate\Support\Facades\Route;

// Routes publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Route webhook du PSP (publique, protégée par signature HMAC)
Route::post('/webhooks/psp', [PaymentController::class, 'webhook']);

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

    // Routes de paiement
    Route::post('/payments', [PaymentController::class, 'store']);
    Route::post('/payments/{id}/confirm', [PaymentController::class, 'confirmClient']);

    // Routes pour le code de remise
    Route::post('/missions/{id}/delivery-code', [MissionController::class, 'generateDeliveryCode']);
    Route::post('/missions/{id}/validate-code', [MissionController::class, 'validateDeliveryCode']);
});
