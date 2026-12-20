import { Link } from '@inertiajs/react';
import { CalendarDays } from 'lucide-react';
import { formatDate } from '@/lib/format';
import type { Article } from '@/types/article';

export default function SimilarArticles({ articles }: { articles: Article[] }) {
    const list = articles.slice(0, 5);
    if (list.length === 0) return null;

    return (
        <aside
            aria-labelledby="similar-title"
            className="rounded-3xl border border-sand bg-white p-6 shadow-sm"
        >
            <h2 id="similar-title" className="font-nav text-lg font-bold text-ink">
                Articles similaires
            </h2>
            <span aria-hidden="true" className="mt-3 flex w-12 items-center gap-1">
                <span className="h-1 flex-[3] rounded-full bg-ochre-500" />
                <span className="h-1 flex-1 rounded-full bg-ochre-500" />
            </span>

            <ul className="mt-5 divide-y divide-sand">
                {list.map((a) => (
                    <li key={a.id}>
                        <Link
                            href={`/publications/actualites/${a.slug}`}
                            className="group flex gap-4 py-4"
                        >
                            <span className="size-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                                {a.photo && (
                                    <img
                                        src={a.photo}
                                        alt=""
                                        loading="lazy"
                                        className="size-full object-cover transition duration-500 group-hover:scale-110"
                                    />
                                )}
                            </span>

                            <span className="min-w-0">
                                <span className="line-clamp-2 font-nav text-[15px] leading-snug font-semibold text-ink transition-colors group-hover:text-forest-600">
                                    {a.title}
                                </span>
                                {a.date && (
                                    <span className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                                        <CalendarDays aria-hidden="true" className="size-3.5 text-ochre-700" />
                                        {formatDate(a.date)}
                                    </span>
                                )}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </aside>
    );
}
