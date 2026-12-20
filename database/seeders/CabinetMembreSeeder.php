<?php

namespace Database\Seeders;

use App\Models\CabinetMaire;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CabinetMembreSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $membres = [
            [
                'nom' => 'OROU GUERE',
                'prenom' => 'Adam',
                'fonction' => 'ccab',
                'photo' => '/front/images/produits/coton.jpeg',
                'ordre' => 1
            ],
            [
                'nom' => 'AROUNA',
                'prenom' => 'Abdoulaye',
                'fonction' => 'cm',
                'photo' => '/front/images/produits/karite.jpeg',
                'ordre' => 2
            ],
            [
                'nom' => 'BELCO',
                'prenom' => 'Guida',
                'fonction' => 'ccom',
                'photo' => '/front/images/produits/nere.jpeg',
                'ordre' => 3
            ],

        ];

        foreach ($membres as $membre) {
            CabinetMaire::updateOrCreate(
                ['nom' => $membre['nom']],
                $membre,
            );
        }
    }
}
