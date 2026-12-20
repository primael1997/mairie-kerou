import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import MemberCard from '@/components/MemberCard';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';


type AncienMaire = {
    id: number;
    nom: string;
    prenom: string;
    photo: string | null;
    mandat: string; // ex. « 2015 – 2020 »
};

export default function AncienMaire({ maires }: { maires: AncienMaire[] }) {
    return (
        <>
            <PublicLayout>

                <Head title="Anciens maires" />

                <Breadcrumb
                    title="Anciens maires"
                    items={[
                        { label: 'La Mairie', href: '/mairie/mot-du-maire' },
                        { label: 'Anciens maires' },
                    ]}
                />

                <Section>
                    <SectionTitle
                        eyebrow="Mémoire de la commune"
                        title="Ceux qui ont dirigé Kérou"
                        subtitle="Les maires qui se sont succédé à la tête de la commune."
                    />

                    {maires.length === 0 ? (
                        <p className="mt-14 text-center text-muted">
                            La liste des anciens maires sera bientôt disponible.
                        </p>
                    ) : (
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ staggerChildren: 0.1 }}
                            className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8"
                        >
                            {maires.map((m) => (
                                <MemberCard
                                    key={m.id}
                                    nom={m.nom}
                                    prenom={m.prenom}
                                    photo={m.photo}
                                    fonction_label={m.mandat}
                                />
                            ))}
                        </motion.div>
                    )}
                </Section>

            </PublicLayout>
        </>
    );
}
