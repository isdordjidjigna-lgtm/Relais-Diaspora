<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('detection_alerts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('mission_id')->nullable()->constrained('missions');
            $table->foreignId('message_id')->nullable()->constrained('messages');
            $table->string('type', 30); // contact_tente, contournement, etc.
            $table->string('gravite', 20);
            $table->string('statut', 20)->default('ouverte');
            $table->foreignId('traitee_par')->nullable()->constrained('users');
            $table->timestamp('traitee_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('detection_alerts');
    }
};
