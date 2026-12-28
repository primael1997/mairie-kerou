<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Maire;
use App\Traits\ImageUploadTrait;
use Illuminate\Http\Request;

class MotDuMaireController extends Controller
{
    use ImageUploadTrait;
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $message = Maire::first();

        return view('admin.mairie.mot-du-maire.edit', compact('message'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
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

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $message = Maire::findOrFail($id);

        $data = $request->validate([
            'nom' => ['required', 'string', 'max:100'],
            'prenom' => ['required', 'string', 'max:100'],
            'email' => ['nullable', 'string', 'max:100'],
            'phone' => ['nullable', 'string', 'max:100'],
            'photo' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
            'message' => ['required', 'string'],
        ]);

        if ($request->hasFile('photo')) {
            $this->deleteImage($message->photo);
        }

        $imagePath = $this->updateImage($request,'photo','Maire',$message->photo);

        return $imagePath;

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
