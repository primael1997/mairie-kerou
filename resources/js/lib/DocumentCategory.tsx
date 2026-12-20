import { Briefcase, CalendarRange, Gavel, Megaphone } from 'lucide-react';
import type { ReactNode } from 'react';

export type DocumentCategoryKey = 'communique' | 'planification' | 'emploi' | 'marche';

export const categoryIcons: Record<DocumentCategoryKey, ReactNode> = {
    communique: <Megaphone />,
    planification: <CalendarRange />,
    emploi: <Briefcase />,
    marche: <Gavel />,
};
