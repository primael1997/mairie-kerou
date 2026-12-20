import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import MemberCard from '@/components/MemberCard';
import Reveal from '@/components/Reveal';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import { Head } from '@inertiajs/react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';


type Agent = {
    nom: string;
    prenom: string;
    photo: string | null; // chemin de l'image, ex. '/images/mairie/se.jpg'
    fonction: string;
};

// Données fictives : à remplacer par les vraies informations
const secretaire: Agent = {
    nom: '[NOM]',
    prenom: '[Prénom]',
    photo: null,
    fonction: 'Secrétaire exécutif',
};

const attributions: string[] = [
    '[Attribution 1 du Secrétariat exécutif]',
    '[Attribution 2 du Secrétariat exécutif]',
    '[Attribution 3 du Secrétariat exécutif]',
    '[Attribution 4 du Secrétariat exécutif]',
    '[Attribution 5 du Secrétariat exécutif]',
];

const directions: Agent[] = Array.from({ length: 8 }, (_, i) => ({
    nom: '[NOM]',
    prenom: '[Prénom]',
    photo: null,
    fonction: `[Directeur ${i + 1}]`,
}));

const toCard = (a: Agent) => ({
    nom: a.nom,
    prenom: a.prenom,
    photo: a.photo,
    fonction_label: a.fonction,
});

export default function SecretariatExecutif() {
    return (
        <>
            <PublicLayout>
                <Head title="Secrétariat exécutif" />

                <Breadcrumb
                    title="Secrétariat exécutif"
                    items={[
                        { label: 'La Mairie', href: '/mairie/mot-du-maire' },
                        { label: 'Secrétariat exécutif' },
                    ]}
                />

                {/* Haut : le secrétaire exécutif à gauche, ses attributions à droite */}
                <Section>
                    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            className="mx-auto w-full max-w-xs lg:max-w-none"
                        >
                            <MemberCard {...toCard(secretaire)} />
                        </motion.div>

                        <Reveal delay={0.15}>
                            <article className="rounded-3xl border border-sand bg-white p-7 shadow-sm sm:p-10">
                                <h2 className="font-nav text-2xl font-bold text-ink sm:text-3xl">
                                    Attributions du Secrétariat exécutif
                                </h2>

                                <span aria-hidden="true" className="mt-4 flex w-16 items-center gap-1.5">
                                    <span className="h-1 flex-[3] rounded-full bg-ochre-500" />
                                    <span className="h-1 flex-1 rounded-full bg-ochre-500" />
                                </span>

                                <ul className="mt-8 space-y-4">
                                    {attributions.map((a, i) => (
                                        <li key={i} className="flex gap-4 text-lg leading-relaxed text-muted">
                                            <span
                                                aria-hidden="true"
                                                className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-forest-600 text-cream"
                                            >
                                                <Check className="size-3.5" strokeWidth={3} />
                                            </span>
                                            {a}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </Reveal>
                    </div>
                </Section>

                {/* Bas : les 8 directions, 4 par ligne */}
                <Section className="bg-white">
                    <SectionTitle
                        eyebrow="Services de la mairie"
                        title="Les directions"
                        subtitle="Les responsables des directions placées sous l’autorité du Secrétariat exécutif."
                    />

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ staggerChildren: 0.08 }}
                        className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8"
                    >
                        {directions.map((d, i) => (
                            <MemberCard key={`${d.fonction}-${i}`} {...toCard(d)} />
                        ))}
                    </motion.div>
                </Section>
            </PublicLayout>
        </>
    );
}
