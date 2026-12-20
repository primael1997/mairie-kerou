import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import NewsCard, { NewsCardProps } from '@/components/NewsCard';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';


type Product = NewsCardProps & { id: number };

const excerpt =
    '[Une courte description du produit : son origine, sa production et ses usages.]';

// Trois produits cités dans la présentation de la commune, les autres sont des espaces réservés
const products: Product[] = [
    { id: 1, title: 'Le coton', image: '/front/images/produits/coton.jpeg', excerpt, href: '/kerou/produits-du-terroir/coton' },
    { id: 2, title: 'Le karité', image: '/front/images/produits/karite.jpeg', excerpt, href: '/kerou/produits-du-terroir/karite' },
    { id: 3, title: 'Le néré', image: '/front/images/produits/nere.jpeg', excerpt, href: '/kerou/produits-du-terroir/nere' },
    { id: 4, title: '[Nom du produit]', image: '/images/products/produit-4.jpg', excerpt, href: '/kerou/produits-du-terroir/4' },
    { id: 5, title: '[Nom du produit]', image: '/images/products/produit-5.jpg', excerpt, href: '/kerou/produits-du-terroir/5' },
    { id: 6, title: '[Nom du produit]', image: '/images/products/produit-6.jpg', excerpt, href: '/kerou/produits-du-terroir/6' },
];

export default function ProduitsDuTerroir() {
    return (
        <>
            <PublicLayout>

                <Head title="Produits du terroir" />

                <Breadcrumb
                    title="Produits du terroir"
                    items={[
                        { label: 'Kérou', href: '/kerou/presentation' },
                        { label: 'Produits du terroir' },
                    ]}
                />

                <Section>
                    <SectionTitle
                        eyebrow="Richesses locales"
                        title="Ce que produit notre terre"
                        subtitle="Les produits qui font la réputation agricole de Kérou."
                        tone="dark"
                    />

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ staggerChildren: 0.12 }}
                        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {products.map(({ id, ...product }) => (
                            <NewsCard key={id} {...product} />
                        ))}
                    </motion.div>
                </Section>

            </PublicLayout>
        </>
    );
}
