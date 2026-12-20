<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\ServiceCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Services/Index', [
            'categories' => $this->categories(),
        ]);
    }

    public function show(ServiceCategory $category): Response
    {
        return Inertia::render('Services/Show', [
            'category' => $category->only(['slug', 'nom', 'icone']),
            'services' => $category->services()->get(['id', 'nom', 'description', 'pieces']),
            'categories' => $this->categories(),
        ]);
    }

    private function categories()
    {
        return ServiceCategory::orderBy('ordre')->get(['slug', 'nom', 'icone']);
    }
}
