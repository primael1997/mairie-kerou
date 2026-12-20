import { CalendarDays, Images } from 'lucide-react';
import { motion } from 'motion/react';
import { formatDate } from '@/lib/format';

export type Galerie = {
    id: number;
    title: string;
    date: string | null;
    images: string[];
};

type GalleryCardProps = {
    galerie: Galerie;
    onOpen: (galerie: Galerie) => void;
};

export default function GalleryCard({ galerie, onOpen }: GalleryCardProps) {
    const { title, date, images } = galerie;
    const cover = images[0];
    const day = formatDate(date?.slice(0, 10));

    return (
        <motion.article
            variants={{
                hidden: { opacity: 0, y: 24 },
                show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] },
                },
            }}
        >
            <button
                type="button"
                onClick={() => onOpen(galerie)}
                disabled={images.length === 0}
                aria-label={`Ouvrir la galerie : ${title} (${images.length} photos)`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-sand bg-white text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:border-ochre-400 hover:shadow-xl hover:shadow-ink/10 disabled:cursor-default disabled:hover:translate-y-0"
            >
                <span className="relative block aspect-16/10 w-full shrink-0 overflow-hidden bg-sand">
                    {cover && (
                        <img
                            src={cover}
                            alt=""
                            loading="lazy"
                            className="size-full object-cover transition duration-700 ease-out group-hover:scale-105"
                        />
                    )}

                    {/* Nombre de photos, en haut à droite */}
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-ink/70 px-2.5 py-1 text-xs font-semibold text-cream backdrop-blur-sm">
                        <Images aria-hidden="true" className="size-3.5" />
                        {images.length}
                    </span>
                </span>

                <span className="flex flex-1 flex-col p-5">
                    <span className="line-clamp-3 font-nav text-[15px] leading-snug font-semibold text-ink transition-colors group-hover:text-forest-600">
                        {title}
                    </span>
                    {day && (
                        <span className="mt-auto flex items-center gap-2 pt-3 text-sm text-muted">
                            <CalendarDays aria-hidden="true" className="size-4 text-ochre-700" />
                            {day}
                        </span>
                    )}
                </span>
            </button>
        </motion.article>
    );
}
