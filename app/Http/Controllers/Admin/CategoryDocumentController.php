<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Support\Str;
use App\Models\CategoryDocument;
use Illuminate\Http\Request;

class CategoryDocumentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = CategoryDocument::latest()->paginate(10);

        return view('admin.publications.category-document.index', compact('categories'));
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
            'name' => 'required|string|max:255|unique:category_documents,name',
        ]);

        $slug = Str::slug($request->name);
        $validated['slug'] = $slug;

        CategoryDocument::create($validated);

        return redirect()
            ->route('admin.category-documents.index')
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
        $categoryDocument = CategoryDocument::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:category_documents,name,' . $categoryDocument->id,
        ]);

        $slug = Str::slug($request->name);
        $validated['slug'] = $slug;


        $categoryDocument->update($validated);

        return redirect()
            ->route('admin.category-documents.index')
            ->with('success', 'Catégorie modifiée avec succès.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $categoryDocument = CategoryDocument::findOrFail($id);

        $categoryDocument->delete();

        return response(['status' => 'success', 'message' => 'Deleted Successfully!']);
    }
}
