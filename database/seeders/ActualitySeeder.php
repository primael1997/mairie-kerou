<?php

namespace Database\Seeders;

use App\Models\Actuality;
use App\Models\ActualityCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Support\Str;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class ActualitySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            'Agriculture' => [
                'Lancement de la campagne agricole 2026 dans les 4 arrondissements de Kérou',
                'Distribution de semences améliorées de maïs et de soja aux coopératives locales',
                'Formation des producteurs de Firou aux techniques d’agriculture durable',
                'Inauguration du nouveau magasin de stockage de 500 tonnes à Brignamaro',
                'Appui aux groupements féminins pour la transformation du karité et du néré',
                'Renforcement des couloirs de vaccination et abreuvoirs pastoraux à Kaobagou',
                'Sensibilisation sur la gestion intégrée de la fertilité des sols',
                'Bilan positif de la récolte de coton et des cultures vivrières de la saison',
                'Atelier communal sur l’adaptation de l’agriculture aux changements climatiques',
                'Facilitation de l’accès au microcrédit agricole pour les jeunes exploitants',
            ],
            'Santé' => [
                'Campagne gratuite de vaccination infantile dans l’arrondissement de Firou',
                'Dotation en matériel médical neuf pour la maternité du centre de santé de Kérou',
                'Journée de sensibilisation sur la prévention du paludisme avant la saison des pluies',
                'Réhabilitation de la pharmacie communautaire de Brignamaro',
                'Formation des relais communautaires sur la nutrition maternelle et infantile',
                'Installation de kits solaires pour sécuriser la chaîne du froid à Kaobagou',
                'Opération de don de sang organisée à la mairie de Kérou',
                'Campagne de dépistage gratuit de l’hypertension artérielle et du diabète',
                'Sensibilisation sur l’hygiène de l’eau et l’assainissement dans les ménages',
                'Visite de suivi de la zone sanitaire dans les postes de santé ruraux',
            ],
            'Éducation' => [
                'Rentrée scolaire 2026 : distribution de kits scolaires aux élèves méritants',
                'Inauguration d’un module de 3 salles de classe équipées à Kérou-Centre',
                'Extension du programme des cantines scolaires dans les écoles primaires rurales',
                'Formation pédagogique continue pour les enseignants des EPP de la commune',
                'Lancement des travaux de la future bibliothèque et espace numérique communal',
                'Remise de prix d’excellence aux meilleurs élèves du CEP et du BEPC',
                'Sensibilisation des parents sur la scolarisation et le maintien des filles à l’école',
                'Réalisation de forages et latrines séparées à l’EPP de Firou',
                'Dotation en tables-bancs pour améliorer les conditions d’apprentissage à Brignamaro',
                'Journée portes ouvertes sur l’orientation scolaire et la formation professionnelle',
            ],
            'Environnement' => [
                'Grande opération de reboisement : 5 000 plants mis en terre à Kérou',
                'Protection des berges du Mékrou contre l’érosion et le défrichement',
                'Sensibilisation des riverains sur la lutte contre les feux de brousse tardifs',
                'Journée communale de salubrité et d’assainissement du marché central',
                'Promotion des foyers améliorés pour réduire la coupe du bois de chauffe',
                'Installation de 60 lampadaires solaires dans les quartiers et axes principaux',
                'Atelier sur la gestion durable des déchets plastiques en milieu rural',
                'Préservation de la biodiversité et dialogue agropastoral près de la zone tampon',
                'Création de pépinières communautaires de karité et de néré à Kaobagou',
                'Campagne d’information sur la réglementation forestière et la protection des sols',
            ],
        ];

        $dateBase = Carbon::create(2026, 12, 18);
        $compteur = 0;

        foreach ($data as $categoryName => $titles) {
            $category = ActualityCategory::updateOrCreate(
                ['slug' => Str::slug($categoryName)],
                ['name' => $categoryName],
            );

            foreach ($titles as $index => $title) {
                $slug = Str::slug($title);
                $num = $index + 1;

                Actuality::updateOrCreate(
                    ['slug' => $slug],
                    [
                        'title' => $title,
                        'content' => "Dans le cadre de son programme de développement local, la commune de Kérou poursuit ses actions dans le secteur {$categoryName}.\n\nCette initiative (« {$title} ») mobilise les services techniques de la mairie, les responsables locaux et les partenaires techniques et financiers afin d’apporter un impact concret et durable aux populations des arrondissements de Kérou-Centre, Firou, Brignamaro et Kaobagou.",
                        'date' => $dateBase->copy()->subDays($compteur * 4)->toDateString(),
                        'photo' => "actualities/{$category->slug}-{$num}.jpg",
                        'actuality_category_id' => $category->id,
                    ],
                );

                $compteur++;
            }
        }
    }
}
