import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import Pagination from '@/components/Pagination';
import ProjectCard, { ProjectCardProps } from '@/components/ProjetCard';
import Section from '@/components/Section';
import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useRef } from 'react';


type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
};

export default function Projets({ projets }: { projets: Paginated<ProjectCardProps> }) {
    const listRef = useRef<HTMLDivElement>(null);

    const changePage = (page: number) =>
        router.get(
            '/kerou/projets',
            { page },
            {
                only: ['projets'],
                preserveState: true,
                preserveScroll: true,
                onSuccess: () =>
                    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
            },
        );

    return (
        <>
            <PublicLayout>

                <Head title="Nos projets" />

                <Breadcrumb
                    title="Nos projets"
                    items={[
                        { label: 'Kérou', href: '/kerou/presentation' },
                        { label: 'Projets' },
                    ]}
                />

                <Section>
                    <div ref={listRef} className="scroll-mt-28">
                        {projets.total === 0 ? (
                            <p className="py-10 text-center text-muted">
                                Les projets seront bientôt disponibles.
                            </p>
                        ) : (
                            <>
                                <p className="text-sm text-muted" aria-live="polite">
                                    Projets {projets.from} à {projets.to} sur {projets.total}
                                </p>

                                {/* key : les cartes rejouent leur animation à chaque page */}
                                <motion.div
                                    key={projets.current_page}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ staggerChildren: 0.07 }}
                                    className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                                >
                                    {projets.data.map((p) => (
                                        <ProjectCard key={p.id} {...p} />
                                    ))}
                                </motion.div>
                            </>
                        )}
                    </div>

                    <Pagination
                        page={projets.current_page}
                        pageCount={projets.last_page}
                        onChange={changePage}
                    />
                </Section>
            </PublicLayout>
        </>
    );
}
