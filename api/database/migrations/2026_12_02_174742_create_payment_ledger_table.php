<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payment_ledger', function (Blueprint $table) {
            $table->id();
            $table->foreignId('payment_id')->constrained('payments')->onDelete('cascade');
            $table->string('type_ecriture', 30); // initiation, sequestre, etc.
            $table->integer('montant');
            $table->string('sens', 10); // debit ou credit
            $table->string('reference', 120)->nullable();
            $table->jsonb('metadonnees')->nullable();
            // Pas de updated_at : c'est un journal immuable
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_ledger');
    }
};
