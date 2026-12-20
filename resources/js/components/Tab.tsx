import { AnimatePresence, motion } from 'motion/react';
import { useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';

export type TabItem = {
    id: string;
    label: string;
    icon?: ReactNode; // icône à gauche du libellé (optionnelle)
    count?: number; // petit compteur à côté du libellé
    content: ReactNode;
};

type TabsProps = {
    tabs: TabItem[];
    defaultTab?: string;
    label?: string; // nom accessible du groupe d'onglets
};

export default function Tabs({ tabs, defaultTab, label = 'Sections' }: TabsProps) {
    const uid = useId();
    const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
    const refs = useRef<(HTMLButtonElement | null)[]>([]);

    const current = tabs.find((t) => t.id === active) ?? tabs[0];

    // Flèches, Début et Fin : navigation clavier standard des onglets
    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const i = tabs.findIndex((t) => t.id === current.id);
        let next = i;

        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        else return;

        e.preventDefault();
        setActive(tabs[next].id);
        refs.current[next]?.focus();
    };

    return (
        <div>
            {/* Rangée d'onglets : une colonne par onglet sur grand écran */}
            <div className="border-b border-sand pb-6">
                <div
                    role="tablist"
                    aria-label={label}
                    onKeyDown={onKeyDown}
                    style={{ '--cols': tabs.length } as CSSProperties}
                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
                >
                    {tabs.map((tab, i) => {
                        const selected = tab.id === current.id;

                        return (
                            <button
                                key={tab.id}
                                ref={(el) => {
                                    refs.current[i] = el;
                                }}
                                type="button"
                                role="tab"
                                id={`${uid}-tab-${tab.id}`}
                                aria-selected={selected}
                                aria-controls={`${uid}-panel-${tab.id}`}
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActive(tab.id)}
                                className={`relative flex min-h-20 items-center gap-3 overflow-hidden bg-ochre-400 px-5 py-4 text-left font-nav text-sm font-bold tracking-wide uppercase transition duration-300 sm:min-h-24 sm:px-6 sm:text-[15px] ${
                                    selected
                                        ? 'text-cream'
                                        : 'text-ink hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/15'
                                }`}
                            >
                                {/* Fond vert actif : il glisse d'un onglet à l'autre */}
                                {selected && (
                                    <motion.span
                                        layoutId={`${uid}-active`}
                                        aria-hidden="true"
                                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                                        className="absolute inset-0 bg-forest-600"
                                    >
                                        {/* Liseré jaune en bas, comme sur la maquette */}
                                        <span className="absolute inset-x-0 bottom-0 h-1.5 bg-ochre-400" />
                                    </motion.span>
                                )}

                                {tab.icon && (
                                    <span
                                        aria-hidden="true"
                                        className="relative z-10 shrink-0 [&>svg]:size-6"
                                    >
                                        {tab.icon}
                                    </span>
                                )}

                                <span className="relative z-10 leading-snug">
                                    {tab.label}
                                </span>

                                {tab.count !== undefined && (
                                    <span
                                        className={`relative z-10 ml-auto rounded-full px-2 py-0.5 text-xs transition-colors ${
                                            selected
                                                ? 'bg-cream/20 text-cream'
                                                : 'bg-ink/10 text-ink'
                                        }`}
                                    >
                                        {tab.count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Contenu de l'onglet actif */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={current.id}
                    role="tabpanel"
                    id={`${uid}-panel-${current.id}`}
                    aria-labelledby={`${uid}-tab-${current.id}`}
                    tabIndex={0}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                    className="mt-10 focus-visible:outline-offset-8"
                >
                    {current.content}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
