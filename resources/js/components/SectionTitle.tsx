import { motion } from 'motion/react';

type SectionTitleProps = {
    title: string;
    eyebrow?: string;
    subtitle?: string;
    as?: 'h1' | 'h2' | 'h3';
    align?: 'left' | 'center';
    tone?: 'dark' | 'light'; // 'light' = titre clair, pour les fonds verts ou les photos
    className?: string;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const grow = {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 0.6, ease: EASE } },
};

export default function SectionTitle({
    title,
    eyebrow,
    subtitle,
    as: Tag = 'h2',
    align = 'left',
    tone = 'dark',
    className = '',
}: SectionTitleProps) {
    const centered = align === 'center';
    const light = tone === 'light';

    return (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            transition={{ staggerChildren: 0.12 }}
            className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}
        >
            {eyebrow && (
                <motion.p
                    variants={fadeUp}
                    className={`eyebrow mb-3 font-nav ${light ? 'text-ochre-400' : 'text-ochre-700'}`}
                >
                    {eyebrow}
                </motion.p>
            )}

            <motion.div variants={fadeUp}>
                <Tag
                    className={`font-nav text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl ${
                        light ? 'text-cream' : 'text-forest-600'
                    }`}
                >
                    {title}
                </Tag>
            </motion.div>

            {/* Trait discontinu : un long, un court */}
            <span
                aria-hidden="true"
                className={`mt-4 flex w-24 items-center gap-1.5 sm:w-28 ${centered ? 'mx-auto' : ''}`}
            >
                <motion.span
                    variants={grow}
                    className="h-1 flex-[3] origin-left rounded-full bg-ochre-500"
                />
                <motion.span
                    variants={grow}
                    className="h-1 flex-1 origin-left rounded-full bg-ochre-500"
                />
            </span>

            {subtitle && (
                <motion.p
                    variants={fadeUp}
                    className={`mt-5 text-base text-pretty sm:text-lg ${
                        light ? 'text-cream/85' : 'text-muted'
                    }`}
                >
                    {subtitle}
                </motion.p>
            )}
        </motion.div>
    );
}
