<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('offers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained('requests')->onDelete('cascade');
            $table->foreignId('intervenant_id')->constrained('intervenants')->onDelete('cascade');
            // Prix en FCFA (entier)
            $table->integer('prix');
            // Délai proposé
            $table->timestamp('delai');
            // Statut de l'offre
            $table->string('statut', 20)->default('proposee');
            // Message optionnel (analysé par le détecteur)
            $table->text('message')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('offers');
    }
};
