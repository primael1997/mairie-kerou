import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { formatDate } from '@/lib/format';
import { excerpt } from '@/lib/text';
import type { Article } from '@/types/article';
import Breadcrumb from '@/components/Breadcrumb';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import ShareButtons from '@/components/ShareButton';
import SimilarArticles from '@/components/SimularArticles';
import PublicLayout from '@/components/layouts/PublicLayout';

type Props = {
    actualite: Article;
    similaires: Article[];
};

export default function ActualiteShow({ actualite, similaires }: Props) {

    const date = formatDate(actualite.date);

    return (
        <>
            <PublicLayout>
                <Head title={actualite.title}>
                    {/* Aperçu lors du partage (og:image doit être une adresse complète) */}
                    <meta property="og:type" content="article" />
                    <meta property="og:title" content={actualite.title} />
                    <meta property="og:description" content={excerpt(actualite.content, 200)} />
                    {actualite.photo && <meta property="og:image" content={actualite.photo} />}
                </Head>

                <Breadcrumb
                    title={actualite.title}
                    items={[
                        { label: 'Publications', href: '/publications/actualites' },
                        { label: 'Actualités', href: '/publications/actualites' },
                        { label: actualite.title },
                    ]}
                />

                <Section>
                    <Link
                        href="/publications/actualites"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-forest-600 transition-colors hover:text-ochre-700"
                    >
                        <ArrowLeft aria-hidden="true" className="size-4" />
                        Retour aux actualités
                    </Link>

                    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
                        {/* Article : l'image et le texte partagent la même colonne */}
                        <Reveal>
                            <article className="overflow-hidden rounded-3xl border border-sand bg-white shadow-sm">
                                {actualite.photo && (
                                    <img
                                        src={actualite.photo}
                                        alt={actualite.title}
                                        className="aspect-16/9 w-full object-cover"
                                    />
                                )}

                                <div className="p-7 sm:p-10">
                                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                                        {actualite.category && (
                                            <span className="rounded-full bg-ochre-400 px-3 py-1 text-xs font-semibold text-ink">
                                                {actualite.category}
                                            </span>
                                        )}
                                        {date && (
                                            <span className="flex items-center gap-2">
                                                <CalendarDays aria-hidden="true" className="size-4 text-ochre-700" />
                                                <time dateTime={actualite.date ?? undefined}>{date}</time>
                                            </span>
                                        )}
                                    </div>

                                    <span aria-hidden="true" className="mt-6 flex w-16 items-center gap-1.5">
                                        <span className="h-1 flex-[3] rounded-full bg-ochre-500" />
                                        <span className="h-1 flex-1 rounded-full bg-ochre-500" />
                                    </span>

                                    <div className="mt-6 text-lg leading-relaxed whitespace-pre-line text-muted">
                                        {actualite.content ?? 'Contenu bientôt disponible.'}
                                    </div>

                                    <div className="mt-10 border-t border-sand pt-6">
                                        <ShareButtons title={actualite.title} />
                                    </div>
                                </div>
                            </article>
                        </Reveal>

                        {/* Petit coin : les 5 articles similaires */}
                        <Reveal delay={0.15} className="lg:sticky lg:top-28">
                            <SimilarArticles articles={similaires} />
                        </Reveal>
                    </div>
                </Section>
            </PublicLayout>
        </>
    );
}
