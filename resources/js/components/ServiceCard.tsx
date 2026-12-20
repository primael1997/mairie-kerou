import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type ServiceCardProps = {
    title: string;
    icon: ReactNode;
    href?: string;
};

const variants = {
    hidden: { opacity: 0, y: 28 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const },
    },
};

const cardClass =
    'group flex h-full items-center gap-4 rounded-3xl bg-forest-600 p-4 text-cream shadow-lg shadow-forest-900/10 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-forest-900/25';

export default function ServiceCard({ title, icon, href }: ServiceCardProps) {
    const content = (
        <>
            <div
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cream/10 text-ochre-400 transition duration-300 group-hover:bg-ochre-400 group-hover:text-forest-900 [&>svg]:size-6"
            >
                {icon}
            </div>

            <h3 className="font-nav text-base leading-snug font-semibold">{title}</h3>

            {href && (
                <ArrowRight
                    aria-hidden="true"
                    className="ml-auto size-5 shrink-0 text-cream/50 transition duration-300 group-hover:translate-x-1 group-hover:text-ochre-400"
                />
            )}
        </>
    );

    return (
        <motion.div variants={variants}>
            {href ? (
                <Link href={href} className={cardClass}>
                    {content}
                </Link>
            ) : (
                <article className={cardClass}>{content}</article>
            )}
        </motion.div>
    );
}
