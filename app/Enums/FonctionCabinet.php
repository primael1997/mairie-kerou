<?php

namespace App\Enums;

enum FonctionCabinet: string
{
    case CCab = 'ccab';
    case CM = 'cm';
    case CCOM = 'charge_communication';

    public function label(): string
    {
        return match ($this) {
            self::CCab => 'Chef de Cabinet',
            self::CM => 'Chargé de Mission',
            self::CCOM => 'Chargé Communication',
        };
    }
}
