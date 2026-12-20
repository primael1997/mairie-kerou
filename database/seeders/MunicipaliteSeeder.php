<?php

namespace Database\Seeders;

use App\Enums\Fonction;
use App\Models\Membre;
use App\Models\Organe;
use Illuminate\Database\Seeder;

class MunicipaliteSeeder extends Seeder
{
    public function run(): void
    {
        Organe::upsert([
            ['nom' => 'Conseil Communal', 'slug' => 'conseil-communal', 'niveau_max' => 4, 'ordre' => 1],
            ['nom' => 'Conseil de Supervision', 'slug' => 'conseil-supervision', 'niveau_max' => 3, 'ordre' => 2],
        ], ['slug'], ['nom', 'niveau_max', 'ordre']);

        // Membres fictifs pour tester la mise en page : à remplacer par les vrais élus
        $demo = [
            [Fonction::Maire, 1, 1],
            [Fonction::Adjoint, 2, 2],
            [Fonction::CommissionPermanente, 3, 4],
            [Fonction::ChefArrondissement, 4, 4],
            [Fonction::Conseiller, 4, 8],
        ];

        foreach ($demo as [$fonction, $niveau, $count]) {
            for ($i = 1; $i <= $count; $i++) {
                Membre::create([
                    'nom' => 'NOM',
                    'prenom' => "Prénom {$i}",
                    'fonction' => $fonction,
                    'niveau' => $niveau,
                    'ordre' => $i,
                ]);
            }
        }
    }
}
