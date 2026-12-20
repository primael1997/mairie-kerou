/** Court extrait : retire les balises HTML éventuelles et coupe proprement. */
export function excerpt(content: string | null | undefined, max = 160): string {
    const text = (content ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (text.length <= max) return text;
    return `${text.slice(0, max).replace(/\s+\S*$/, '')}…`;
}
