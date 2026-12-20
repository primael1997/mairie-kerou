<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Partenaire extends Model
{
    protected $fillable = [
        'name',
        'content',
        'logo',
        'type',
    ];


    /** Données de la carte (liste et accueil). */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'content' => $this->content,
            'logo' => $this->logo,
            'type' => $this->type,
        ];
    }
}
