<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'content',
        'photo',
    ];


    /** Données de la carte (liste et accueil). */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'content' => $this->content,
            'photo' => $this->photo,
        ];
    }

    /** Données de la page de détail : tous les champs. */
    public function toDetail(): array
    {
        return [
            ...$this->toCard(),
        ];
    }
}
