import type { ReactNode } from 'react';

type SectionProps = {
    children: ReactNode;
    id?: string;
    className?: string; // pour le fond : 'bg-white', 'bg-forest-50'...
};

export default function Section({ children, id, className = '' }: SectionProps) {
    return (
        <section id={id} className={`pt-20 pb-10 md:pt-28 md:pb-15 ${className}`}>
            <div className="container-content">{children}</div>
        </section>
    );
}
