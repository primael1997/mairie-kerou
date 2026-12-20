import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useRef } from 'react';
import { excerpt } from '@/lib/text';
import type { Paginated } from '@/types/pagination';
import Breadcrumb from '@/components/Breadcrumb';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import NewsCard from '@/components/NewsCard';
import Pagination from '@/components/Pagination';
import PublicLayout from '@/components/layouts/PublicLayout';

type Product = {
    id: number;
    title: string;
    slug: string;
    content: string | null;
    photo?: string | null;
};

export default function productsDuTerroir({ products }: { products: Paginated<Product> }) {
    console.log(products);

    const listRef = useRef<HTMLDivElement>(null);

    const changePage = (page: number) =>
        router.get(
            '/kerou/products-du-terroir',
            { page },
            {
                only: ['products'],
                preserveState: true,
                preserveScroll: true,
                onSuccess: () =>
                    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
            },
        );


    return (
        <>
            <PublicLayout>
                <Head title="products du terroir" />

                <Breadcrumb
                    title="products du terroir"
                    items={[
                        { label: 'Kérou', href: '/kerou/presentation' },
                        { label: 'products du terroir' },
                    ]}
                />

                <Section className="bg-forest-900">
                    <SectionTitle
                        eyebrow="Richesses locales"
                        title="Ce que Product notre terre"
                        subtitle="Les products qui font la réputation agricole de Kérou."
                        tone="dark"
                    />

                    <div ref={listRef} className="scroll-mt-28">
                        {products.total === 0 ? (
                            <p className="mt-14 text-center text-cream/80">
                                Les products du terroir seront bientôt disponibles.
                            </p>
                        ) : (
                            <motion.div
                                key={products.current_page}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ staggerChildren: 0.1 }}
                                className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                            >
                                {products.data.map((p) => (
                                    <NewsCard
                                        key={p.id}
                                        photo={p.photo}
                                        title={p.title}
                                        content={excerpt(p.content)}
                                        href={`/kerou/produits-du-terroir/${p.slug}`}
                                    />
                                ))}
                            </motion.div>
                        )}
                    </div>

                    <Pagination
                        page={products.current_page}
                        pageCount={products.last_page}
                        onChange={changePage}
                    />
                </Section>
            </PublicLayout>
        </>
    );
}
