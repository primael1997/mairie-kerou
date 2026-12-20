import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { motion } from 'motion/react';

export type NewsCardProps = {
    photo?: string | null;
    title: string;
    slug?: string;
    excerpt?: string;
    content: string;
    href: string;
    category?: string; // badge en bas à droite de l'image
    date?: string;
};

export default function NewsCard({
    photo,
    title,
    excerpt,
    content,
    href,
    category,
    date,
}: NewsCardProps) {
    return (
        <motion.article
            variants={{
                hidden: { opacity: 0, y: 28 },
                show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
                },
            }}
            className="group flex h-full flex-col overflow-hidden rounded-3xl bg-cream text-ink shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40"
        >
            <div className="relative aspect-16/10 shrink-0 overflow-hidden bg-sand">
                {photo ? (
                    <img
                        src={photo}
                        alt={title}
                        loading="lazy"
                        className="size-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                ) : (
                    <span
                        aria-hidden="true"
                        className="grid size-full place-items-center font-nav text-4xl font-bold text-forest-600/30"
                    >
                        Kérou
                    </span>
                )}
                {category && (
                    <span className="absolute right-3 bottom-3 rounded-full bg-ochre-400 px-3 py-1 text-xs font-semibold text-ink">
                        {category}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                {date && (
                    <p className="mb-3 flex items-center gap-2 text-sm text-muted">
                        <CalendarDays aria-hidden="true" className="size-4 text-ochre-700" />
                        <time>{date}</time>
                    </p>
                )}

                <h3 className="line-clamp-2 font-nav text-lg leading-snug font-bold text-ink">
                    {title}
                </h3>

                <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">
                    {excerpt ?? content}
                </p>

                <Link
                    href={href}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-forest-600 transition-colors hover:text-ochre-700"
                >
                    Lire plus
                    <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                </Link>
            </div>
        </motion.article>
    );
}
