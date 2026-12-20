import { Head } from '@inertiajs/react';
import {
    CloudSun,
    Home,
    Landmark,
    Map as MapIcon,
    Mountain,
    Trees,
    Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import Breadcrumb from '@/components/Breadcrumb';
import Section from '@/components/Section';
import SectionTitle from '@/components/SectionTitle';
import Reveal from '@/components/Reveal';
import StatsSection from '@/components/StatSection';
import PublicLayout from '@/components/layouts/PublicLayout';

const stats = [
    { icon: <MapIcon />, label: 'Superficie (km²)', value: 3745 },
    { icon: <Users />, label: 'Habitants (2013)', value: 100197 },
    { icon: <Landmark />, label: 'Arrondissements', value: 4 },
    { icon: <Home />, label: 'Villages et quartiers', value: 43 },
];

const dynasties = [
    {
        name: 'Les Gourmantché',
        text: 'Installés vers 1700 à Karigourou, ils sont les premiers à fonder un pouvoir sur le territoire.',
    },
    {
        name: 'Les Bariba',
        text: 'Ils s’établissent à Sinagourou et apportent une seconde dynastie.',
    },
    {
        name: 'Les Wassangari',
        text: 'Venus de Nikki, ils imposent leur domination après des combats et repoussent les Gourmantché au-delà de la montagne de Firou.',
    },
];

const groups = [
    { label: 'Bariba', value: 51.9, note: 'surtout agriculteurs', color: 'bg-forest-600' },
    { label: 'Peuls', value: 21.4, note: 'éleveurs et agriculteurs', color: 'bg-ochre-500' },
    { label: 'Autres groupes', value: 26.7, note: 'Gourmantché, Djerma, Yoruba, Adja, Fon…', color: 'bg-forest-600/30' },
];

const nature = [
    {
        icon: <Mountain />,
        title: 'Relief',
        text: 'Entre 177 et 517 m d’altitude, à l’extrémité de la chaîne de l’Atacora. Une vaste plaine sur la ligne de partage des eaux entre les bassins du Niger et de l’Atlantique.',
    },
    {
        icon: <CloudSun />,
        title: 'Climat',
        text: 'Soudano-guinéen : pluies de mi-avril à mi-octobre, saison sèche le reste de l’année. Environ 1 000 mm par an, de 25 °C en août à 40 °C en avril, avec l’harmattan de décembre à février.',
    },
    {
        icon: <Trees />,
        title: 'Végétation et faune',
        text: 'Savane arborée, forêts classées et galeries forestières, menacées par le défrichement agricole. La faune se concentre près de la Pendjari : buffles, éléphants, lions, hippopotames.',
    },
];

const percent = (n: number) =>
    `${n.toLocaleString('fr-FR', { minimumFractionDigits: 1 })} %`;

export default function Presentation() {
    return (
        <>
            <PublicLayout>
                <Head title="Présentation de Kérou" />

                <Breadcrumb
                    title="Présentation"
                    items={[
                        { label: 'Kérou', href: '/kerou/presentation' },
                        { label: 'Présentation' },
                    ]}
                />

                {/* 1. Kérou en bref */}
                <Section>
                    <SectionTitle
                        eyebrow="Kérou en bref"
                        title="Un pôle agricole au cœur de l’Atacora"
                    />

                    <div className="mt-14 grid items-start gap-10 lg:grid-cols-5">
                        <Reveal className="lg:col-span-3">
                            <p className="text-lg leading-relaxed text-muted">
                                Située dans le département de l’Atacora, Kérou
                                s’étend sur 3 745 km². C’est un grand bassin
                                vivrier et le 3<sup>e</sup> producteur de coton du
                                pays. La commune est divisée en 4 arrondissements
                                et 43 villages et quartiers.
                            </p>
                            <p>
                                Les Bariba constituent le groupe socioculturel majoritaire
                                de la commune (51,9 %) et sont pour la plupart des
                                agriculteurs. Ensuite, viennent les Peuls, (21,40 %)
                                essentiellement éleveurs de tradition d’une part, et
                                agriculteurs d’autre part. Les autres ethnies représentent 26,7%.
                                Il s’agit des Gourmantché, Djerma, des Yorubas, des Adja, des Fon,
                                des Yom, des Lokpa, des Wama, des Berba, Bètammaribè et autres.
                            </p>
                        </Reveal>

                        <Reveal delay={0.15} className="lg:col-span-2">
                            <dl className="space-y-5 rounded-3xl bg-forest-600 p-7 text-cream">
                                {[
                                    ['Département', 'Atacora, Bénin'],
                                    ['Coordonnées', '10°15’–11°09’ N · 1°43’–2°17’ E'],
                                    ['Atout majeur', 'Agriculture et coton'],
                                ].map(([term, value]) => (
                                    <div key={term}>
                                        <dt className="text-sm font-medium text-ochre-400">{term}</dt>
                                        <dd className="mt-1 font-nav font-semibold">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </Reveal>
                    </div>
                </Section>

                {/* 2. Chiffres clés */}
                <StatsSection stats={stats} />

                {/* 3. Histoire */}
                <Section className="bg-white">
                    <SectionTitle
                        eyebrow="Histoire"
                        title="Née de la rencontre de trois dynasties"
                    />

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {dynasties.map((d, i) => (
                            <Reveal key={d.name} delay={i * 0.12}>
                                <article className="h-full rounded-3xl border border-sand bg-cream p-7">
                                    <p className="font-nav text-4xl font-bold text-ochre-500" aria-hidden="true">
                                        0{i + 1}
                                    </p>
                                    <h3 className="mt-4 font-nav text-xl font-bold text-ink">{d.name}</h3>
                                    <p className="mt-3 leading-relaxed text-muted">{d.text}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className="mx-auto mt-10 max-w-2xl text-center">
                        <p className="text-lg text-muted">
                            <span className="font-semibold text-ink">L’origine du nom :</span>{' '}
                            Kérou vient du baatonu <em>Kèrousson</em>, qui signifie « feuilles de raphias ».
                        </p>
                    </Reveal>
                </Section>

                {/* 4. Population */}
                <Section>
                    <SectionTitle
                        eyebrow="Société"
                        title="Une population unie et diverse"
                        subtitle="Selon le RGPH4 (2013), Kérou compte 100 197 habitants : 49 963 hommes et 50 234 femmes."
                    />

                    <Reveal className="mt-14 rounded-3xl border border-sand bg-white p-7 sm:p-10">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.8 }}
                            transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
                            role="img"
                            aria-label="Répartition de la population : Bariba 51,9 %, Peuls 21,4 %, autres groupes 26,7 %"
                            className="flex h-5 origin-left overflow-hidden rounded-full"
                        >
                            {groups.map((g) => (
                                <span key={g.label} className={g.color} style={{ width: `${g.value}%` }} />
                            ))}
                        </motion.div>

                        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
                            {groups.map((g) => (
                                <li key={g.label} className="flex gap-3">
                                    <span aria-hidden="true" className={`mt-1.5 size-3 shrink-0 rounded-full ${g.color}`} />
                                    <div>
                                        <p className="font-nav font-bold text-ink">
                                            {g.label} · {percent(g.value)}
                                        </p>
                                        <p className="mt-1 text-sm text-muted">{g.note}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-8 border-t border-sand pt-6 text-muted">
                            Ces communautés vivent ensemble avec une forte cohésion sociale.
                        </p>
                    </Reveal>
                </Section>

                {/* 5. Nature et climat */}
                <Section className="bg-forest-50">
                    <SectionTitle eyebrow="Environnement" title="Relief, climat et nature" />

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {nature.map((n, i) => (
                            <Reveal key={n.title} delay={i * 0.12}>
                                <article className="h-full rounded-3xl bg-white p-7 shadow-sm">
                                    <span className="grid size-12 place-items-center rounded-2xl bg-forest-600 text-ochre-400 [&>svg]:size-6">
                                        {n.icon}
                                    </span>
                                    <h3 className="mt-5 font-nav text-xl font-bold text-ink">{n.title}</h3>
                                    <p className="mt-3 leading-relaxed text-muted">{n.text}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </Section>
            </PublicLayout>
        </>
    );
}
