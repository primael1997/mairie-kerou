import { Link } from '@inertiajs/react';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'motion/react';

export type Crumb = {
    label: string;
    href?: string; // absent sur la page courante
};

type BreadcrumbProps = {
    items: Crumb[];
    title?: string; // titre de la page (h1), optionnel
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

const crumbIn = {
    hidden: { opacity: 0, x: -8 },
    show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
};

export default function Breadcrumb({ items, title }: BreadcrumbProps) {
    return (
        <div className="relative overflow-hidden bg-linear-to-br from-forest-600 via-forest-800 to-forest-900 text-cream">
            {/* Halo décoratif, discret */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full bg-ochre-400/20 blur-3xl"
            />

            <div className="container-content relative flex min-h-10 flex-col justify-end pt-8 pb-8 sm:min-h-10 sm:pb-10">
                {title && (
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                        className="mb-5 font-nav text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
                    >
                        {title}
                    </motion.h1>
                )}

                <nav aria-label="Fil d’Ariane">
                    <motion.ol
                        initial="hidden"
                        animate="show"
                        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                        className="flex flex-wrap items-center gap-x-2 gap-y-1 font-nav font-bold text-xl"
                    >
                        <motion.li variants={crumbIn} className="flex items-center">
                            <Link
                                href="/"
                                aria-label="Accueil"
                                className="grid size-8 place-items-center rounded-full text-cream/80 transition-colors hover:bg-white/10 hover:text-ochre-400"
                            >
                                <Home aria-hidden="true" className="size-6" />
                            </Link>
                        </motion.li>

                        {items.map((item, i) => {
                            const isLast = i === items.length - 1;

                            return (
                                <motion.li
                                    key={`${item.label}-${i}`}
                                    variants={crumbIn}
                                    className="flex min-w-0 items-center gap-2"
                                >
                                    <ChevronRight
                                        aria-hidden="true"
                                        className="size-4 shrink-0 text-cream/40"
                                    />

                                    {isLast || !item.href ? (
                                        <span
                                            aria-current="page"
                                            className="relative inline-block max-w-[16rem] truncate pb-1.5 font-semibold text-cream sm:max-w-md"
                                        >
                                            {item.label}
                                            {/* Trait discontinu : un long, un court */}
                                            <span
                                                aria-hidden="true"
                                                className="absolute bottom-0 left-0 flex w-12 items-center gap-1"
                                            >
                                                <span className="h-0.5 flex-[3] rounded-full bg-ochre-400" />
                                                <span className="h-0.5 flex-1 rounded-full bg-ochre-400" />
                                            </span>
                                        </span>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className="rounded px-1 py-1.5 font-medium text-cream/80 transition-colors hover:text-ochre-400"
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </motion.li>
                            );
                        })}
                    </motion.ol>
                </nav>
            </div>
        </div>
    );
}
