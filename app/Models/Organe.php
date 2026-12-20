<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Organe extends Model
{
    protected $fillable = [
        'nom',
        'slug',
        'niveau_max',
        'ordre'
    ];
}
