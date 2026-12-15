<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('requests', function (Blueprint $table) {
            $table->id();
            // Auteur de la demande (le client)
            $table->foreignId('client_id')->constrained('users')->onDelete('cascade');
            // Type de demande (course, service, maison, construction)
            $table->string('type', 20);
            // Statut (publiee, attribuee, en_cours, etc.)
            $table->string('statut', 30)->default('publiee');
            // Titre et description
            $table->string('titre', 150);
            $table->text('description');
            // Les champs spécifiques au type (JSONB pour flexibilité)
            $table->jsonb('payload');
            // Masquage de l'adresse (pour les maisons vides)
            $table->boolean('adresse_masquee')->default(false);
            // Date d'attribution
            $table->timestamp('attribuee_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('requests');
    }
};
