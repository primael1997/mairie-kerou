const money = new Intl.NumberFormat('fr-FR');
const date = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export const formatCost = (n: number | null | undefined): string | null =>
    n == null ? null : `${money.format(n)} FCFA`;

export const formatDate = (iso: string | null | undefined): string | null => {
    if (!iso) return null;

    const parsedDate = new Date(`${iso}T12:00:00`);

    return Number.isNaN(parsedDate.getTime())
        ? null
        : date.format(parsedDate);
};
