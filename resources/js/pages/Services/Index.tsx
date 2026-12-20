import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import ServiceCard from '@/components/ServiceCard';
import { iconFor } from '@/components/ServiceIcone';
import { ServiceCategoryData } from '@/components/ServicesSection';
import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';


export default function Services({ categories }: { categories: ServiceCategoryData[] }) {
    return (
        <>
            <PublicLayout>
                <Head title="Nos services" />

                <Breadcrumb title="Nos services" items={[{ label: 'Services' }]} />

                <Section>
                    <SectionTitle
                        eyebrow="Au service de la population"
                        title="Choisissez une catégorie"
                        subtitle="Découvrez les services de la mairie, leur description et les pièces à fournir."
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
                </Section>
            </PublicLayout>
        </>
    );
}
