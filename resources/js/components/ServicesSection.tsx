import { Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import Section from './Section';
import SectionTitle from './SectionTitle';
import ServiceCard from './ServiceCard';
import { iconFor } from './ServiceIcone';


export type ServiceCategoryData = { slug: string; nom: string; icone: string };

export default function ServicesSection({ categories }: { categories: ServiceCategoryData[] }) {
    return (
        <Section id="services">
            <SectionTitle
                eyebrow="Au service de la population"
                title="Nos services publics"
                subtitle="Retrouvez les principaux services de la mairie et les démarches associées."
            />

            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ staggerChildren: 0.1 }}
                className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
                {categories.map((c) => (
                    <ServiceCard
                        key={c.slug}
                        title={c.nom}
                        icon={iconFor(c.icone)}
                        href={`/services/${c.slug}`}
                    />
                ))}
            </motion.div>

            <div className="mt-12 text-center">
                <Link href="/services" className="btn-primary">
                    Tous les services
                </Link>
            </div>
        </Section>
    );
}
