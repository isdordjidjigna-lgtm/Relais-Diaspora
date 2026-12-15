<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('mission_id')->unique()->constrained('missions')->onDelete('cascade');
            $table->integer('montant'); // FCFA
            $table->string('devise', 3)->default('XOF');
            $table->string('statut', 30);
            $table->string('idempotency_key', 64)->unique();
            $table->string('psp_ref', 120)->nullable();
            $table->string('psp_statut', 30)->nullable();
            $table->timestamp('confirme_client_at')->nullable();
            $table->timestamp('confirme_intervenant_at')->nullable();
            $table->timestamp('cloture_at')->nullable();
            $table->timestamp('litige_ouvert_at')->nullable();
            $table->text('litige_motif')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
