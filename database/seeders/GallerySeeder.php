<?php

namespace Database\Seeders;

use App\Models\Gallery;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class GallerySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $galleries = [
            [
                'title' => 'Visite de terrain dans les arrondissements de Kérou',
                'date' => '2026-11-18',
                'topics' => ['Visite Terrain', 'Kerou Centre', 'Firou', 'Kaobagou'],
            ],
            [
                'title' => 'Inauguration du magasin agricole de Brignamaro',
                'date' => '2026-10-04',
                'topics' => ['Brignamaro', 'Stockage', 'Coopératives'],
            ],
            [
                'title' => 'Campagne de reboisement sur les berges du Mékrou',
                'date' => '2026-08-22',
                'topics' => ['Reboisement', 'Mekrou', 'Pépinière', 'Environnement'],
            ],
            [
                'title' => 'Distribution de kits scolaires aux élèves de la commune',
                'date' => '2026-09-29',
                'topics' => ['Education', 'Kits Scolaires', 'EPP Kerou'],
            ],
            [
                'title' => 'Journée de salubrité au marché central de Kérou',
                'date' => '2026-07-11',
                'topics' => ['Salubrité', 'Marché Central', 'Citoyens'],
            ],
            [
                'title' => 'Atelier avec les groupements féminins du karité',
                'date' => '2026-05-16',
                'topics' => ['Karité', 'Femmes Rurales', 'Transformation'],
            ],
        ];

        foreach ($galleries as $galleryIndex => $item) {
            $images = [];

            foreach ($item['topics'] as $photoIndex => $label) {
                $encodedLabel = urlencode($label);
                $bg = $photoIndex % 2 === 0 ? '143d2b' : 'c27d2c';
                $fg = 'f7f4ed';

                $images[] = "https://dummyimage.com/1280x720/{$bg}/{$fg}.jpg&text={$encodedLabel}";
            }

            Gallery::updateOrCreate(
                ['title' => $item['title']],
                [
                    'images' => $images,
                    'date' => Carbon::parse($item['date'])->toDateString(),
                ],
            );
        }
    }
}
