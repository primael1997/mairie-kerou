import { Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import NewsCard, { NewsCardProps } from './NewsCard';
import Section from './Section';
import SectionTitle from './SectionTitle';

export type NewsItem = NewsCardProps & {
    id: number | string;
};

export default function NewsSection({ posts = [] }: { posts: NewsItem[] }) {
    return (
        <Section className="bg-forest-900">
            <SectionTitle
                eyebrow="A la Une"
                title="Actualités"
            />

            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ staggerChildren: 0.12 }}
                className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
                {posts.map(({ id, ...post }) => (
                    <NewsCard key={id} {...post} />
                ))}
            </motion.div>

            <div className="mt-12 text-center">
                <Link href="/publications/actualites" className="btn-primary">
                    Toutes les actualités
                </Link>
            </div>
        </Section>
    );
}
