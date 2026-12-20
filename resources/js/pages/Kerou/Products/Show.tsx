import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { excerpt } from '@/lib/text';
import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import NewsCard from '@/components/NewsCard';

type Product = {
    id: number;
    title: string;
    slug: string;
    content: string | null;
    photo: string | null;
};

type Props = {
    product: Product;
    autres?: Product[];
};

export default function ProduitShow({ product, autres = [] }: Props) {
    return (
        <PublicLayout>
            <Head title={product.title} />

            <Breadcrumb
                title={product.title}
                items={[
                    { label: 'Kérou', href: '/kerou/presentation' },
                    { label: 'Produits du terroir', href: '/kerou/produits-du-terroir' },
                    { label: product.title },
                ]}
            />

            <Section>
                <Link
                    href="/kerou/produits-du-terroir"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-forest-600 transition-colors hover:text-ochre-700"
                >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                    Retour aux produits
                </Link>

                <Reveal className="mx-auto max-w-4xl">
                    <article className="overflow-hidden rounded-3xl border border-sand bg-white shadow-sm">
                        {product.photo && (
                            <img
                                src={product.photo}
                                alt={product.title}
                                className="aspect-16/9 w-full object-cover"
                            />
                        )}

                        <div className="p-7 sm:p-10 lg:p-12">
                            <h2 className="font-nav text-2xl font-bold text-ink sm:text-3xl">
                                {product.title}
                            </h2>

                            <span aria-hidden="true" className="mt-4 flex w-16 items-center gap-1.5">
                                <span className="h-1 flex-3 rounded-full bg-ochre-500" />
                                <span className="h-1 flex-1 rounded-full bg-ochre-500" />
                            </span>

                            <div className="mt-8 text-lg leading-relaxed whitespace-pre-line text-muted">
                                {product.content ?? 'Description bientôt disponible.'}
                            </div>
                        </div>
                    </article>
                </Reveal>
            </Section>

            {autres.length > 0 && (
                <Section className="bg-forest-900">
                    <SectionTitle title="D’autres produits du terroir" tone="light" />

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ staggerChildren: 0.1 }}
                        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {autres.map((p) => {
                            const resume = excerpt(p.content) ?? 'Description bientôt disponible.';

                            return (
                                <NewsCard
                                    key={p.id}
                                    photo={p.photo}
                                    title={p.title}
                                    slug={p.slug}
                                    excerpt={resume}
                                    content={resume}
                                    href={`/kerou/produits-du-terroir/${p.slug}`}
                                />
                            );
                        })}
                    </motion.div>
                </Section>
            )}
        </PublicLayout>
    );
}
