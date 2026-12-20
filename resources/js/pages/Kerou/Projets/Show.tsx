import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Banknote,
    Building2,
    CalendarCheck,
    CalendarDays,
    Clock,
    Handshake,
    HardHat,
    MapPin,
    Target,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { formatCost, formatDate } from '@/lib/format';
import { ProjectCardProps } from '@/components/ProjetCard';
import Breadcrumb from '@/components/Breadcrumb';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import StatusBadge from '@/components/StatuBadge';
import PublicLayout from '@/components/layouts/PublicLayout';

type ProjetDetail = ProjectCardProps & {
    maitre_ouvrage: string | null;
    prestataire: string | null;
    partenaire: string | null;
    arrondissement: string | null;
    duree: string | null;
    annee_debut: string | null;
    annee_fin: string | null;
    photo: string | null;
};

const NA = <span className="font-normal text-muted italic">Non renseigné</span>;

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
    return (
        <div className="flex gap-4">
            <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-cream/10 text-ochre-400 [&>svg]:size-5"
            >
                {icon}
            </span>
            <div className="min-w-0">
                <dt className="text-sm text-cream/70">{label}</dt>
                <dd className="mt-0.5 font-nav font-semibold">{value}</dd>
            </div>
        </div>
    );
}

function Actor({ icon, label, value }: { icon: ReactNode; label: string; value: string | null }) {
    return (
        <article className="rounded-2xl border border-sand bg-white p-6">
            <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-xl bg-forest-50 text-forest-600 [&>svg]:size-5"
            >
                {icon}
            </span>
            <h3 className="mt-4 text-sm font-medium text-muted">{label}</h3>
            <p className="mt-1 font-nav font-bold break-words text-ink">{value ?? NA}</p>
        </article>
    );
}

export default function ProjetShow({ projet }: { projet: ProjetDetail }) {
    const title = projet.titre ?? 'Projet sans titre';

    return (
        <>
            <PublicLayout>
                <Head title={title} />

                <Breadcrumb
                    title={title}
                    items={[
                        { label: 'Kérou', href: '/kerou/presentation' },
                        { label: 'Projets', href: '/kerou/projets' },
                        { label: title },
                    ]}
                />

                <Section>
                    <Link
                        href="/kerou/projets"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-forest-600 transition-colors hover:text-ochre-700"
                    >
                        <ArrowLeft aria-hidden="true" className="size-4" />
                        Retour aux projets
                    </Link>

                    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                        {/* Objectif et photo */}
                        <Reveal>
                            <article className="overflow-hidden rounded-3xl border border-sand bg-white shadow-sm">
                                {projet.photo && (
                                    <img
                                        src={projet.photo}
                                        alt={title}
                                        className="aspect-16/9 w-full object-cover"
                                    />
                                )}

                                <div className="p-7 sm:p-10">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <h2 className="flex items-center gap-3 font-nav text-2xl font-bold text-ink">
                                            <Target aria-hidden="true" className="size-6 text-ochre-700" />
                                            Description
                                        </h2>
                                        <StatusBadge status={projet.statut} />
                                    </div>

                                    <span aria-hidden="true" className="mt-4 flex w-16 items-center gap-1.5">
                                        <span className="h-1 flex-[3] rounded-full bg-ochre-500" />
                                        <span className="h-1 flex-1 rounded-full bg-ochre-500" />
                                    </span>

                                    <p className="mt-6 text-lg leading-relaxed whitespace-pre-line text-muted">
                                        {projet.description ?? 'Objectif non renseigné.'}
                                    </p>
                                </div>
                            </article>
                        </Reveal>

                        {/* Chiffres clés */}
                        <Reveal delay={0.15} className="lg:sticky lg:top-28">
                            <dl className="space-y-6 rounded-3xl bg-forest-600 p-7 text-cream shadow-xl shadow-forest-900/15 sm:p-8">
                                <Fact
                                    icon={<Banknote />}
                                    label="Coût du projet"
                                    value={formatCost(projet.budget) ?? NA}
                                />
                                <Fact icon={<Clock />} label="Durée" value={projet.duree ?? NA} />
                                <Fact
                                    icon={<CalendarDays />}
                                    label="Démarrage probable"
                                    value={formatDate(projet.annee_debut) ?? NA}
                                />
                                <Fact
                                    icon={<CalendarCheck />}
                                    label="Fin probable"
                                    value={formatDate(projet.annee_fin) ?? NA}
                                />
                            </dl>
                        </Reveal>
                    </div>

                    {/* Acteurs et lieu */}
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { icon: <Building2 />, label: 'Maître d’ouvrage', value: projet.maitre_ouvrage },
                            { icon: <HardHat />, label: 'Prestataire', value: projet.prestataire },
                            { icon: <Handshake />, label: 'Partenaire', value: projet.partenaire },
                            { icon: <MapPin />, label: 'Zone d’intervention', value: projet.arrondissement },
                        ].map((a, i) => (
                            <Reveal key={a.label} delay={i * 0.08}>
                                <Actor {...a} />
                            </Reveal>
                        ))}
                    </div>
                </Section>

            </PublicLayout>
        </>
    );
}
