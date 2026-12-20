import { motion } from 'motion/react';
import { excerpt } from '@/lib/text';

export type PartnerCardProps = {
    name: string;
    content: string | null;
    logo: string | null;
};

export default function PartnerCard({ name, content, logo }: PartnerCardProps) {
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
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-ochre-400 hover:shadow-xl hover:shadow-ink/10"
        >
            {/* Haut : le logo */}
            <div className="grid h-44 place-items-center border-b border-sand bg-cream/60 p-8">
                {logo ? (
                    <img
                        src={logo}
                        alt={`Logo : ${name}`}
                        loading="lazy"
                        className="max-h-24 w-auto max-w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <span
                        aria-hidden="true"
                        className="grid size-20 place-items-center rounded-2xl bg-forest-600 font-nav text-3xl font-bold text-cream"
                    >
                        {name.charAt(0).toUpperCase()}
                    </span>
                )}
            </div>

            {/* Bas : le nom et la description */}
            <div className="flex flex-1 flex-col p-6">
                <h3 className="line-clamp-2 font-nav text-lg leading-snug font-bold text-ink">
                    {name}
                </h3>

                <span aria-hidden="true" className="mt-3 flex w-10 items-center gap-1">
                    <span className="h-0.5 flex-[3] rounded-full bg-ochre-500" />
                    <span className="h-0.5 flex-1 rounded-full bg-ochre-500" />
                </span>

                <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-muted">
                    {excerpt(content, 240) || 'Description bientôt disponible.'}
                </p>
            </div>
        </motion.article>
    );
}
