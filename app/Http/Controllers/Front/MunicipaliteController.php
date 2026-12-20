<?php

namespace App\Http\Controllers\Front;

use App\Enums\Fonction;
use App\Http\Controllers\Controller;
use App\Models\Membre;
use App\Models\Organe;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MunicipaliteController extends Controller
{
    public function __invoke(): Response
    {
        $membres = Membre::orderBy('niveau')->orderBy('ordre')->orderBy('nom')->get();

        // Onglets issus de la table Organe : tous les membres dont le niveau <= niveau_max
        $parOrgane = Organe::orderBy('ordre')->get()->map(fn (Organe $o) => [
            'id' => $o->slug,
            'label' => $o->nom,
            'members' => $membres->where('niveau', '<=', $o->niveau_max)->map->toCard()->values(),
        ]);

        // Onglets issus de la fonction
        $parFonction = collect([
            Fonction::ChefArrondissement->value => 'Chef Arrondissement',
            Fonction::Conseiller->value => 'Conseillers',
        ])->map(fn (string $label, string $fonction) => [
            'id' => $fonction,
            'label' => $label,
            'members' => $membres->where('fonction', Fonction::from($fonction))->map->toCard()->values(),
        ])->values();

        return Inertia::render('Mairie/Municipalites', [
            'tabs' => $parOrgane->concat($parFonction)->values(),
        ]);
    }

}
