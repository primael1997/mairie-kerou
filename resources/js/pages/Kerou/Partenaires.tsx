import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import PartnerCard, { PartnerCardProps } from '@/components/PartnerCard';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import Tabs from '@/components/Tab';
import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';


type Partenaire = PartnerCardProps & { id: number; type: string };

const TYPES = [
    { type: 'cooperation', label: 'Coopérations décentralisées' },
    { type: 'ong', label: 'ONG' },
    { type: 'programme', label: 'Programmes' },
];

function PartnerGrid({ partenaires }: { partenaires: Partenaire[] }) {

    if (partenaires.length === 0) {
        return (
            <p className="py-10 text-center text-muted">
                Aucun partenaire à afficher pour le moment.
            </p>
        );
    }

    return (
        <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.08 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
            {partenaires.map(({ id, name, content, logo }) => (
                <PartnerCard key={id} name={name} content={content} logo={logo} />
            ))}
        </motion.div>
    );
}

export default function Partenaires({ partenaires = [] }: { partenaires: Partenaire[] }) {
    console.log('Types disponibles :', partenaires.map(p => p.type));
console.log('Types des onglets :', TYPES.map(t => t.type));
    return (
        <>
            <PublicLayout>
                <Head title="Nos partenaires" />

                <Breadcrumb
                    title="Nos partenaires"
                    items={[
                        { label: 'Kérou', href: '/kerou/presentation' },
                        { label: 'Nos partenaires' },
                    ]}
                />

                <Section>
                    <SectionTitle
                        eyebrow="Ils nous accompagnent"
                        title="Un développement construit ensemble"
                        subtitle="Coopérations, organisations et programmes qui soutiennent les projets de la commune."
                    />

                    <div className="mt-14">
                        <Tabs
                            label="Types de partenaires"
                            tabs={TYPES.map(({ type, label }) => {
                                const list = partenaires.filter((p) => p.type === type);
                                return {
                                    id: type,
                                    label,
                                    count: list.length,
                                    content: <PartnerGrid partenaires={list} />,
                                };
                            })}
                        />
                    </div>
                </Section>

            </PublicLayout>
        </>
    );
}
