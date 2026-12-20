import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import Pagination from '@/components/Pagination';
import ProjectCard, { ProjectCardProps } from '@/components/ProjetCard';
import Section from '@/components/Section';
import { Head } from '@inertiajs/react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';


const PER_PAGE = 10;

type Project = ProjectCardProps & { id: number };

// 20 projets de démonstration (fictifs), à remplacer par les vrais
const projects: Project[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    title: `[Titre du projet ${i + 1}]`,
    description:
        '[Une courte description du projet : son objectif, sa zone et son état d’avancement.]',
    href: `/kerou/projets/${i + 1}`,
    status: i % 3 === 0 ? 'cloture' : 'en_cours',
}));

export default function Projets() {
    const [page, setPage] = useState(1);
    const listRef = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    const total = projects.length;
    const pageCount = Math.ceil(total / PER_PAGE);
    const start = (page - 1) * PER_PAGE;
    const visible = projects.slice(start, start + PER_PAGE);

    const changePage = (p: number) => {
        setPage(p);
        listRef.current?.scrollIntoView({
            behavior: reduce ? 'auto' : 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <PublicLayout>
                <Head title="Nos projets" />

                <Breadcrumb
                    title="Nos projets"
                    items={[
                        { label: 'Kérou', href: '/kerou/Projets' },
                        { label: 'Projets' },
                    ]}
                />

                <Section>
                    <div ref={listRef} className="scroll-mt-28">
                        <p className="text-sm text-muted" aria-live="polite">
                            Projets {start + 1} à {start + visible.length} sur {total}
                        </p>

                        {/* key={page} : les cartes rejouent leur animation à chaque page */}
                        <motion.div
                            key={page}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ staggerChildren: 0.07 }}
                            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {visible.map(({ id, ...project }) => (
                                <ProjectCard key={id} {...project} />
                            ))}
                        </motion.div>
                    </div>

                    <Pagination page={page} pageCount={pageCount} onChange={changePage} />
                </Section>
            </PublicLayout>
        </>
    );
}
