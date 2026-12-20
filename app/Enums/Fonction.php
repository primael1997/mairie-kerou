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
}
