<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('disputes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('payment_id')->constrained('payments')->onDelete('cascade');
            $table->foreignId('ouvert_par')->constrained('users');
            $table->text('motif');
            $table->string('statut', 20)->default('ouvert');
            $table->text('decision')->nullable();
            $table->foreignId('decide_par')->nullable()->constrained('users');
            $table->timestamp('decide_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('disputes');
    }
};
