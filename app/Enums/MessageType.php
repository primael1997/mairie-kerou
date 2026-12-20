<?php

namespace App\Enums;

enum MessageType: string
{
    case Contact = 'contact';
    case Suggestion = 'suggestion';
    case Plainte = 'plainte';

    public function label(): string
    {
        return match ($this) {
            self::Contact => 'Message au maire',
            self::Suggestion => 'Suggestion',
            self::Plainte => 'Plainte',
        };
    }
}
