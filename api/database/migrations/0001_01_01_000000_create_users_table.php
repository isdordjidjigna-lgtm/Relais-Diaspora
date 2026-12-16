<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            // --- Champs par défaut de Laravel ---
            $table->id();
            $table->string('name');           // On garde 'name' car Laravel l'utilise
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();

            // --- TES CHAMPS SPÉCIFIQUES (Relais Diaspora) ---
            // Nom affiché (pseudonyme possible)
            $table->string('display_name', 80);
            
            // Téléphone (jamais exposé en API)
            $table->string('phone', 30);
            
            // Rôle : client, intervenant, responsable, administrateur
            $table->string('role', 20)->default('client');
            
            // Statut de validation (pour les intervenants)
            $table->string('statut_validation', 20)->default('en_attente');
            
            // Référence de la pièce d'identité (disque privé)
            $table->string('piece_identite_ref')->nullable();
            
            // Date de consentement RGPD (loi togolaise)
            $table->timestamp('consentement_rgpd_at')->nullable();

            // Horodatage
            $table->timestamps();
        });

        // Table des tokens de mot de passe oublié (déjà fournie par Laravel)
        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        // Table des sessions (déjà fournie par Laravel)
        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sessions');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('users');
    }
};