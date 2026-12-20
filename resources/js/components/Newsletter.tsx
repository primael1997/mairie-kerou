import { useForm } from '@inertiajs/react';
import { Mail } from 'lucide-react';
import { motion } from 'motion/react';
import type { FormEvent } from 'react';

export default function Newsletter() {
    const { data, setData, post, processing, errors, reset, wasSuccessful } =
        useForm({
            email: '',
            website: '', // piège anti-spam (honeypot) : doit rester vide
        });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/newsletter', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <section
            aria-labelledby="newsletter-title"
            className="bg-forest-900 px-6 py-14 sm:py-16"
        >
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                className="mx-auto flex max-w-2xl flex-col items-center text-center"
            >
                <span
                    aria-hidden="true"
                    className="grid size-16 place-items-center rounded-full bg-sand text-ink"
                >
                    <Mail className="size-7" />
                </span>

                <h2
                    id="newsletter-title"
                    className="mt-5 font-nav text-3xl font-bold tracking-tight text-ink sm:text-4xl"
                >
                    Restez informé des nouvelles
                </h2>
                <p className="mt-3 text-base text-pretty text-muted sm:text-lg">
                    Inscrivez-vous à notre newsletter pour recevoir les
                    dernières actualités et opportunités.
                </p>

                <form
                    onSubmit={submit}
                    noValidate={false}
                    className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row"
                >
                    <label htmlFor="newsletter-email" className="sr-only">
                        Votre adresse email
                    </label>
                    <input
                        id="newsletter-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="Votre adresse email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby="newsletter-message"
                        className="h-12 w-full rounded-lg border border-sand bg-white px-4 text-ink placeholder:text-muted/70 focus:border-forest-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600/30 sm:max-w-sm"
                    />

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

                    <button
                        type="submit"
                        disabled={processing}
                        className="h-12 rounded-lg bg-forest-600 px-7 font-semibold text-cream shadow-md shadow-forest-900/20 transition duration-300 hover:bg-forest-800 disabled:opacity-60"
                    >
                        {processing ? 'Envoi…' : 'S’inscrire'}
                    </button>
                </form>

                <p
                    id="newsletter-message"
                    role="status"
                    className={`mt-3 min-h-6 text-sm ${errors.email ? 'text-red-700' : 'text-forest-600'}`}
                >
                    {errors.email ??
                        (wasSuccessful
                            ? 'Merci ! Votre inscription a bien été prise en compte.'
                            : '')}
                </p>
            </motion.div>
        </section>
    );
}
