import { useForm } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { formatDate } from '@/lib/format';

type Statut = 'nouveau' | 'en_cours' | 'traite' | 'clos';

type Suivi = {
    numero: string;
    type: string;
    statut: Statut;
    recu_le: string;
    mis_a_jour_le: string;
};

const steps: { key: Statut; label: string }[] = [
    { key: 'nouveau', label: 'Reçu' },
    { key: 'en_cours', label: 'En cours de traitement' },
    { key: 'traite', label: 'Traité' },
    { key: 'clos', label: 'Clos' },
];

const inputClass =
    'h-12 w-full rounded-lg border border-sand bg-white px-4 text-ink placeholder:text-muted/70 focus:border-forest-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600/30 aria-[invalid=true]:border-red-600';

export default function TrackForm() {
    const [result, setResult] = useState<Suivi | null>(null);
    const { data, setData, post, processing, errors } = useForm({ numero: '', email: '' });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        setResult(null);
        post('/contact/suivi', {
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = (page.props as unknown as { flash?: { suivi?: Suivi } }).flash;
                setResult(flash?.suivi ?? null);
            },
        });
    };

    const current = result ? steps.findIndex((s) => s.key === result.statut) : -1;

    return (
        <div className="mx-auto max-w-2xl">
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
                <div>
                    <label htmlFor="suivi-numero" className="sr-only">Numéro de suivi</label>
                    <input
                        id="suivi-numero"
                        type="text"
                        placeholder="KER-2026-00412"
                        autoComplete="off"
                        value={data.numero}
                        onChange={(e) => setData('numero', e.target.value)}
                        aria-invalid={!!errors.numero}
                        aria-describedby={errors.numero ? 'suivi-numero-error' : undefined}
                        required
                        className={`${inputClass} uppercase placeholder:normal-case`}
                    />
                </div>
                <div>
                    <label htmlFor="suivi-email" className="sr-only">Adresse e-mail utilisée</label>
                    <input
                        id="suivi-email"
                        type="email"
                        placeholder="Votre adresse e-mail"
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'suivi-email-error' : undefined}
                        required
                        className={inputClass}
                    />
                </div>
                <button type="submit" disabled={processing} className="btn-primary h-12 gap-2 !py-0 disabled:opacity-60">
                    <Search aria-hidden="true" className="size-4" />
                    {processing ? 'Recherche…' : 'Suivre'}
                </button>
            </form>

            <div aria-live="polite" className="mt-4 min-h-6">
                {errors.numero && (
                    <p id="suivi-numero-error" role="alert" className="text-sm text-red-700">{errors.numero}</p>
                )}
                {errors.email && (
                    <p id="suivi-email-error" role="alert" className="text-sm text-red-700">{errors.email}</p>
                )}
            </div>

            {result && (
                <div className="mt-6 rounded-3xl border border-sand bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-nav text-xl font-bold tracking-wide text-forest-600 tabular-nums">
                            {result.numero}
                        </p>
                        <span className="rounded-md bg-ochre-700 px-2.5 py-1 text-xs font-medium text-cream">
                            {result.type}
                        </span>
                    </div>

                    <ol className="mt-8 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
                        {steps.map((s, i) => {
                            const done = i <= current;
                            return (
                                <li
                                    key={s.key}
                                    aria-current={i === current ? 'step' : undefined}
                                    className="flex flex-col items-center gap-3 text-center"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`grid size-9 place-items-center rounded-full text-sm font-bold ${
                                            done ? 'bg-forest-600 text-cream' : 'bg-sand text-muted'
                                        } ${i === current ? 'ring-4 ring-forest-600/20' : ''}`}
                                    >
                                        {i + 1}
                                    </span>
                                    <span className={`text-sm ${done ? 'font-semibold text-ink' : 'text-muted'}`}>
                                        {s.label}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>

                    <p className="mt-8 border-t border-sand pt-5 text-sm text-muted">
                        Reçu le {formatDate(result.recu_le)} · dernière mise à jour le {formatDate(result.mis_a_jour_le)}
                    </p>
                </div>
            )}
        </div>
    );
}
