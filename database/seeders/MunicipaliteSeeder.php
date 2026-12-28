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
            [
                'fonction' => Fonction::Maire,
                'niveau' => 1,
                'postes' => [
                    'Maire',
                ],
            ],
            [
                'fonction' => Fonction::Adjoint,
                'niveau' => 2,
                'postes' => [
                    'Premier Adjoint au Maire',
                    'Deuxième Adjoint au Maire',
                ],
            ],
            [
                'fonction' => Fonction::ChefArrondissement,
                'niveau' => 3,
                'postes' => array_fill(0, 4, "Chef d'arrondissement de Kérou"),
            ],
            [
                'fonction' => Fonction::CommissionPermanente,
                'niveau' => 4,
                'postes' => [
                    'Président de la Commission des Affaires Domaniales et Environnementales',
                    'Président de la Commission des Affaires Sociales, Culturelles et Sportives',
                    'Président de la Commission des Affaires Économiques et Financières',
                    "Président de la Commission des Coopérations, Relations Internationales et de l'Intégration",
                ],
            ],
            [
                'fonction' => Fonction::Conseiller,
                'niveau' => 5,
                'postes' => array_fill(0, 8, 'Conseiller Communal'),
            ],
        ];

        foreach ($demo as $groupe) {
            foreach ($groupe['postes'] as $index => $poste) {
                $ordre = $index + 1;

                Membre::create([
                    'nom' => 'NOM',
                    'prenom' => "Prénom {$ordre}",
                    'fonction' => $groupe['fonction'],
                    'poste' => $poste,
                    'niveau' => $groupe['niveau'],
                    'ordre' => $ordre,
                ]);
            }
        }
    }
}
