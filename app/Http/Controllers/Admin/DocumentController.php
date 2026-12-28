<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CategoryDocument;
use App\Models\Document;
use App\Traits\ImageUploadTrait;
use Illuminate\Http\Request;

class DocumentController extends Controller
{
    use ImageUploadTrait;
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $documents = Document::with('category')->latest()->paginate(10);

        return view('admin.publications.document.index',[
            'documents' => $documents,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = CategoryDocument::all();

        return view('admin.publications.document.create', compact('categories'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string',
            'description' => 'required|string',
            'category_document_id' => 'required|string',
            'date_cloture' => 'nullable|string',
            'path' => 'required|file|mimes:pdf,doc,docx,xls,xlsx|max:10240',
        ]);

        $documentPath = $this->uploadDocument(
            $request,
            'path',
            'document'
        );

        $validated['path'] = $documentPath;

        Document::create($validated);

        return redirect()
            ->route('admin.documents.index')
            ->with('success', 'Document publiée avec succès.');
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
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
