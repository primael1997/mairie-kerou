<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Actuality;
use App\Models\Document;
use App\Models\Projet;
use App\Models\ServiceCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $documents = Document::query()->latest('created_at')->take(8)->get();
        $projets = Projet::orderByDesc('id')->limit(3)->get()->map->toCard();
        $posts = Actuality::orderByDesc('id')->limit(6)->get()->map->toCard();
        $categories = ServiceCategory::orderBy('ordre')->get(['slug', 'nom', 'icone']);

        return Inertia::render('Home/Index', [
            'projets' => $projets,
            'posts' => $posts,
            'categories' => $categories,
            'documents' => $documents,
        ]);
    }
}
