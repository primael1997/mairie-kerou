<x-mail::message>
# Votre demande a bien été reçue

Bonjour {{ $demande->nom }},

La mairie de Kérou a bien reçu votre demande. Conservez ce numéro de suivi :

<x-mail::panel>
**{{ $demande->numero_suivi }}**
</x-mail::panel>

Vous pouvez consulter son état à tout moment sur la page Contact du site, avec ce numéro et votre adresse e-mail.

Cordialement,<br>
La mairie de Kérou
</x-mail::message>
