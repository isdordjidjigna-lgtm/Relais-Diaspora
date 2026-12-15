<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mission_steps', function (Blueprint $table) {
            $table->id();
            $table->foreignId('mission_id')->constrained('missions')->onDelete('cascade');
            $table->string('libelle', 120);
            $table->text('description')->nullable();
            // Preuve photo
            $table->string('preuve_path')->nullable();
            $table->string('preuve_mime', 80)->nullable();
            $table->integer('preuve_taille')->nullable();
            // Auteur
            $table->foreignId('created_by')->constrained('users');
            // Timestamp (immuable)
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('mission_steps');
    }
};
