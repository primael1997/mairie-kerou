import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PanInfo } from 'motion/react';
import { formatDate } from '@/lib/format';
import { Galerie } from './GalleryCard';

type GalleryLightboxProps = {
    galerie: Galerie;
    onClose: () => void;
};

const arrow =
    'absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-md transition hover:bg-white sm:size-12';

export default function GalleryLightbox({ galerie, onClose }: GalleryLightboxProps) {
    const { title, date, images } = galerie;
    const reduce = useReducedMotion();
    const count = images.length;

    const [index, setIndex] = useState(0);
    const direction = useRef(1);
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const go = useCallback(
        (to: number) => {
            direction.current = to > index ? 1 : -1;
            setIndex((to + count) % count);
        },
        [index, count],
    );
    const next = () => {
        direction.current = 1;
        setIndex((i) => (i + 1) % count);
    };
    const prev = () => {
        direction.current = -1;
        setIndex((i) => (i - 1 + count) % count);
    };

    // Clavier : flèches, Échap, et focus gardé dans la fenêtre
    useEffect(() => {
        const opener = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();
        document.body.style.overflow = 'hidden';

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            else if (e.key === 'ArrowRight') next();
            else if (e.key === 'ArrowLeft') prev();
            else if (e.key === 'Tab' && dialogRef.current) {
                const items = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])');
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
            opener?.focus(); // rend le focus à la carte qui a ouvert la fenêtre
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // La miniature active reste visible dans la bande
    useEffect(() => {
        thumbRefs.current[index]?.scrollIntoView({
            behavior: reduce ? 'auto' : 'smooth',
            inline: 'center',
            block: 'nearest',
        });
    }, [index, reduce]);

    // Précharge les images voisines
    useEffect(() => {
        [index + 1, index - 1].forEach((i) => {
            const src = images[(i + count) % count];
            if (src) new Image().src = src;
        });
    }, [index, images, count]);

    const onDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.x < -60) next();
        else if (info.offset.x > 60) prev();
    };

    const day = formatDate(date?.slice(0, 10));

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/80 p-0 sm:p-6"
        >
            <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                className="flex h-full max-h-[100svh] w-full max-w-4xl flex-col overflow-hidden bg-white sm:h-auto sm:max-h-[94svh] sm:rounded-2xl"
            >
                {/* En-tête : titre, date, fermer */}
                <header className="flex items-start justify-between gap-4 border-b border-sand p-4 sm:px-6">
                    <h2 className="line-clamp-2 font-nav text-base leading-snug font-semibold text-ink sm:text-lg">
                        {title}
                    </h2>
                    <div className="flex shrink-0 items-center gap-3">
                        {day && <span className="hidden text-sm text-muted sm:block">{day}</span>}
                        <button
                            ref={closeRef}
                            type="button"
                            onClick={onClose}
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-sand/70 px-4 text-sm font-medium text-ink transition hover:bg-sand"
                        >
                            <X aria-hidden="true" className="size-4" />
                            Fermer
                        </button>
                    </div>
                </header>

                {/* Image principale */}
                <div className="relative min-h-0 flex-1 bg-ink/5">
                    <div className="relative mx-auto aspect-4/3 max-h-[62svh] w-full overflow-hidden sm:aspect-3/2">
                        <AnimatePresence initial={false} custom={direction.current} mode="popLayout">
                            <motion.img
                                key={index}
                                src={images[index]}
                                alt={`${title} : photo ${index + 1} sur ${count}`}
                                custom={direction.current}
                                variants={{
                                    enter: (d: number) => ({ x: reduce ? 0 : d * 60, opacity: 0 }),
                                    center: { x: 0, opacity: 1 },
                                    exit: (d: number) => ({ x: reduce ? 0 : d * -60, opacity: 0 }),
                                }}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                                drag={count > 1 ? 'x' : false}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.2}
                                onDragEnd={onDragEnd}
                                className="absolute inset-0 size-full cursor-grab object-contain active:cursor-grabbing"
                            />
                        </AnimatePresence>
                    </div>

                    {count > 1 && (
                        <>
                            <button type="button" onClick={prev} aria-label="Photo précédente" className={`${arrow} left-3`}>
                                <ChevronLeft aria-hidden="true" className="size-6" />
                            </button>
                            <button type="button" onClick={next} aria-label="Photo suivante" className={`${arrow} right-3`}>
                                <ChevronRight aria-hidden="true" className="size-6" />
                            </button>
                        </>
                    )}

                    <p
                        aria-live="polite"
                        className="absolute bottom-3 left-3 rounded-md bg-ink/70 px-2.5 py-1 text-xs font-semibold text-cream tabular-nums"
                    >
                        {index + 1} / {count}
                    </p>
                </div>

                {/* Miniatures */}
                {count > 1 && (
                    <div className="border-t border-sand bg-white p-3" data-lenis-prevent>
                        <ul className="flex gap-2 overflow-x-auto pb-1">
                            {images.map((src, i) => (
                                <li key={src + i} className="shrink-0">
                                    <button
                                        ref={(el) => {
                                            thumbRefs.current[i] = el;
                                        }}
                                        type="button"
                                        onClick={() => go(i)}
                                        aria-label={`Afficher la photo ${i + 1}`}
                                        aria-current={i === index}
                                        className={`block h-16 w-24 overflow-hidden rounded-md border-2 transition sm:h-[4.5rem] sm:w-28 ${
                                            i === index
                                                ? 'border-forest-600'
                                                : 'border-transparent opacity-70 hover:opacity-100'
                                        }`}
                                    >
                                        <img src={src} alt="" loading="lazy" className="size-full object-cover" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
}
