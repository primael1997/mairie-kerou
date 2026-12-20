import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import Reveal from '@/components/Reveal';
import Section from '@/components/Section';
import ServiceItem, { ServiceData } from '@/components/ServiceItem';
import { ServiceCategoryData } from '@/components/ServicesSection';
import { Head, Link } from '@inertiajs/react';


type Props = {
    category: ServiceCategoryData;
    services: ServiceData[];
    categories: ServiceCategoryData[];
};

export default function ServiceCategoryPage({ category, services, categories }: Props) {
    return (
        <>
            <PublicLayout>
                <Head title={category.nom} />

                <Breadcrumb
                    title={category.nom}
                    items={[{ label: 'Services', href: '/services' }, { label: category.nom }]}
                />

                <Section>
                    {/* Navigation entre catégories */}
                    <nav aria-label="Catégories de services" className="flex flex-wrap justify-center gap-2">
                        {categories.map((c) => {
                            const active = c.slug === category.slug;
                            return (
                                <Link
                                    key={c.slug}
                                    href={`/services/${c.slug}`}
                                    aria-current={active ? 'page' : undefined}
                                    className={`inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold transition duration-300 ${
                                        active
                                            ? 'border-forest-600 bg-forest-600 text-cream'
                                            : 'border-sand bg-white text-ink hover:border-forest-600'
                                    }`}
                                >
                                    {c.nom}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mx-auto mt-12 max-w-4xl">
                        <p className="mb-6 text-sm text-muted" aria-live="polite">
                            {services.length} service{services.length > 1 ? 's' : ''} dans cette catégorie
                        </p>

                        {services.length === 0 ? (
                            <p className="py-10 text-center text-muted">
                                Les services de cette catégorie seront bientôt disponibles.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {services.map((s, i) => (
                                    <Reveal key={s.id} delay={Math.min(i, 5) * 0.06}>
                                        <ServiceItem
                                            nom={s.nom}
                                            description={s.description}
                                            pieces={s.pieces}
                                            defaultOpen={i === 0}
                                        />
                                    </Reveal>
                                ))}
                            </div>
                        )}
                    </div>
                </Section>
            </PublicLayout>
        </>
    );
}
