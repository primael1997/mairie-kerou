<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Actuality;
use App\Models\CategoryDocument;
use App\Models\Document;
use App\Models\Projet;
use App\Models\ServiceCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $documents = Document::with('categoryDocument')
            ->latest()
            ->take(8)
            ->get()
            ->map(fn ($document) => [
                'id' => $document->id,
                'title' => $document->title,
                'description' => $document->description,
                'url' => Storage::url($document->path),
                'published_at' => $document->created_at?->toDateString(),
                'date_cloture' => $document->date_cloture?->toDateString(),
                'status' => $document->date_cloture && $document->date_cloture->isPast()
                    ? 'termine'
                    : 'en_cours',
                'category' => $document->categoryDocument ? [
                    'id' => $document->categoryDocument->id,
                    'name' => $document->categoryDocument->name,
                    'slug' => $document->categoryDocument->slug,
                ] : null,
            ]);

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
