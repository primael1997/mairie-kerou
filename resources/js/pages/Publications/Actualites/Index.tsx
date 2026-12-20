import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useRef } from 'react';
import { formatDate } from '@/lib/format';
import { excerpt } from '@/lib/text';
import type { Article } from '@/types/article';
import type { Paginated } from '@/types/pagination';
import Breadcrumb from '@/components/Breadcrumb';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import NewsCard from '@/components/NewsCard';
import Pagination from '@/components/Pagination';
import PublicLayout from '@/components/layouts/PublicLayout';

export default function Actualites({ actualites }: { actualites: Paginated<Article> }) {
    const listRef = useRef<HTMLDivElement>(null);

    const changePage = (page: number) =>
        router.get(
            '/publications/actualites',
            { page },
            {
                only: ['actualites'],
                preserveState: true,
                preserveScroll: true,
                onSuccess: () =>
                    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
            },
        );

    return (
        <>
            <PublicLayout>

                <Head title="Actualités" />

                <Breadcrumb
                    title="Actualités"
                    items={[
                        { label: 'Publications', href: '/publications/actualites' },
                        { label: 'Actualités' },
                    ]}
                />

                <Section>
                    <SectionTitle
                        eyebrow="Restez informé"
                        title="Les actualités de la commune"
                        subtitle="L’essentiel de la vie de Kérou."
                        tone="dark"
                    />

                    <div ref={listRef} className="scroll-mt-28">
                        {actualites.total === 0 ? (
                            <p className="mt-14 text-center text-cream/80">
                                Les actualités seront bientôt disponibles.
                            </p>
                        ) : (
                            <>
                                <p className="mt-14 text-sm text-cream/70" aria-live="polite">
                                    Articles {actualites.from} à {actualites.to} sur {actualites.total}
                                </p>

                                <motion.div
                                    key={actualites.current_page}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ staggerChildren: 0.1 }}
                                    className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                                >
                                    {actualites.data.map((a) => (
                                        <NewsCard
                                            key={a.id}
                                            photo={a.photo}
                                            category={a.category ?? undefined}
                                            date={formatDate(a.date) ?? undefined}
                                            title={a.title}
                                            content={excerpt(a.content)}
                                            href={`/publications/actualites/${a.slug}`}
                                        />
                                    ))}
                                </motion.div>
                            </>
                        )}
                    </div>

                    <Pagination
                        page={actualites.current_page}
                        pageCount={actualites.last_page}
                        onChange={changePage}
                    />
                </Section>
            </PublicLayout>
        </>
    );
}
