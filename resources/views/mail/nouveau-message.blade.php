<x-mail::message>
# Nouveau message : {{ $demande->type->label() }}

**Numéro :** {{ $demande->numero_suivi }}<br>
**De :** {{ $demande->nom }} ({{ $demande->email }})<br>
**Téléphone :** {{ $demande->telephone ?? 'non renseigné' }}<br>
**Arrondissement :** {{ $demande->arrondissement ?? 'non précisé' }}<br>
**Pièce jointe :** {{ $demande->piece_jointe ? 'oui (stockée sur le serveur)' : 'non' }}

**Objet :** {{ $demande->objet }}

<x-mail::panel>
{{ $demande->message }}
</x-mail::panel>

Vous pouvez répondre directement à cet e-mail : la réponse ira au citoyen.
</x-mail::message>
