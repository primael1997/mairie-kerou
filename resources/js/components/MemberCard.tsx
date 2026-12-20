import { motion } from 'motion/react';

export type MemberCardProps  = {
    nom: string;
    prenom: string;
    photo: string | null;
    fonction_label: string;
};

export type Member = MemberCardProps & {
    id: number;
    fonction: string;
    niveau: number;
};


export default function MemberCard({ nom, prenom, photo, fonction_label }: MemberCardProps) {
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
            className="group text-center"
        >
            <div className="relative aspect-square">
                {/* Cadre extérieur fin : il s'écarte légèrement au survol */}
                <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[1.75rem] border border-forest-600 transition-all duration-500 group-hover:-inset-1.5"
                />
                {/* Cadre intérieur épais */}
                <span
                    aria-hidden="true"
                    className="absolute inset-2 rounded-2xl border-[5px] border-forest-600"
                />
                {/* Photo */}
                <div className="absolute inset-[13px] overflow-hidden rounded-xl bg-sand/60">
                    {photo ? (
                        <img
                            src={photo}
                            alt={`${prenom} ${nom}`}
                            loading="lazy"
                            className="size-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                        />
                    ) : (
                        <span
                            aria-hidden="true"
                            className="grid size-full place-items-center font-nav text-5xl font-bold text-forest-600/40"
                        >
                            {nom[0]}
                            {prenom[0]}
                        </span>
                    )}
                </div>
            </div>

            <h3 className="mt-5 font-nav text-base leading-snug font-bold text-ink sm:text-lg">

                <span className="uppercase">{nom}</span> {prenom}
            </h3>
            <p className="mt-1 font-nav text-sm font-light tracking-wide text-muted uppercase">
                {fonction_label}
            </p>
        </motion.article>
    );
}
