<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('intervenants', function (Blueprint $table) {
            $table->id();
            // Lien vers le compte utilisateur (1-1)
            $table->foreignId('user_id')->unique()->constrained('users')->onDelete('cascade');
            // Type de prestation
            $table->string('type_intervenant', 30); // livreur, prestataire, gardien, artisan
            // Zone d'intervention
            $table->string('zone_geographique', 120)->nullable();
            // Moyenne des avis (recalculée par le système)
            $table->decimal('note_moyenne', 3, 2)->nullable();
            // Compteur de missions
            $table->integer('nombre_missions')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('intervenants');
    }
};
