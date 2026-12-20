import { ChevronLeft, ChevronRight } from 'lucide-react';

type PaginationProps = {
    page: number;
    pageCount: number;
    onChange: (page: number) => void;
};

// Affiche 1 … 4 5 6 … 12 quand il y a beaucoup de pages
function getPages(page: number, count: number): (number | '…')[] {
    if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);

    const sorted = [...new Set([1, count, page - 1, page, page + 1])]
        .filter((p) => p >= 1 && p <= count)
        .sort((a, b) => a - b);

    const out: (number | '…')[] = [];
    sorted.forEach((p, i) => {
        if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
        out.push(p);
    });
    return out;
}

const base =
    'grid size-11 place-items-center rounded-full border text-sm font-semibold transition duration-300';

export default function Pagination({ page, pageCount, onChange }: PaginationProps) {
    if (pageCount <= 1) return null;

    return (
        <nav aria-label="Pagination" className="mt-14">
            <ul className="flex flex-wrap items-center justify-center gap-2">
                <li>
                    <button
                        type="button"
                        onClick={() => onChange(page - 1)}
                        disabled={page === 1}
                        aria-label="Page précédente"
                        className={`${base} border-sand bg-white text-ink hover:border-forest-600 disabled:pointer-events-none disabled:opacity-40`}
                    >
                        <ChevronLeft aria-hidden="true" className="size-5" />
                    </button>
                </li>

                {getPages(page, pageCount).map((p, i) =>
                    p === '…' ? (
                        <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-muted">
                            …
                        </li>
                    ) : (
                        <li key={p}>
                            <button
                                type="button"
                                onClick={() => onChange(p)}
                                aria-label={`Page ${p}`}
                                aria-current={p === page ? 'page' : undefined}
                                className={`${base} ${
                                    p === page
                                        ? 'border-forest-600 bg-forest-600 text-cream'
                                        : 'border-sand bg-white text-ink hover:border-forest-600'
                                }`}
                            >
                                {p}
                            </button>
                        </li>
                    ),
                )}

                <li>
                    <button
                        type="button"
                        onClick={() => onChange(page + 1)}
                        disabled={page === pageCount}
                        aria-label="Page suivante"
                        className={`${base} border-sand bg-white text-ink hover:border-forest-600 disabled:pointer-events-none disabled:opacity-40`}
                    >
                        <ChevronRight aria-hidden="true" className="size-5" />
                    </button>
                </li>
            </ul>
        </nav>
    );
}
