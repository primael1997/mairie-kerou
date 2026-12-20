import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useRef } from 'react';

import type { Paginated } from '@/types/pagination';
import { categoryIcons, DocumentCategoryKey } from '@/lib/DocumentCategory';
import DocumentCard, { DocumentItem } from '@/components/DocumentCard';
import PublicLayout from '@/components/layouts/PublicLayout';
import Breadcrumb from '@/components/Breadcrumb';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import Pagination from '@/components/Pagination';

type CategoryMeta = {
    key: DocumentCategoryKey;
    label: string;
    path: string;
    parent: { label: string; href: string };
    eyebrow: string;
    title: string;
    subtitle: string;
};

type Props = {
    category: CategoryMeta;
    documents: Paginated<DocumentItem>;
};

export default function Documents({ category, documents }: Props) {
    console.log(category);

    const listRef = useRef<HTMLDivElement>(null);

    const changePage = (page: number) =>
        router.get(
            category.path,
            { page },
            {
                only: ['documents'],
                preserveState: true,
                preserveScroll: true,
                onSuccess: () =>
                    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
            },
        );

    return (
        <>
            <PublicLayout>

                <Head title={category.title} />

                <Breadcrumb
                    title={category.title}
                    items={[
                        { label: category.parent.label, href: category.parent.href },
                        { label: category.title },
                    ]}
                />

                <Section className="bg-forest-50">
                    <SectionTitle
                        eyebrow={category.eyebrow}
                        title={category.title}
                        subtitle={category.subtitle}
                    />

                    <div ref={listRef} className="scroll-mt-28">
                        {documents.total === 0 ? (
                            <p className="mt-14 text-center text-muted">
                                Aucun document à afficher pour le moment.
                            </p>
                        ) : (
                            <>
                                <p className="mt-14 text-sm text-muted" aria-live="polite">
                                    Documents {documents.from} à {documents.to} sur {documents.total}
                                </p>

                                <motion.div
                                    key={documents.current_page}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ staggerChildren: 0.07 }}
                                    className="mt-6 grid gap-6 md:grid-cols-2"
                                >
                                    {documents.data.map(({ id, category: _c, ...doc }) => (
                                        <DocumentCard
                                            key={id}
                                            {...doc}
                                            label={category.label}
                                            icon={categoryIcons[category.key]}
                                        />
                                    ))}
                                </motion.div>
                            </>
                        )}
                    </div>

                    <Pagination
                        page={documents.current_page}
                        pageCount={documents.last_page}
                        onChange={changePage}
                    />
                </Section>

            </PublicLayout>
        </>
    );
}
