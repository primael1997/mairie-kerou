<?php

namespace App\Models;

use App\Enums\StatutProjet;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Model;

class Projet extends Model
{
    protected $fillable = [
        'titre',
        'secteur',
        'maitre_ouvrage',
        'prestataire',
        'partenaire',
        'arrondissement',
        'budget',
        'duree',
        'annee_debut',
        'annee_fin',
        'description',
        'statut',
        'photo',
    ];

    protected function casts(): array
    {
        return [
            'statut' => StatutProjet::class,
            'budget' => 'integer',
            'annee_debut' => 'date',
            'annee_fin' => 'date',
        ];
    }

    /** Données de la carte (liste et accueil) */
    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'titre' => $this->titre,
            'description' => $this->description,
            'budget' => $this->budget,
            'statut' => $this->statut?->value,
        ];
    }

    /** Données de la page de détail : tous les champs. */
    public function toDetail(): array
    {
        return [
            ...$this->toCard(),
            'maitre_ouvrage' => $this->maitre_ouvrage,
            'prestataire' => $this->prestataire,
            'partenaire' => $this->partenaire,
            'arrondissement' => $this->arrondissement,
            'duree' => $this->duree,
            'annee_debut' => $this->annee_debut?->format('Y-m-d'),
            'annee_fin' => $this->annee_fin?->format('Y-m-d'),
            'photo' => $this->photo ? Storage::url($this->photo) : null,
        ];
    }
}
