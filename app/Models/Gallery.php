<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    protected $fillable = [
        'title',
        'images',
        'date',
    ];

    protected function casts(): array
    {
        return [
            'images' => 'array',
            'date' => 'date',
        ];
    }

    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'images' => $this->images,
            'date' => $this->date,
        ];
    }
}
