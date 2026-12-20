<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Projet;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjetController extends Controller
{
    private const PER_PAGE = 10;

    public function index(): Response
    {
        return Inertia::render('Kerou/Projets/Index', [
            'projets' => Projet::orderByDesc('id')
                ->paginate(self::PER_PAGE)
                ->withQueryString()
                ->through(fn (Projet $p) => $p->toCard()),
        ]);
    }

    public function show(Projet $projet): Response
    {
        return Inertia::render('Kerou/Projets/Show', [
            'projet' => $projet->toDetail(),
        ]);
    }
}
