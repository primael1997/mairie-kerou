<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Partenaire;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KerouController extends Controller
{
    public function presentation()
    {
        return Inertia::render('Kerou/Presentation');
    }

    public function projets()
    {
        return Inertia::render('Kerou/Projets');
    }

    public function produitTerroir()
    {
        return Inertia::render('Kerou/ProduitTerroir');
    }

    public function partenaires()
    {
        return Inertia::render('Kerou/Partenaires',[
            'partenaires' => Partenaire::orderByDesc('id')
                ->get()
                ->map(fn (Partenaire $p) => $p->toCard()),
        ]);
    }
}
