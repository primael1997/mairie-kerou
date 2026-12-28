<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Actuality;
use App\Models\ActualityCategory;
use App\Traits\ImageUploadTrait;
use Illuminate\Support\Str;
use Illuminate\Http\Request;

class ActualityController extends Controller
{
    use ImageUploadTrait;
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $posts = Actuality::with('category')->latest()->paginate(10);

        return view('admin.publications.actuality.index', compact('posts'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = ActualityCategory::orderBy('id','desc')->get();

        return view('admin.publications.actuality.create', compact('categories'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'actuality_category_id' => 'required|integer',
            'content' => 'required|string',
            'date' => 'nullable|date',
            'photo' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $imagePath = $this->uploadImage($request,'photo','Actualites');

        $slug = Str::slug($request->title);
        $validated['slug'] = $slug;
        $validated['photo'] = $imagePath;

        Actuality::create($validated);

        return redirect()
            ->route('admin.actualites.index')
            ->with('success', 'Article publiée avec succès.');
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
        $post = Actuality::findOrFail($id);
        $categories = ActualityCategory::orderBy('id','desc')->get();

        return view('admin.publications.actuality.edit',compact('post','categories'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $post = Actuality::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'actuality_category_id' => 'required|integer',
            'content' => 'required|string',
            'date' => 'nullable|date',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $imagePath = $this->updateImage(
            $request,
            'photo',
            'Actualites',
            $post->photo
        );


        $slug = Str::slug($request->title);
        $validated['slug'] = $slug;
        $validated['photo'] = $imagePath;

        $post->update($validated);

        return redirect()
            ->route('admin.actualites.index')
            ->with('success', 'Article modifiée avec succès.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $post = Actuality::findOrFail($id);

        $this->deleteImage($post->path);

        $post->delete();

        return response(['status' => 'success', 'message' => 'Deleted Successfully!']);
    }
}
