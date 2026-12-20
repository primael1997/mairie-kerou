<?php

namespace App\Models;

use App\Enums\DocumentCategory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Document extends Model
{
    protected $fillable = ['title', 'description', 'path', 'category_document_id', 'category', 'date_cloture'];

    protected function casts(): array
    {
        return [
            'category' => DocumentCategory::class,
            'date_cloture' => 'date',
        ];
    }

    /** « en_cours » tant que la date du jour est <= à la date de clôture, sinon « termine ». */
    public function status(): ?string
    {
        if (! $this->date_cloture) {
            return null;
        }

        return $this->date_cloture->isBefore(today()) ? 'cloturer' : 'en_cours';
    }

    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'url' => $this->path ? Storage::url($this->path) : null,
            'published_at' => $this->created_at?->format('Y-m-d'),
            'date_cloture' => $this->date_cloture?->format('Y-m-d'),
            'status' => $this->status(),
            'category' => $this->category?->value,
        ];
    }

    // public function category(): BelongsTo
    // {
    //     return $this->belongsTo(CategoryDocument::class, 'category_document_id');
    // }
}
