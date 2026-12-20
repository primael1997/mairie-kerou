<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GalleryController extends Controller
{
    private const PER_PAGE = 12;
    public function index()
    {
        return Inertia::render('Publications/Gallery/Index',[
            'galeries' => Gallery::orderByDesc('id')
                ->paginate(self::PER_PAGE)
                ->withQueryString()
                ->through(fn (Gallery $p) => $p->toCard()),
        ]);
    }
}
