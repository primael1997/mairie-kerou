<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CategoryDocument extends Model
{
    protected $table = 'category_documents';

    protected $fillable = [
        'name',
        'slug',
    ];

    public function documents(): HasMany
    {
        return $this->hasMany(Document::class, 'category_document_id');
    }
}
