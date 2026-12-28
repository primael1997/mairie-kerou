<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\CategoryDocument;
use App\Models\Document;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    private const PER_PAGE = 10;

    public function index(string $category): Response
    {
        $cat = CategoryDocument::where('slug', $category)
            ->firstOrFail();

        return Inertia::render('Publications/Document/Index', [
            'category' => [
                'id' => $cat->id,
                'name' => $cat->name,
                'slug' => $cat->slug,
                'path' => url()->current(),
                'parent' => [
                    'label' => 'Publications',
                    // 'href' => route('publications.index'),
                ],
                'eyebrow' => 'Documents officiels',
                'title' => $cat->name,
                'subtitle' => 'Retrouvez les documents officiels de la commune.',
            ],

            'documents' => Document::with('categoryDocument')
                ->where('category_document_id', $cat->id)
                ->orderByDesc('created_at')
                ->orderByDesc('id')
                ->paginate(self::PER_PAGE)
                ->withQueryString()
                ->through(fn(Document $d) => [
                    'id' => $d->id,
                    'title' => $d->title,
                    'description' => $d->description,
                    'url' => Storage::url($d->path),
                    'published_at' => $d->created_at?->toDateString(),
                    'date_cloture' => $d->date_cloture?->toDateString(),
                    'status' => $d->date_cloture && $d->date_cloture->isPast()
                        ? 'termine'
                        : 'en_cours',
                    'category' => [
                        'id' => $d->categoryDocument->id,
                        'name' => $d->categoryDocument->name,
                        'slug' => $d->categoryDocument->slug,
                    ],
                ]),
        ]);
    }
}
