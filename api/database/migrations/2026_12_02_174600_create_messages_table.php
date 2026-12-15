<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('mission_id')->constrained('missions')->onDelete('cascade');
            $table->foreignId('sender_id')->constrained('users')->onDelete('cascade');
            // Texte brut (jamais exposé)
            $table->text('contenu_original');
            // Texte filtré (exposé en API)
            $table->text('contenu_filtre');
            // Alerte de détection
            $table->boolean('flagged')->default(false);
            $table->decimal('score_detection', 4, 3)->nullable();
            $table->jsonb('regles_declenchees')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
