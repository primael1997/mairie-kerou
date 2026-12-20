<?php

namespace Database\Seeders;

use App\Models\Partenaire;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PartenaireSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $templates = [
            'cooperation' => [
                ['Coopération Suisse au Bénin', 'Appui à l’eau potable, à la gouvernance locale et au développement territorial.'],
                ['AFD — Agence Française de Développement', 'Soutien aux infrastructures rurales, à l’agriculture et aux services publics.'],
                ['GIZ Bénin', 'Accompagnement des filières agricoles et de la transformation locale.'],
                ['Union Européenne au Bénin', 'Financement de programmes de résilience climatique et de cohésion sociale.'],
                ['Ambassade du Royaume des Pays-Bas', 'Partenariat sur la sécurité alimentaire et l’accès aux ressources.'],
            ],
            'ong' => [
                ['ONG Savane Verte', 'Reboisement, protection des berges et gestion durable des forêts à Kérou.'],
                ['WaterAid Bénin', 'Accès à l’eau potable, hygiène et assainissement dans les écoles.'],
                ['Plan International Bénin', 'Protection de l’enfance, éducation et autonomisation des jeunes.'],
                ['Care Bénin / Togo', 'Appui aux groupements féminins et microfinance rurale.'],
                ['Croix-Rouge Béninoise', 'Prévention sanitaire, secourisme et réponse aux urgences communautaires.'],
            ],
            'programme' => [
                ['FADeC — Fonds d’Appui au Développement des Communes', 'Financement des investissements communaux et équipements de proximité.'],
                ['Programme Microfinance & Entrepreneuriat', 'Soutien aux artisans, commerçants et coopératives de la commune.'],
                ['Projet Pendjari & Biodiversité', 'Gestion durable des zones agropastorales et prévention des conflits.'],
                ['Programme National d’Alimentation Scolaire', 'Cantines scolaires et amélioration du maintien des élèves.'],
                ['Initiative Jeunes & Agri-Kérou', 'Formation et installation de jeunes exploitants agricoles.'],
            ],
        ];

        $index = 1;

        foreach ($templates as $type => $items) {
            foreach ($items as [$baseName, $description]) {
                $name = "{$baseName} #{$index}";

                Partenaire::updateOrCreate(
                    ['name' => $name],
                    [
                        'logo' => "partenaires/logo-{$index}.png",
                        'content' => $description,
                        'type' => $type,
                    ],
                );

                $index++;
            }
        }
    }
}
