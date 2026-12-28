import { Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText } from 'lucide-react';
import { useState } from 'react';

import DocumentCard, { type DocumentItem } from './DocumentCard';
import Section from './Section';
import SectionTitle from './SectionTitle';
import { documentIcon } from '@/lib/DocumentCategory';

type Props = {
    documents: DocumentItem[];
};

export default function DocumentsSection({ documents }: Props) {
    const [filter, setFilter] = useState<string>('all');

    // Catégories réellement présentes dans les documents
    const categories = Array.from(
        new Map(
            documents
                .filter((doc) => doc.category !== null)
                .map((doc) => [
                    doc.category!.id,
                    doc.category!,
                ])
        ).values()
    );

    // Filtres dynamiques
    const filters = [
        { key: 'all', label: 'Tous' },
        ...categories.map((category) => ({
            key: category.slug,
            label: category.name,
        })),
    ];

    // Filtrage des documents
    const visible =
        filter === 'all'
            ? documents
            : documents.filter(
                (doc) => doc.category?.slug === filter
            );

    return (
        <Section className="bg-forest-50">
            <SectionTitle
                eyebrow="Documents officiels"
                title="Avis & communiqués"
                subtitle="Communiqués, planification, offres d’emploi et marchés publics de la commune."
            />

            {/* Filtres dynamiques */}
            <div
                role="group"
                aria-label="Filtrer par catégorie"
                className="mt-10 flex flex-wrap justify-center gap-2"
            >
                {filters.map(({ key, label }) => {
                    const active = filter === key;

                    return (
                        <button
                            key={key}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setFilter(key)}
                            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition duration-300 ${
                                active
                                    ? 'border-forest-600 bg-forest-600 text-cream'
                                    : 'border-sand bg-white text-ink hover:border-forest-600'
                            }`}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>

            {/* Liste des documents */}
            <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                    {visible.map(({ id, category, ...doc }) => (
                        <DocumentCard
                            key={id}
                            {...doc}
                            label={category?.name ?? 'Document'}
                            icon={documentIcon(category?.slug)}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Tous les documents */}
            <div className="mt-12 text-center">
                <Link href="/publications/documents" className="btn-primary">
                    Voir tous les documents
                </Link>
            </div>
        </Section>
    );
}
