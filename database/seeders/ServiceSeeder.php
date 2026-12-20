<?php

namespace Database\Seeders;

use App\Models\ServiceCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['État civil', 'file-text'],
            ['Urbanisme et foncier', 'building-2'],
            ['Marchés et commerce', 'store'],
            ['Santé', 'heart-pulse'],
            ['Éducation', 'graduation-cap'],
            ['Agriculture', 'wheat'],
        ];

        foreach ($categories as $i => [$nom, $icone]) {
            $category = ServiceCategory::updateOrCreate(
                ['slug' => Str::slug($nom)],
                [
                    'nom' => $nom,
                    'icone' => $icone,
                    'ordre' => $i + 1,
                ],
            );

            for ($num = 1; $num <= 10; $num++) {
                $titreService = "Service {$nom} #{$num}";

                $category->services()->updateOrCreate(
                    [
                        'nom' => $titreService,
                        'description' => "Description du {$titreService} : à quoi il sert et comment l’obtenir auprès de la mairie.",
                        'pieces' => [
                            'Pièce à fournir 1',
                            'Pièce à fournir 2',
                            'Pièce à fournir 3',
                        ],
                        'ordre' => $num,
                    ],
                );
            }
        }
    }
}
