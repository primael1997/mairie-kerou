<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    private const PER_PAGE = 10;

    public function index(): Response
    {
        return Inertia::render('Kerou/Products/Index', [
            'products' => Product::orderByDesc('id')
                ->paginate(self::PER_PAGE)
                ->withQueryString()
                ->through(fn (Product $p) => $p->toCard()),
        ]);
    }

    public function show(Product $product): Response
    {
        return Inertia::render('Kerou/Products/Show', [
            'product' => $product->toDetail(),
        ]);
    }
}
