<?php

namespace App\Enums;

enum MessageStatut: string
{
    case Nouveau = 'nouveau';
    case EnCours = 'en_cours';
    case Traite = 'traite';
    case Clos = 'clos';
}
