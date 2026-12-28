<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class Document extends Model
{
    protected $fillable = [
        'titre',
        'description',
        'path',
        'date_cloture',
        'category_document_id',
    ];

    protected $casts = [
        'date_cloture' => 'date',
    ];

    public function categoryDocument(): BelongsTo
    {
        return $this->belongsTo(CategoryDocument::class);
    }

}
