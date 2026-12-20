import { Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import ProjectCard, { ProjectCardProps } from '@/components/ProjetCard';
import Section from './Section';
import SectionTitle from './SectionTitle';

export default function ProjectsSection({ projets = [] }: { projets: ProjectCardProps[] }) {
    return (
        <Section>
            <SectionTitle
                eyebrow="Développement local"
                title="Nos projets"
                subtitle="Les réalisations et chantiers qui construisent l’avenir de la commune."
            />

            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ staggerChildren: 0.12 }}
                className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
                {projets.map((p) => (
                    <ProjectCard key={p.id} {...p} />
                ))}
            </motion.div>

            <div className="mt-12 text-center">
                <Link href="/kerou/projets" className="btn-primary">
                    Tous les projets
                </Link>
            </div>
        </Section>
    );
}
