import { Check, ChevronDown, ClipboardList } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

export type ServiceData = {
    id: number;
    nom: string;
    description: string;
    pieces: string[] | null;
};

type ServiceItemProps = Omit<ServiceData, 'id'> & { defaultOpen?: boolean };

export default function ServiceItem({
    nom,
    description,
    pieces,
    defaultOpen = false,
}: ServiceItemProps) {
    const uid = useId();
    const [open, setOpen] = useState(defaultOpen);
    const list = pieces ?? [];

    return (
        <article
            className={`rounded-2xl border bg-white transition-colors duration-300 ${
                open
                    ? 'border-forest-600 shadow-lg shadow-ink/5'
                    : 'border-sand hover:border-ochre-400'
            }`}
        >
            <h3>
                <button
                    type="button"
                    id={`${uid}-button`}
                    aria-expanded={open}
                    aria-controls={`${uid}-panel`}
                    onClick={() => setOpen((o) => !o)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                    <span className="font-nav text-lg font-bold text-ink">{nom}</span>
                    <span
                        aria-hidden="true"
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition duration-300 ${
                            open
                                ? 'rotate-180 bg-forest-600 text-cream'
                                : 'bg-forest-50 text-forest-600'
                        }`}
                    >
                        <ChevronDown className="size-5" />
                    </span>
                </button>
            </h3>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        id={`${uid}-panel`}
                        role="region"
                        aria-labelledby={`${uid}-button`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="grid gap-6 border-t border-sand p-5 sm:p-6 md:grid-cols-2 md:gap-8">
                            <div>
                                <h4 className="font-nav text-sm font-bold tracking-wide text-ochre-700 uppercase">
                                    Description
                                </h4>
                                <p className="mt-3 leading-relaxed text-muted">{description}</p>
                            </div>

                            <div className="rounded-xl bg-forest-50 p-5">
                                <h4 className="flex items-center gap-2 font-nav text-sm font-bold tracking-wide text-forest-600 uppercase">
                                    <ClipboardList aria-hidden="true" className="size-4" />
                                    Pièces à fournir
                                </h4>

                                {list.length > 0 ? (
                                    <ul className="mt-4 space-y-3">
                                        {list.map((piece, i) => (
                                            <li key={i} className="flex gap-3 text-[15px] leading-snug text-ink">
                                                <span
                                                    aria-hidden="true"
                                                    className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest-600 text-cream"
                                                >
                                                    <Check className="size-3" strokeWidth={3} />
                                                </span>
                                                {piece}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="mt-4 text-sm text-muted">
                                        Aucune pièce renseignée pour ce service.
                                    </p>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </article>
    );
}
