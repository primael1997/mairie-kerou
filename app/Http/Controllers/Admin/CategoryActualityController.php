<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActualityCategory;
use Illuminate\Support\Str;
use Illuminate\Http\Request;

class CategoryActualityController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = ActualityCategory::latest()->paginate(10);

        return view('admin.publications.category-actuality.index', compact('categories'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:actuality_categories,name',
        ]);

        $slug = Str::slug($request->name);
        $validated['slug'] = $slug;

        ActualityCategory::create($validated);

        return redirect()
            ->route('admin.category-actualites.index')
            ->with('success', 'Catégorie ajoutée avec succès.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $categoryActuality = ActualityCategory::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:actuality_categories,name,' . $categoryActuality->id,
        ]);

        $slug = Str::slug($request->name);
        $validated['slug'] = $slug;


        $categoryActuality->update($validated);

        return redirect()
            ->route('admin.category-actualites.index')
            ->with('success', 'Catégorie modifiée avec succès.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $categoryActuality = ActualityCategory::findOrFail($id);

        $categoryActuality->delete();

        return response(['status' => 'success', 'message' => 'Deleted Successfully!']);
    }
}
