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
        Schema::create('projets', function (Blueprint $table) {
            $table->id();
            $table->string('titre')->nullable();
            $table->string('secteur')->nullable();
            $table->string('maitre_ouvrage')->nullable();
            $table->string('prestataire')->nullable();
            $table->string('partenaire')->nullable();
            $table->string('arrondissement')->nullable();
            $table->unsignedBigInteger('budget')->nullable();
            $table->string('duree')->nullable();
            $table->date('annee_debut')->nullable();
            $table->date('annee_fin')->nullable();
            $table->text('description')->nullable();
            $table->string('statut')->nullable()->index();
            $table->string('photo')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projets');
    }
};
