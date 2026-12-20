<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->string('numero_suivi')->unique();
            $table->unsignedSmallInteger('annee');
            $table->unsignedInteger('sequence');
            $table->string('type')->index();                 // contact, suggestion, plainte
            $table->string('statut')->default('nouveau')->index();
            $table->string('nom');
            $table->string('email');
            $table->string('telephone')->nullable();
            $table->string('arrondissement')->nullable();
            $table->string('objet');
            $table->text('message');
            $table->string('piece_jointe')->nullable();
            $table->timestamps();

            $table->unique(['annee', 'sequence']);
            $table->index(['numero_suivi', 'email']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
