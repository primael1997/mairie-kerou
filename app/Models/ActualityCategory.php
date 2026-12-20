<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ActualityCategory extends Model
{
    protected $fillable = [
        'name',
        'slug',
    ];

    // Les URL utilisent le slug : /services/etat-civil
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function actualities(): HasMany
    {
        return $this->hasMany(Actuality::class);
    }
}
