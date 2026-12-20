<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Actuality;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ActualityController extends Controller
{
    private const PER_PAGE = 9;

    public function index(): Response
    {
        return Inertia::render('Publications/Actualites/Index', [
            'actualites' => Actuality::orderByDesc('id')
                ->paginate(self::PER_PAGE)
                ->withQueryString()
                ->through(fn (Actuality $p) => $p->toCard()),
        ]);
    }

    public function show(Actuality $actuality): Response
    {
        $actualite = $actuality->toCard();

        $similaires = Actuality::query()
            ->with('category') 
            ->where('actuality_category_id', $actuality['actuality_category_id'])
            ->whereKeyNot($actuality['id'])
            ->orderByDesc('date')
            ->latest('id')
            ->take(6)
            ->get();

        return Inertia::render('Publications/Actualites/Show', [
            'actualite' => $actualite,
            'similaires' => $similaires,
        ]);
    }
}
