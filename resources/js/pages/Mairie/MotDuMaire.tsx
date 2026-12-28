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
    maire: Maire;
};

type Maire = {
    nom: string;
    prenom: string;
    photo: string | null;
    phone: string | null;
    email: string | null;
    message: string;
};


export default function MotDuMaire({ members,maire }: Props) {

    const fullName = `${maire.prenom} ${maire.nom}`;

    // Un paragraphe par bloc séparé par une ligne vide
    const paragraphs = maire.message
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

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
                    <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none">
                        <MaireCard
                            photo={maire.photo}
                            name={fullName}
                            role="Maire de Kérou"
                            phone={maire.phone ?? undefined}
                            email={maire.email ?? undefined}
                        />
                    </Reveal>

                    <Reveal delay={0.15}>
                        <MaireMessage
                            paragraphs={paragraphs}
                            signature={`${fullName}, Maire de Kérou`}
                        />
                    </Reveal>
                </div>
            </Section>

                <CabinetSection members={members} />

            </PublicLayout>
        </>
    );
}
