<?php

namespace App\Enums;

enum Fonction: string
{
    case Maire = 'maire';
    case Adjoint = 'adjoint';
    case CommissionPermanente = 'commission_permanente';
    case ChefArrondissement = 'chef_arrondissement';
    case Conseiller = 'conseiller';

    public function label(): string
    {
        return match ($this) {
            self::Maire => 'Maire',
            self::Adjoint => 'Adjoint au maire',
            self::CommissionPermanente => 'Président de commission',
            self::ChefArrondissement => 'Chef d’arrondissement',
            self::Conseiller => 'Conseiller',
        };
    }

    /** Pour le menu déroulant du formulaire. */
    public static function options(): array
    {
        return array_map(
            fn (self $f) => ['value' => $f->value, 'label' => $f->label()],
            self::cases(),
        );
    }
}
