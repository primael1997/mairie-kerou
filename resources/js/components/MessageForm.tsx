import { useForm } from '@inertiajs/react';
import { Check, Copy, Paperclip, Send } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

export type MessageType = 'contact' | 'suggestion' | 'plainte';

type Props = {
    type: MessageType;
    intro: string;
    objetPlaceholder: string;
    submitLabel: string;
    arrondissements: string[];
};

const inputClass =
    'h-12 w-full rounded-lg border border-sand bg-white px-4 text-ink placeholder:text-muted/70 focus:border-forest-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600/30 aria-[invalid=true]:border-red-600';

const a11y = (id: string, error?: string) => ({
    id,
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-error` : undefined,
});

function Field({
    id,
    label,
    error,
    hint,
    className = '',
    children,
}: {
    id: string;
    label: string;
    error?: string;
    hint?: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <div className={className}>
            <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
                {label}
                {hint && <span className="font-normal text-muted"> ({hint})</span>}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}

export default function MessageForm({ type, intro, objetPlaceholder, submitLabel, arrondissements }: Props) {
    const [sent, setSent] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<{
        type: MessageType;
        nom: string;
        email: string;
        telephone: string;
        arrondissement: string;
        objet: string;
        message: string;
        piece_jointe: File | null;
        website: string;
    }>({
        type,
        nom: '',
        email: '',
        telephone: '',
        arrondissement: '',
        objet: '',
        message: '',
        piece_jointe: null,
        website: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/contact', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = (page.props as unknown as { flash?: { numero?: string } }).flash;
                setSent(flash?.numero ?? 'envoyé');
                reset();
            },
        });
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(sent ?? '');
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* copie indisponible : le numéro reste affiché */
        }
    };

    /* ---- Confirmation ---- */
    if (sent) {
        return (
            <div role="status" className="mx-auto max-w-2xl rounded-3xl bg-forest-600 p-8 text-center text-cream sm:p-12">
                <span aria-hidden="true" className="mx-auto grid size-14 place-items-center rounded-full bg-cream/10 text-ochre-400">
                    <Check className="size-7" strokeWidth={3} />
                </span>
                <h3 className="mt-5 font-nav text-2xl font-bold">Votre message a bien été envoyé</h3>
                <p className="mt-3 text-cream/85">
                    Conservez votre numéro de suivi. Un accusé de réception vous est envoyé par e-mail.
                </p>

                <div className="mt-6 inline-flex items-center gap-3 rounded-xl bg-cream/10 px-5 py-3">
                    <span className="font-nav text-xl font-bold tracking-wider tabular-nums">{sent}</span>
                    <button
                        type="button"
                        onClick={copy}
                        aria-label="Copier le numéro de suivi"
                        className="grid size-9 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20"
                    >
                        {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                    </button>
                </div>

                <div className="mt-8">
                    <button type="button" onClick={() => setSent(null)} className="btn-light">
                        Envoyer un autre message
                    </button>
                </div>
            </div>
        );
    }

    /* ---- Formulaire ---- */
    const p = type; // préfixe des identifiants

    return (
        <form
            onSubmit={submit}
            encType="multipart/form-data"
            className="mx-auto max-w-3xl rounded-3xl border border-sand bg-white p-6 shadow-sm sm:p-10"
        >
            <p className="mb-8 text-lg text-muted">{intro}</p>

            <div className="grid gap-6 sm:grid-cols-2">
                <Field id={`${p}-nom`} label="Nom et prénom" error={errors.nom}>
                    <input
                        {...a11y(`${p}-nom`, errors.nom)}
                        type="text"
                        autoComplete="name"
                        value={data.nom}
                        onChange={(e) => setData('nom', e.target.value)}
                        required
                        className={inputClass}
                    />
                </Field>

                <Field id={`${p}-email`} label="Adresse e-mail" error={errors.email}>
                    <input
                        {...a11y(`${p}-email`, errors.email)}
                        type="email"
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        className={inputClass}
                    />
                </Field>

                <Field id={`${p}-tel`} label="Téléphone" hint="facultatif" error={errors.telephone}>
                    <input
                        {...a11y(`${p}-tel`, errors.telephone)}
                        type="tel"
                        autoComplete="tel"
                        value={data.telephone}
                        onChange={(e) => setData('telephone', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <Field id={`${p}-arr`} label="Arrondissement concerné" hint="facultatif" error={errors.arrondissement}>
                    <select
                        {...a11y(`${p}-arr`, errors.arrondissement)}
                        value={data.arrondissement}
                        onChange={(e) => setData('arrondissement', e.target.value)}
                        className={inputClass}
                    >
                        <option value="">Non précisé</option>
                        {arrondissements.map((a) => (
                            <option key={a} value={a}>
                                {a}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field id={`${p}-objet`} label="Objet" error={errors.objet} className="sm:col-span-2">
                    <input
                        {...a11y(`${p}-objet`, errors.objet)}
                        type="text"
                        placeholder={objetPlaceholder}
                        value={data.objet}
                        onChange={(e) => setData('objet', e.target.value)}
                        required
                        className={inputClass}
                    />
                </Field>

                <Field id={`${p}-message`} label="Votre message" error={errors.message} className="sm:col-span-2">
                    <textarea
                        {...a11y(`${p}-message`, errors.message)}
                        rows={6}
                        value={data.message}
                        onChange={(e) => setData('message', e.target.value)}
                        required
                        className={`${inputClass} h-auto py-3`}
                    />
                </Field>

                <Field
                    id={`${p}-file`}
                    label="Pièce jointe"
                    hint="facultatif · PDF, JPG ou PNG · 4 Mo maximum"
                    error={errors.piece_jointe}
                    className="sm:col-span-2"
                >
                    <label
                        htmlFor={`${p}-file`}
                        className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-dashed border-forest-600/40 bg-forest-50 px-4 py-3 text-sm text-ink transition hover:border-forest-600"
                    >
                        <Paperclip aria-hidden="true" className="size-4 shrink-0 text-forest-600" />
                        <span className="min-w-0 truncate">
                            {data.piece_jointe ? data.piece_jointe.name : 'Choisir un fichier'}
                        </span>
                    </label>
                    <input
                        {...a11y(`${p}-file`, errors.piece_jointe)}
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => setData('piece_jointe', e.target.files?.[0] ?? null)}
                        className="sr-only"
                    />
                </Field>

                {/* Champ piège : invisible pour les humains */}
                <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={data.website}
                    onChange={(e) => setData('website', e.target.value)}
                    className="absolute -left-[9999px] size-0 opacity-0"
                />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-sm text-sm text-muted">
                    Vous recevrez un numéro de suivi pour consulter l’état de votre demande.
                </p>
                <button
                    type="submit"
                    disabled={processing}
                    className="btn-primary gap-2 disabled:opacity-60"
                >
                    <Send aria-hidden="true" className="size-4" />
                    {processing ? 'Envoi…' : submitLabel}
                </button>
            </div>
        </form>
    );
}
