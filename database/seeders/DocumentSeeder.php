<?php

namespace Database\Seeders;

use App\Models\CategoryDocument;
use App\Models\Document;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class DocumentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            'planification' => [
                'label' => 'Planification',
                'documents' => [
                    [
                        'Plan de Développement Communal (PDC) 2026–2030',
                        'Document stratégique définissant les priorités de développement de la commune de Kérou sur cinq ans.',
                        'documents/planification/pdc-kerou-2026-2030.pdf',
                        null,
                    ],
                    [
                        'Budget primitif exercice 2026 — Commune de Kérou',
                        'Prévisions des recettes et dépenses communales adoptées pour l’année budgétaire 2026.',
                        'documents/planification/budget-primitif-2026.pdf',
                        null,
                    ],
                    [
                        'Plan Annuel d’Investissement (PAI) 2026',
                        'Liste des projets d’infrastructures et équipements programmés dans les quatre arrondissements.',
                        'documents/planification/pai-2026.pdf',
                        null,
                    ],
                    [
                        'Rapport d’exécution budgétaire du 1er semestre 2026',
                        'Bilan intermédiaire de la mobilisation des ressources et de l’exécution des dépenses.',
                        'documents/planification/rapport-s1-2026.pdf',
                        null,
                    ],
                ],
            ],
            'communique' => [
                'label' => 'Communiqué',
                'documents' => [
                    [
                        'Communiqué relatif à la session ordinaire du conseil communal',
                        'Calendrier, lieu et ordre du jour de la prochaine session ordinaire du conseil communal.',
                        'documents/communique/session-conseil-2026.pdf',
                        null,
                    ],
                    [
                        'Note d’information sur l’état civil et les actes de naissance',
                        'Modalités pratiques et pièces à fournir pour l’établissement des actes d’état civil.',
                        'documents/communique/etat-civil-info.pdf',
                        null,
                    ],
                    [
                        'Communiqué de sensibilisation : salubrité des marchés',
                        'Rappel des règles d’hygiène et des jours de nettoyage collectif sur les marchés locaux.',
                        'documents/communique/salubrite-marches.pdf',
                        null,
                    ],
                ],
            ],
            'emploi' => [
                'label' => 'Emploi',
                'documents' => [
                    [
                        'Avis de recrutement — Technicien en génie civil (H/F)',
                        'Poste contractuel pour le suivi technique des chantiers communaux et des ouvrages publics.',
                        'documents/emploi/recrutement-genie-civil.pdf',
                        '2027-01-31',
                    ],
                    [
                        'Appel à candidatures — Chargé de suivi-évaluation des projets',
                        'Appui à la collecte d’indicateurs, au reporting et au suivi des programmes de développement.',
                        'documents/emploi/recrutement-suivi-eval.pdf',
                        '2027-02-15',
                    ],
                    [
                        'Avis de stage professionnel — Service administratif',
                        'Stage de six mois destiné aux jeunes diplômés en administration publique ou secrétariat.',
                        'documents/emploi/stage-administratif.pdf',
                        '2027-01-20',
                    ],
                ],
            ],
            'marche' => [
                'label' => 'Marché',
                'documents' => [
                    [
                        'Avis d’appel d’offres — Réhabilitation de forages à Firou',
                        'Travaux de remise en état et d’équipement de forages équipés de pompes à motricité humaine.',
                        'documents/marche/aao-forages-firou.pdf',
                        '2027-02-10',
                    ],
                    [
                        'Dossier de consultation — Fourniture de mobiliers scolaires',
                        'Acquisition et livraison de tables-bancs et bureaux pour les écoles primaires publiques.',
                        'documents/marche/dao-mobiliers-scolaires.pdf',
                        '2027-01-28',
                    ],
                    [
                        'Appel à manifestation d’intérêt — Audit comptable communal',
                        'Sélection d’un cabinet pour la réalisation de l’audit financier et comptable de la mairie.',
                        'documents/marche/ami-audit-comptable.pdf',
                        '2027-02-25',
                    ],
                    [
                        'Avis d’attribution provisoire — Travaux de voirie à Kérou-Centre',
                        'Publication du résultat provisoire de la procédure de passation des travaux de voirie.',
                        'documents/marche/attribution-voirie-kerou.pdf',
                        null,
                    ],
                ],
            ],
        ];

        foreach ($categories as $slug => $config) {
            $category = CategoryDocument::updateOrCreate(
                ['slug' => $slug],
                ['name' => $config['label']],
            );

            foreach ($config['documents'] as [$titre, $description, $path, $dateCloture]) {
                Document::updateOrCreate(
                    ['path' => $path],
                    [
                        'titre' => $titre,
                        'description' => $description,
                        'date_cloture' => $dateCloture ? Carbon::parse($dateCloture)->toDateString() : null,
                        'category_document_id' => $category->id,
                        'category' => $category->name,
                    ],
                );
            }
        }
    }

}
