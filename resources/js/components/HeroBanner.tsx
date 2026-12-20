import { Link } from '@inertiajs/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

export type NewsItem = {
    id: number | string;
    title: string;
    date: string;
    category: string;
    href: string;
};

type Props = {
    image: string;
    news: NewsItem[];
    duration?: number; // durée d'affichage d'une actualité (ms)
    position?: string; // cadrage de l'image, ex. 'center 30%'
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

/* ---------- Texte qui apparaît mot par mot ---------- */
function WordReveal({
    text,
    delay = 0,
    step = 0.09,
    className,
}: {
    text: string;
    delay?: number;
    step?: number;
    className?: string;
}) {
    const reduce = useReducedMotion();
    const words = text.split(' ');

    return (
        <span className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {words.map((word, i) => (
                    <span key={i}>
                        <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                            <motion.span
                                className="inline-block"
                                initial={reduce ? false : { y: '110%', opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{
                                    duration: 0.7,
                                    delay: delay + i * step,
                                    ease: EASE,
                                }}
                            >
                                {word}
                            </motion.span>
                        </span>{' '}
                    </span>
                ))}
            </span>
        </span>
    );
}

/* ---------- Le soleil (haut à droite) ---------- */
function Sun() {
    const reduce = useReducedMotion();

    return (
        <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            className="pointer-events-none absolute top-24 right-[6%] sm:top-28"
        >
            <motion.div
                animate={reduce ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="relative size-24 sm:size-36 lg:size-48"
            >
                {/* halo */}
                <div className="absolute -inset-10 rounded-full bg-[#f3d9a8]/30 blur-3xl" />

                {/* rayons qui tournent lentement */}
                <motion.svg
                    viewBox="0 0 200 200"
                    className="absolute inset-0 size-full"
                    animate={reduce ? undefined : { rotate: 360 }}
                    transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
                >
                    {Array.from({ length: 16 }).map((_, i) => (
                        <line
                            key={i}
                            x1="100"
                            y1="6"
                            x2="100"
                            y2={i % 2 === 0 ? 24 : 16}
                            stroke="#f3d9a8"
                            strokeOpacity="0.75"
                            strokeWidth="3"
                            strokeLinecap="round"
                            transform={`rotate(${i * 22.5} 100 100)`}
                        />
                    ))}
                </motion.svg>

                {/* disque */}
                <div className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff3d6,#f3d9a8_60%,#e9b07c)] shadow-[0_0_70px_20px_rgba(243,217,168,0.45)]" />
            </motion.div>
        </motion.div>
    );
}

function Icon({ d }: { d: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d={d} />
        </svg>
    );
}

export default function HeroBanner({
    image,
    news,
    duration = 6000,
    position = 'center',
}: Props) {
    const [index, setIndex] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [manualPause, setManualPause] = useState(false);

    const elapsed = useRef(0);
    const bar = useRef<HTMLDivElement>(null);

    const count = news.length;
    const current = news[index];
    const paused = hovered || manualPause;

    const go = useCallback(
        (dir: number) => {
            elapsed.current = 0;
            if (bar.current) bar.current.style.width = '0%';
            setIndex((i) => (i + dir + count) % count);
        },
        [count],
    );

    // Défilement automatique (indépendant des préférences d'animation)
    useEffect(() => {
        if (count < 2 || paused) return;

        let raf = 0;
        let last = performance.now();

        const tick = (now: number) => {
            elapsed.current += Math.min(now - last, 100);
            last = now;

            if (elapsed.current >= duration) {
                elapsed.current = 0;
                if (bar.current) bar.current.style.width = '0%';
                setIndex((i) => (i + 1) % count);
            } else if (bar.current) {
                bar.current.style.width = `${(elapsed.current / duration) * 100}%`;
            }
            raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [paused, count, duration]);

    const iconBtn =
        'grid size-10 place-items-center rounded-full border border-cream/30 text-cream transition hover:bg-cream/15 sm:size-11';

    return (
        <section className="relative flex h-svh flex-col overflow-hidden bg-forest-900 text-cream">
            {/* Image : un léger "zoom arrière" à l'arrivée, puis elle reste entière */}
            <motion.img
                src="/front/images/hero.webp"
                alt=""
                fetchPriority="high"
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.4, ease: EASE }}
                className="absolute inset-0 size-full object-cover"
                style={{ objectPosition: position }}
            />
            {/* Voile léger au milieu, plus marqué en haut et en bas */}
            <div className="absolute inset-0 bg-linear-to-b from-ink/45 via-ink/5 to-ink/70" />

            <Sun />

            <div className="container-site relative z-10 flex min-h-0 flex-1 flex-col pt-24 pb-4 sm:pb-8">
                {/* Message d'accueil */}
                <div className="flex min-h-0 flex-1 items-center">
                    <div className="max-w-2xl">
                        <p className="eyebrow animate-fade-up text-ochre-400 [animation-delay:.1s]">
                            Commune de Kérou · Atacora
                        </p>

                        <h1 className="mt-3 text-[clamp(2rem,min(7vw,7.5svh),4.25rem)] leading-[1.05]">
                            <WordReveal text="Bienvenue dans la cité des KPABLY YAKO YERE" delay={0.25} />
                        </h1>

                        <p className="mt-4 hidden max-w-xl text-lg text-cream/90 sm:block">
                            <WordReveal
                                text="(Carrefour des départements de l'Atacora, Borgou et de l'Alibori)"
                                delay={1.1}
                                step={0.04}
                            />
                        </p>

                        <div className="mt-6 flex animate-fade-up flex-wrap gap-3 [animation-delay:1.7s]">
                            <Link href="/contact" className="btn-light">
                                Faire une démarche
                            </Link>
                            <Link href="/kerou/presentation" className="btn-ghost">
                                Découvrir Kérou
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Carte des actualités */}
                {current && (
                    <div
                        role="region"
                        aria-roledescription="carousel"
                        aria-label="Dernières actualités"
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        className="mx-auto mt-4 w-full max-w-4xl shrink-0 animate-fade-up overflow-hidden rounded-2xl border border-cream/20 bg-cream/10 shadow-2xl shadow-ink/30 backdrop-blur-xl [animation-delay:2s]"
                    >
                        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-8 sm:p-6">
                            <div className="flex shrink-0 items-baseline gap-3 sm:block">
                                <p className="eyebrow text-ochre-400">À la une</p>
                                <p className="text-sm tabular-nums text-cream/70 sm:mt-1">
                                    {String(index + 1).padStart(2, '0')} /{' '}
                                    {String(count).padStart(2, '0')}
                                </p>
                            </div>

                            <div
                                aria-live={paused ? 'polite' : 'off'}
                                className="min-h-[4.25rem] flex-1 sm:border-l sm:border-cream/20 sm:pl-8"
                            >
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={current.id}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -12 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p className="text-sm text-cream/75">
                                            {current.date} · {current.category}
                                        </p>
                                        <Link
                                            href={current.href}
                                            className="mt-1 line-clamp-2 block font-display text-lg leading-snug hover:underline sm:text-2xl"
                                        >
                                            {current.title}
                                        </Link>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {count > 1 && (
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => go(-1)}
                                        aria-label="Actualité précédente"
                                        className={iconBtn}
                                    >
                                        <Icon d="m12 5-5 5 5 5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setManualPause((v) => !v)}
                                        aria-label={
                                            manualPause
                                                ? 'Relancer le défilement'
                                                : 'Mettre le défilement en pause'
                                        }
                                        className={iconBtn}
                                    >
                                        <Icon d={manualPause ? 'M7 4.5v11l9-5.5z' : 'M7 4.5v11M13 4.5v11'} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => go(1)}
                                        aria-label="Actualité suivante"
                                        className={iconBtn}
                                    >
                                        <Icon d="m8 5 5 5-5 5" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {count > 1 && (
                            <div className="h-0.5 bg-cream/15" aria-hidden="true">
                                <div ref={bar} className="h-full w-0 bg-ochre-400" />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
