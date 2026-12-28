<?php

namespace App\Models;

use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Model;
use App\Enums\Fonction;

class Membre extends Model
{
    protected $fillable = ['nom', 'prenom', 'photo', 'fonction', 'niveau', 'ordre','poste'];

    protected function casts(): array
    {
        return ['fonction' => Fonction::class];
    }

    public function photoUrl(): ?string
    {
        return $this->photo ? Storage::disk('public')->url($this->photo) : null;
    }

    /** Format envoyé au front : c'est le seul contrat entre la base et React. */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'prenom' => $this->prenom,
            'photo' => $this->photoUrl(),
            'fonction' => $this->fonction->value,
            'fonction_label' => $this->fonction->label(),
            'niveau' => $this->niveau,
        ];
    }

    public function toAdmin(): array
    {
        return [...$this->toCard(), 'ordre' => $this->ordre];
    }
}
