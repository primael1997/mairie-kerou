<?php

namespace App\Enums;

enum StatutProjet: string
{
    case EnCours = 'en_cours';
    case Cloture = 'cloture';
    case Planifie = 'planifie';
}
