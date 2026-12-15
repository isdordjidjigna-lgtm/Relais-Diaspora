<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('missions', function (Blueprint $table) {
            $table->id();
            // Une mission est liée à une demande unique
            $table->foreignId('request_id')->unique()->constrained('requests')->onDelete('cascade');
            // Une mission est liée à une offre acceptée unique
            $table->foreignId('offer_id')->unique()->constrained('offers')->onDelete('cascade');
            // Dénormalisation pour les requêtes rapides
            $table->foreignId('client_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('intervenant_id')->constrained('intervenants')->onDelete('cascade');
            // Statut opérationnel
            $table->string('statut', 30);
            // Code de remise (hashé)
            $table->string('code_remise_hash')->nullable();
            $table->timestamp('code_remise_expires_at')->nullable();
            $table->timestamp('code_remise_utilise_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('missions');
    }
};
