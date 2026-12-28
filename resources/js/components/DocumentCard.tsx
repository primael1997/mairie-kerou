import { CalendarDays, Download, Flag } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { formatDate } from '@/lib/format';
import { excerpt } from '@/lib/text';

export type DocumentStatus = 'en_cours' | 'termine';

export type DocumentItem = {
    id: number;
    title: string;
    description: string | null;
    url: string | null;
    published_at: string | null;
    date_cloture: string | null;
    status: DocumentStatus | null;
    category: {
        id: number;
        name: string;
        slug: string;
    } | null;
};

type DocumentCardProps = Omit<DocumentItem, 'id' | 'category'> & {
    label: string;
    icon: ReactNode;
};

export default function DocumentCard({
    title,
    description,
    url,
    published_at,
    date_cloture,
    status,
    label,
    icon,
}: DocumentCardProps) {
    const ended = status === 'termine';
    const published = formatDate(published_at);
    const closing = formatDate(date_cloture);

    return (
        <motion.article
            variants={{
                hidden: { opacity: 0, y: 24 },
                show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] },
                },
            }}
            className={`flex h-full flex-col rounded-xl border border-l-[5px] border-sand bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/10 ${
                ended ? 'border-l-muted/40' : 'border-l-forest-600'
            }`}
        >
            {/* Ligne du haut : icône, badges, date de publication */}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                    <span
                        aria-hidden="true"
                        className="grid size-12 place-items-center rounded-full bg-ochre-100 text-ochre-700 [&>svg]:size-5"
                    >
                        {icon}
                    </span>

                    <span className="rounded-md bg-ochre-700 px-2.5 py-1 text-xs font-medium text-cream">
                        {label}
                    </span>

                    {status && (
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                ended ? 'bg-sand text-muted' : 'bg-forest-50 text-forest-600'
                            }`}
                        >
                            <span
                                aria-hidden="true"
                                className={`size-1.5 rounded-full ${ended ? 'bg-muted' : 'bg-forest-500'}`}
                            />
                            {ended ? 'Terminé' : 'En cours'}
                        </span>
                    )}
                </div>

                {published && (
                    <p className="flex items-center gap-2 text-sm text-muted">
                        <CalendarDays aria-hidden="true" className="size-4" />
                        <span className="sr-only">Publié le </span>
                        <time dateTime={published_at ?? undefined}>{published}</time>
                    </p>
                )}
            </div>

            {/* Titre et description : 2 lignes maximum chacun */}
            <h3 className="mt-5 line-clamp-2 font-nav text-lg leading-snug font-semibold text-ink">
                {title}
            </h3>
            <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">
                {excerpt(description, 220) || 'Description non renseignée.'}
            </p>

            {/* Pied de carte : date de clôture et téléchargement */}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-sand pt-4">
                {closing ? (
                    <span className="inline-flex items-center gap-2 rounded-md border border-sand px-3 py-1.5 text-sm text-ink">
                        <Flag aria-hidden="true" className="size-4 text-ochre-700" />
                        Clôture : <time dateTime={date_cloture ?? undefined}>{closing}</time>
                    </span>
                ) : (
                    <span />
                )}

                {url && (
                    <a
                        href={url}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Télécharger : ${title}`}
                        className="inline-flex shrink-0 items-center gap-2 font-medium text-forest-600 transition-colors hover:text-ochre-700"
                    >
                        <Download aria-hidden="true" className="size-5" />
                        Télécharger
                    </a>
                )}
            </div>
        </motion.article>
    );
}
