<?php

namespace App\Models;

use App\Enums\MessageStatut;
use App\Enums\MessageType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\UniqueConstraintViolationException;

class Message extends Model
{
    protected $fillable = [
        'numero_suivi', 'annee', 'sequence', 'type', 'statut', 'nom', 'email',
        'telephone', 'arrondissement', 'objet', 'message', 'piece_jointe',
    ];

    protected function casts(): array
    {
        return [
            'type' => MessageType::class,
            'statut' => MessageStatut::class,
        ];
    }

    /** Enregistre un message avec son numéro de suivi : KER-2026-00412. */
    public static function enregistrer(array $data): self
    {
        $annee = now()->year;

        for ($essai = 1; $essai <= 5; $essai++) {
            try {
                return DB::transaction(function () use ($data, $annee) {
                    $sequence = (self::where('annee', $annee)->max('sequence') ?? 0) + 1;

                    return self::create([
                        ...$data,
                        'annee' => $annee,
                        'sequence' => $sequence,
                        'numero_suivi' => sprintf('KER-%d-%05d', $annee, $sequence),
                    ]);
                });
            } catch (UniqueConstraintViolationException $e) {
                // Un autre envoi a pris le même numéro au même instant : on recommence
                if ($essai === 5) {
                    throw $e;
                }
            }
        }
    }
}
