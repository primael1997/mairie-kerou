<?php

namespace App\Http\Controllers\Admin;

use App\Enums\Fonction;
use App\Http\Controllers\Controller;
use App\Http\Requests\MembreRequest;
use App\Models\Membre;
use App\Traits\ImageUploadTrait;
use Illuminate\Http\Request;

class ElusController extends Controller
{
    use ImageUploadTrait;
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $membres = Membre::orderBy('niveau')->orderBy('ordre')->orderBy('nom')
            ->paginate(15);

        return view('admin.mairie.elus.index', compact('membres'));

    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $fonctions =  Fonction::options();

        return view('admin.mairie.elus.create', compact('fonctions'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(MembreRequest $request)
    {
        $data = $request->validated();

        $imagePath = $this->uploadImage($request,'photo','Elus');
        return $imagePath;

        $data['photo'] = $imagePath;

        Membre::create(($data));

        return redirect()
            ->route('admin.municipalites.index')
            ->with('success', 'Elus ajouté avec succès.');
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
        $membre = Membre::findOrFail($id);
        $fonctions =  Fonction::options();

        return view('admin.mairie.elus.edit', compact('fonctions','membre'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(MembreRequest $request, string $id)
    {
        $membre = Membre::findOrFail($id);

        $data = $request->validated();

        $imagePath = $this->updateImage($request,'photo','Actualites',$membre->photo);

        $data['photo'] = $imagePath;

        $membre->update(($data));

        return redirect()
            ->route('admin.municipalites.index')
            ->with('success', 'Elus modifié avec succès.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $membre = Membre::findOrFail($id);

        $this->deleteImage($membre->photo);

        $membre->delete();

        return response(['status' => 'success', 'message' => 'Deleted Successfully!']);
    }
}
