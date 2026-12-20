import { Head } from '@inertiajs/react';
import { Flag, Lightbulb, PenLine } from 'lucide-react';
import PublicLayout from '@/components/layouts/PublicLayout';
import Breadcrumb from '@/components/Breadcrumb';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import Tabs from '@/components/Tab';
import MessageForm from '@/components/MessageForm';
import TrackForm from '@/components/TrackForm';

export default function Contact({ arrondissements }: { arrondissements: string[] }) {
    console.log(arrondissements);

    return (
        <>
            <PublicLayout>

                <Head title="Contact" />

                <Breadcrumb title="Espace Citoyen" items={[{ label: 'Espace citoyen' }]} />

                <Section>
                    <SectionTitle
                        eyebrow="Nous écouter"
                        title="Comment pouvons-nous vous aider ?"
                        subtitle="Écrivez au maire, proposez une idée ou signalez un problème."
                    />

                    <div className="mt-14">
                        <Tabs
                            label="Type de message"
                            tabs={[
                                {
                                    id: 'maire',
                                    label: 'Écrire au maire',
                                    icon: <PenLine />,
                                    content: (
                                        <MessageForm
                                            type="contact"
                                            intro="Une question, une demande ou un message pour le maire : écrivez-lui directement."
                                            objetPlaceholder="Ex. : Demande de rendez-vous"
                                            submitLabel="Envoyer au maire"
                                            arrondissements={arrondissements}
                                        />
                                    ),
                                },
                                {
                                    id: 'suggestion',
                                    label: 'Faire une suggestion',
                                    icon: <Lightbulb />,
                                    content: (
                                        <MessageForm
                                            type="suggestion"
                                            intro="Une idée pour améliorer la vie de la commune ou le fonctionnement de la mairie ? Partagez-la."
                                            objetPlaceholder="Ex. : Éclairage public au marché"
                                            submitLabel="Envoyer ma suggestion"
                                            arrondissements={arrondissements}
                                        />
                                    ),
                                },
                                {
                                    id: 'plainte',
                                    label: 'Porter une plainte',
                                    icon: <Flag />,
                                    content: (
                                        <MessageForm
                                            type="plainte"
                                            intro="Décrivez le problème rencontré avec précision : lieu, date et personnes concernées. Vous pouvez joindre un document ou une photo."
                                            objetPlaceholder="Ex. : Problème de service à l’état civil"
                                            submitLabel="Déposer ma plainte"
                                            arrondissements={arrondissements}
                                        />
                                    ),
                                },
                            ]}
                        />
                    </div>
                </Section>

                {/* Suivi d'une demande */}
                <Section className="bg-forest-50">
                    <SectionTitle
                        eyebrow="Suivi"
                        title="Suivre ma demande"
                        subtitle="Saisissez votre numéro de suivi et l’adresse e-mail utilisée lors de l’envoi."
                    />

                    <div className="mt-12">
                        <TrackForm />
                    </div>
                </Section>

            </PublicLayout>
        </>
    );
}
