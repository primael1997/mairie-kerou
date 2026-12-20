<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class CabinetMaire extends Model
{
    protected $fillable = ['nom', 'prenom', 'photo', 'fonction'];


    /** Format envoyé au front : c'est le seul contrat entre la base et React. */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'prenom' => $this->prenom,
            'photo' => $this->photo ? Storage::url($this->photo) : null,
            'fonction' => $this->fonction,
        ];
    }
}
