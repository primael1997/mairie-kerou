<?php

namespace App\Http\Controllers\Front;

use App\Enums\DocumentCategory;
use App\Http\Controllers\Controller;
use App\Models\Document;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    private const PER_PAGE = 10;

    public function index(string $category): Response
    {
        $cat = DocumentCategory::from($category);

        return Inertia::render('Publications/Document/Index', [
            'category' => ['key' => $cat->value, ...$cat->meta()],
            'documents' => Document::where('category', $cat)
                ->orderByDesc('created_at')
                ->orderByDesc('id')
                ->paginate(self::PER_PAGE)
                ->withQueryString()
                ->through(fn (Document $d) => $d->toCard()),
        ]);
    }
}
