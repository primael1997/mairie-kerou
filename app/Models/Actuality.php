<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Actuality extends Model
{
    protected $fillable = [
        'actuality_category_id',
        'title',
        'slug',
        'content',
        'date',
        'photo',
    ];

    /** Données de la carte (liste et accueil) */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'content' => $this->content,
            'date' => $this->date,
            'photo' => $this->photo,
            'actuality_category_id' => $this->actuality_category_id,
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(ActualityCategory::class, 'actuality_category_id');
    }
}
