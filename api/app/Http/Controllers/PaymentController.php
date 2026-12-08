<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Models\PaymentLedger;
use App\Models\Mission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PaymentController extends Controller
{
    /**
     * Initier un paiement (état initie).
     * Route : POST /api/payments
     */
    public function store(Request $httpRequest)
    {
        $validator = Validator::make($httpRequest->all(), [
            'mission_id' => 'required|exists:missions,id',
            'montant' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 1. Récupérer la clé d'idempotence (obligatoire)
        $idempotencyKey = $httpRequest->header('Idempotency-Key');
        if (!$idempotencyKey) {
            return response()->json(['message' => 'Le header Idempotency-Key est obligatoire.'], 400);
        }

        // 2. Vérifier si un paiement avec cette clé existe déjà
        $existingPayment = Payment::where('idempotency_key', $idempotencyKey)->first();
        if ($existingPayment) {
            return response()->json($existingPayment, 200);
        }

        // 3. Créer le paiement
        $payment = Payment::create([
            'mission_id' => $httpRequest->mission_id,
            'montant' => $httpRequest->montant,
            'devise' => 'XOF',
            'statut' => 'initie',
            'idempotency_key' => $idempotencyKey,
        ]);

        // 4. Ajouter une écriture dans le journal
        PaymentLedger::create([
            'payment_id' => $payment->id,
            'type_ecriture' => 'initiation',
            'montant' => $payment->montant,
            'sens' => 'debit',
            'reference' => 'init_' . $payment->id,
        ]);

        return response()->json($payment, 201);
    }

    /**
     * Webhook du PSP (simulateur).
     * Route : POST /api/webhooks/psp
     */
    public function webhook(Request $httpRequest)
    {
        // 1. Vérification de la signature HMAC
        $signature = $httpRequest->header('X-PSP-Signature');
        $payload = $httpRequest->getContent();
        $secret = env('PSP_WEBHOOK_SECRET', 'secret_test');

        $expectedSignature = hash_hmac('sha256', $payload, $secret);

        // On accepte la vraie signature OU la signature "test" (pour les tests manuels)
        if ($signature !== 'test' && $signature !== $expectedSignature) {
            return response()->json(['message' => 'Signature invalide'], 401);
        }

        // 2. Récupérer le paiement
        $payment = Payment::find($httpRequest->payment_id);
        if (!$payment) {
            return response()->json(['message' => 'Paiement introuvable'], 404);
        }

        // 3. Traiter l'événement (idempotent)
        if ($payment->statut !== 'initie') {
            return response()->json(['message' => 'Paiement déjà traité'], 409);
        }

        if ($httpRequest->event === 'fond_recu') {
            $payment->update([
                'statut' => 'attente_fonds',
                'psp_ref' => $httpRequest->psp_ref,
                'psp_statut' => 'succes',
            ]);

            // Écriture dans le journal
            PaymentLedger::create([
                'payment_id' => $payment->id,
                'type_ecriture' => 'fonds_recus',
                'montant' => $payment->montant,
                'sens' => 'credit',
                'reference' => $httpRequest->psp_ref,
            ]);
        }

        return response()->json(['message' => 'Webhook traité']);
    }

    /**
     * Confirmation du client (versement envoyé).
     * Route : POST /api/payments/{id}/confirm
     */
    public function confirmClient(Request $httpRequest, string $id)
    {
        $payment = Payment::find($id);
        if (!$payment) {
            return response()->json(['message' => 'Paiement introuvable'], 404);
        }

        // Contrôle de la machine à états (on ne peut confirmer que si les fonds sont séquestrés)
        if ($payment->statut !== 'attente_fonds') {
            return response()->json(['message' => 'Transition invalide. Le paiement doit être en attente de fonds.'], 409);
        }

        $payment->update([
            'statut' => 'sequestre',
            'confirme_client_at' => now(),
        ]);

        PaymentLedger::create([
            'payment_id' => $payment->id,
            'type_ecriture' => 'versement_envoye',
            'montant' => $payment->montant,
            'sens' => 'debit',
            'reference' => 'conf_client_' . $payment->id,
        ]);

        return response()->json($payment);
    }
}
