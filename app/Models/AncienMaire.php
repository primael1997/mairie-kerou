<?php

namespace App\Models;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Model;

class AncienMaire extends Model
{
    protected $table = 'ancien_maires';

    protected $fillable = ['nom', 'prenom', 'photo', 'mandat_debut', 'mandat_fin'];

    /** Format envoyé au front : le seul contrat entre la base et React. */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'prenom' => $this->prenom,
            'photo' => $this->photo ? Storage::url($this->photo) : null,
            'mandat' => "{$this->mandat_debut} – {$this->mandat_fin}",
        ];
    }
}
