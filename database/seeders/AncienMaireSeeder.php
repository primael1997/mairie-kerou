<?php

namespace Database\Seeders;

use App\Models\AncienMaire;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AncienMaireSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ([[2008, 2013], [2013, 2020], [2020, 2026]] as [$debut, $fin]) {
            AncienMaire::create([
                'nom' => 'NOM',
                'prenom' => 'Prénom',
                'mandat_debut' => $debut,
                'mandat_fin' => $fin,
            ]);
        }
    }
}
