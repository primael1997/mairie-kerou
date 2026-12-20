import { Head, router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';

import type { Paginated } from '@/types/pagination';
import PublicLayout from '@/components/layouts/PublicLayout';
import Section from '@/components/Section';
import GalleryLightbox from '@/components/GalleryLightbox';
import Breadcrumb from '@/components/Breadcrumb';
import GalleryCard, { Galerie } from '@/components/GalleryCard';
import SectionTitle from '@/components/SectionTitle';
import Pagination from '@/components/Pagination';

export default function GaleriePhoto({ galeries }: { galeries: Paginated<Galerie> }) {
    console.log(galeries);

    const [selected, setSelected] = useState<Galerie | null>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const changePage = (page: number) =>
        router.get(
            '/publications/galerie',
            { page },
            {
                only: ['galeries'],
                preserveState: true,
                preserveScroll: true,
                onSuccess: () =>
                    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
            },
        );

    return (
        <>
            <PublicLayout>
                <Head title="Galerie photo" />

                <Breadcrumb
                    title="Galerie photo"
                    items={[
                        { label: 'Publications', href: '/publications/actualites' },
                        { label: 'Galerie photo' },
                    ]}
                />

                <Section>
                    <SectionTitle
                        eyebrow="En images"
                        title="La vie de la commune en photos"
                        subtitle="Cliquez sur une galerie pour faire défiler ses photos."
                    />

                    <div ref={listRef} className="scroll-mt-28">
                        {galeries.total === 0 ? (
                            <p className="mt-14 text-center text-muted">
                                Les galeries seront bientôt disponibles.
                            </p>
                        ) : (
                            <>
                                <p className="mt-14 text-sm text-muted" aria-live="polite">
                                    Galeries {galeries.from} à {galeries.to} sur {galeries.total}
                                </p>

                                <motion.div
                                    key={galeries.current_page}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ staggerChildren: 0.06 }}
                                    className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                                >
                                    {galeries.data.map((g) => (
                                        <GalleryCard key={g.id} galerie={g} onOpen={setSelected} />
                                    ))}
                                </motion.div>
                            </>
                        )}
                    </div>

                    <Pagination
                        page={galeries.current_page}
                        pageCount={galeries.last_page}
                        onChange={changePage}
                    />
                </Section>

                <AnimatePresence>
                    {selected && (
                        <GalleryLightbox
                            key={selected.id}
                            galerie={selected}
                            onClose={() => setSelected(null)}
                        />
                    )}
                </AnimatePresence>
            </PublicLayout>
        </>
    );
}
