<?php

namespace App\Enums;

enum DocumentCategory: string
{
    case Communique = 'communique';
    case Planification = 'planification';
    case Emploi = 'emploi';
    case Marche = 'marche';

    /** Textes et liens de la page de la catégorie. */
    public function meta(): array
    {
        return match ($this) {
            self::Planification => [
                'label' => 'Planification',
                'path' => '/publications/documents',
                'parent' => ['label' => 'Publications', 'href' => '/publications/actualites'],
                'eyebrow' => 'Documents officiels',
                'title' => 'Documents de planification',
                'subtitle' => 'Les documents qui orientent le développement de la commune.',
            ],
            self::Communique => [
                'label' => 'Communiqué',
                'path' => '/publications/communiques',
                'parent' => ['label' => 'Publications', 'href' => '/publications/actualites'],
                'eyebrow' => 'Informations officielles',
                'title' => 'Communiqués',
                'subtitle' => 'Les communiqués et avis de la mairie à la population.',
            ],
            self::Emploi => [
                'label' => "Offre d'emploi",
                'path' => '/opportunites/offres-emploi',
                'parent' => ['label' => 'Opportunités', 'href' => '/opportunites/offres-emploi'],
                'eyebrow' => 'Rejoignez-nous',
                'title' => "Offres d'emploi",
                'subtitle' => 'Les recrutements ouverts à la mairie.',
            ],
            self::Marche => [
                'label' => 'Marché public',
                'path' => '/opportunites/marches-publics',
                'parent' => ['label' => 'Opportunités', 'href' => '/opportunites/offres-emploi'],
                'eyebrow' => 'Commande publique',
                'title' => 'Marchés publics',
                'subtitle' => "Les appels d'offres et avis de marchés de la commune.",
            ],
        };
    }
}
