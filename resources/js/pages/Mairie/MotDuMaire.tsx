import Breadcrumb from '@/components/Breadcrumb';
import CabinetSection from '@/components/CabinetSection';
import PublicLayout from '@/components/layouts/PublicLayout';
import MaireCard from '@/components/MaireCard';
import MaireMessage from '@/components/MaireMessage';
import { Member } from '@/components/MemberCard';
import Reveal from '@/components/Reveal';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import { Head } from '@inertiajs/react';

type Props = {
    members: Member[];
};

const maire = {
    photo: '/images/mairie/maire.jpg',
    name: '[Prénom et nom du maire]',
    role: 'Maire de Kérou',
    mandate: '[Années du mandat]',
    phone: '+229 00 00 00 00',
    email: 'maire@exemple.bj',
};

const message = {
    paragraphs: [
        '[Premier paragraphe : un mot d’accueil aux visiteurs du site et aux habitants de la commune.]',
        '[Deuxième paragraphe : la vision et les priorités de l’équipe municipale pour Kérou.]',
        '[Troisième paragraphe : un appel à la participation des citoyens et un message de remerciement.]',
    ],
    signature: '[Prénom et nom du maire], Maire de Kérou',
};

export default function MotDuMaire({ members }: Props) {
    return (
        <>
            <PublicLayout>

                <Head title="Mot du maire" />

                <Breadcrumb
                    title="Mot du maire"
                    items={[
                        { label: 'La Mairie', href: '/mairie/mot-du-maire' },
                        { label: 'Mot du maire' },
                    ]}
                />

                <Section>
                    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-10">
                        {/* Gauche : reste visible pendant la lecture sur grand écran */}
                        <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none">
                            <MaireCard {...maire} />
                        </Reveal>

                        {/* Droite */}
                        <Reveal delay={0.15}>
                            <MaireMessage {...message} />
                        </Reveal>
                    </div>
                </Section>

                <CabinetSection members={members} />

            </PublicLayout>
        </>
    );
}
