<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\AncienMaire;
use App\Models\CabinetMaire;
use App\Models\Maire;
use App\Models\Membre;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MairieController extends Controller
{
    public function maire()
    {
        $membres = CabinetMaire::orderBy('ordre','asc')->get();
        $maire = Maire::first();

        return Inertia::render('Mairie/MotDuMaire',[
            'members' => $membres,
            'maire' => $maire,
        ]);
    }

    public function municipalites()
    {
        return Inertia::render('Mairie/Municipalites');
    }

    public function secretariatExecutif()
    {
        return Inertia::render('Mairie/SecretariatExecutif');
    }

    public function organigramme()
    {
        return Inertia::render('Mairie/Organigramme');
    }

    public function ancienMaire()
    {
        return Inertia::render('Mairie/AncienMaire', [
            // Le plus récent en premier
            'maires' => AncienMaire::orderByDesc('mandat_debut')->get()->map->toCard()->values(),
        ]);
    }

}
