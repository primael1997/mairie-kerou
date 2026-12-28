<?php

namespace Database\Seeders;

use App\Models\Maire;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MotDuMaireSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $content = "Chères concitoyennes, chers concitoyens, <br>
            C’est avec une grande joie que je vous souhaite la bienvenue sur le site web
            officiel de la Mairie de Kérou. Ce portail numérique marque une étape importante
            dans notre volonté de rapprocher l’administration municipale de ses administrés,
            en favorisant la transparence, la participation citoyenne et l’accès à
            l’information.<br>
            À travers cet outil moderne, vous pourrez suivre nos projets, nos actions de
            développement et découvrir les richesses culturelles, économiques et sociales
            de notre commune. La Mairie de Kérou s’inscrit ainsi dans la dynamique nationale
            de transformation numérique impulsée par le Gouvernement du Bénin.<br>
            J’invite chaque citoyen, chaque partenaire et chaque ami de Kérou à s’approprier
            cet outil, à nous faire part de ses suggestions et à contribuer activement à la
            construction d’une commune forte, moderne et prospère.<br>
            Ensemble, faisons de Kérou un modèle de développement participatif et
            durable.<br>
            Avec toute ma considération,";

        Maire::updateOrCreate(
            ['id' => 1],
            [
                'nom' => 'WARI BRISSO',
                'prenom' => 'Pierre',
                'photo' => '/front/images/maire.webp',
                'message' => $content,
                'phone' => '+229 00 00 00 00',
                'email' => 'maire@exemple.bj',
            ],
        );
    }
}
