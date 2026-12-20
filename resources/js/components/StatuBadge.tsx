export type ProjectStatus = 'en_cours' | 'cloture' | 'planifie';

const STATUS_CONFIG: Record<
    ProjectStatus,
    { label: string; badgeClass: string; dotClass: string }
> = {
    cloture: {
        label: 'Clôturé',
        badgeClass: 'bg-sand text-muted',
        dotClass: 'bg-muted',
    },
    en_cours: {
        label: 'En cours',
        badgeClass: 'bg-forest-50 text-forest-600',
        dotClass: 'bg-forest-500',
    },
    planifie: {
        label: 'Planifié',
        badgeClass: 'bg-amber-50 text-amber-700',
        dotClass: 'bg-amber-500',
    },
};

export default function StatusBadge({ status }: { status: ProjectStatus | null }) {
    if (!status) return null;

    const config = STATUS_CONFIG[status];

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${config.badgeClass}`}
        >
            <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${config.dotClass}`}
            />
            {config.label}
        </span>
    );
}
