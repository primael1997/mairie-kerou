<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMessageRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use App\Mail\AccuseReception;
use App\Mail\NouveauMessage;
use Illuminate\Validation\ValidationException;
use App\Models\Message;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Contact/Index', [
            'arrondissements' => config('kerou.arrondissements'),
        ]);
    }

    public function store(StoreMessageRequest $request): RedirectResponse
    {
        // Champ piège rempli = robot : on fait semblant que tout s'est bien passé
        if ($request->filled('website')) {
            return back()->with('numero', sprintf('KER-%d-%05d', now()->year, random_int(1, 99999)));
        }

        $data = $request->safe()->except(['piece_jointe', 'website']);

        if ($request->hasFile('piece_jointe')) {
            $data['piece_jointe'] = $request->file('piece_jointe')->store('messages', 'local');
        }

        $message = Message::enregistrer($data);

        Mail::to($message->email)->queue(new AccuseReception($message));

        if ($mairie = config('kerou.mail_mairie')) {
            Mail::to($mairie)->queue(new NouveauMessage($message));
        }

        return back()->with('numero', $message->numero_suivi);
    }

    public function suivi(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'numero' => ['required', 'string', 'max:30'],
            'email' => ['required', 'email', 'max:190'],
        ], [
            'required' => 'Ce champ est obligatoire.',
            'email' => 'Saisissez une adresse e-mail valide.',
        ]);

        $message = Message::where('numero_suivi', strtoupper(trim($validated['numero'])))
            ->where('email', strtolower(trim($validated['email'])))
            ->first();

        // Même réponse que le numéro ou l'e-mail soit faux
        if (! $message) {
            throw ValidationException::withMessages([
                'numero' => 'Aucune demande ne correspond à ces informations. Vérifiez le numéro et l’adresse e-mail utilisée.',
            ]);
        }

        return back()->with('suivi', [
            'numero' => $message->numero_suivi,
            'type' => $message->type->label(),
            'statut' => $message->statut->value,
            'recu_le' => $message->created_at->format('Y-m-d'),
            'mis_a_jour_le' => $message->updated_at->format('Y-m-d'),
        ]);
    }
}
