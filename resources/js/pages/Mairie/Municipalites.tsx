import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import MembersByLevel from '@/components/MemberByLevel';
import { Member } from '@/components/MemberCard';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import Tabs from '@/components/Tab';
import { Head } from '@inertiajs/react';
import { Landmark, MapPin, ShieldCheck, Users } from 'lucide-react';
import type { ReactNode } from 'react';


type TabData = { id: string; label: string; members: Member[] };

const icons: Record<string, ReactNode> = {
    'conseil-communal': <Landmark />,
    'conseil-supervision': <ShieldCheck />,
    chef_arrondissement: <MapPin />,
    conseiller: <Users />,
};

export default function Municipalites({ tabs }: { tabs: TabData[] }) {
    return (
        <>
            <PublicLayout>
                <Head title="Municipalités" />

                <Breadcrumb
                    title="Municipalités"
                    items={[
                        { label: 'La Mairie', href: '/mairie/mot-du-maire' },
                        { label: 'Municipalités' },
                    ]}
                />

                <Section>
                    <SectionTitle
                        eyebrow="Les élus"
                        title="Ceux qui font vivre la commune"
                        subtitle="Les organes de gouvernance et les élus de Kérou."
                    />

                    <div className="mt-14">
                        <Tabs
                            label="Organes et fonctions de la municipalité"
                            tabs={tabs.map((t) => ({
                                id: t.id,
                                label: t.label,
                                icon: icons[t.id] ?? <Users />,
                                count: t.members.length,
                                content: <MembersByLevel members={t.members} />,
                            }))}
                        />
                    </div>
                </Section>
            </PublicLayout>
        </>
    );
}
