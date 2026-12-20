import Breadcrumb from '@/components/Breadcrumb';
import PublicLayout from '@/components/layouts/PublicLayout';
import Reveal from '@/components/Reveal';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import ZoomableImage from '@/components/ZoomableImage';
import { Head } from '@inertiajs/react';


const ORGANIGRAMME = '/images/mairie/organigramme.png';

export default function Organigramme() {
    return (
        <>
            <PublicLayout>

                <Head title="Organigramme" />

                <Breadcrumb
                    title="Organigramme"
                    items={[
                        { label: 'La Mairie', href: '/mairie/mot-du-maire' },
                        { label: 'Organigramme' },
                    ]}
                />

                <Section>
                    <SectionTitle
                        eyebrow="Fonctionnement"
                        title="L’organisation de la mairie"
                        subtitle="Cliquez sur l’image pour l’agrandir et la consulter en détail."
                    />

                    {/* Grande zone dédiée à l'image : plus large que le reste du site */}
                    <Reveal className="mx-auto mt-14 max-w-7xl">
                        <div className="rounded-3xl border border-sand bg-white p-3 shadow-xl shadow-ink/5 sm:p-5">
                            <ZoomableImage
                                src={ORGANIGRAMME}
                                alt="Organigramme de la mairie de Kérou"
                                downloadName="organigramme-kerou.png"
                            />
                        </div>
                    </Reveal>
                </Section>
                
            </PublicLayout>
        </>
    );
}
