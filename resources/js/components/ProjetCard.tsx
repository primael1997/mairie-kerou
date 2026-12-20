import { Link } from '@inertiajs/react';
import { ArrowRight, Banknote } from 'lucide-react';
import { motion } from 'motion/react';

import { formatCost } from '@/lib/format';
import StatusBadge, { ProjectStatus } from './StatuBadge';

export type ProjectCardProps = {
    id: number;
    titre: string | null;
    description: string | null;
    budget: number | null;
    statut: ProjectStatus | null;
};

export default function ProjectCard({ id, titre, description, budget, statut }: ProjectCardProps) {
    const cost = formatCost(budget);

    return (
        <motion.article
            variants={{
                hidden: { opacity: 0, y: 28 },
                show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
                },
            }}
            className="group relative flex h-full flex-col rounded-3xl border border-sand bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-ochre-400 hover:shadow-xl hover:shadow-ink/10 sm:p-8"
        >
            {statut && (
                <span className="absolute top-6 right-6">
                    <StatusBadge status={statut} />
                </span>
            )}

            <span
                aria-hidden="true"
                className="flex w-14 items-center gap-1.5 transition-all duration-500 group-hover:w-24"
            >
                <span className="h-1 flex-[3] rounded-full bg-ochre-500" />
                <span className="h-1 flex-1 rounded-full bg-ochre-500" />
            </span>

            <h3 className="mt-6 line-clamp-2 font-nav text-xl leading-snug font-bold text-ink">
                {titre ?? 'Projet sans titre'}
            </h3>

            <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-muted">
                {description ?? 'description non renseigné.'}
            </p>

            {/* Coût du projet */}
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-forest-50 px-4 py-3">
                <Banknote aria-hidden="true" className="size-5 shrink-0 text-forest-600" />
                <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">Coût du projet</p>
                    <p className={`font-nav text-sm font-bold ${cost ? 'text-forest-600' : 'text-muted'}`}>
                        {cost ?? 'Non communiqué'}
                    </p>
                </div>
            </div>

            <div className="mt-auto pt-6">
                <Link
                    href={`/kerou/projets/${id}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest-600 px-6 py-2.5 text-sm font-semibold text-cream transition duration-300 hover:bg-forest-800"
                >
                    En savoir plus
                    <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                </Link>
            </div>
        </motion.article>
    );
}
