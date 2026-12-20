<?php

namespace App\Models;

use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Model;
use App\Enums\Fonction;

class Membre extends Model
{
    protected $fillable = ['nom', 'prenom', 'photo', 'fonction', 'niveau', 'ordre'];

    protected function casts(): array
    {
        return ['fonction' => Fonction::class];
    }

    /** Format envoyé au front : c'est le seul contrat entre la base et React. */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'prenom' => $this->prenom,
            'photo' => $this->photo ? Storage::url($this->photo) : null,
            'fonction' => $this->fonction->value,
            'fonction_label' => $this->fonction->label(),
            'niveau' => $this->niveau,
        ];
    }
}
