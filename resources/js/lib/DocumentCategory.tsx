import {
    Briefcase,
    CalendarRange,
    FileText,
    Gavel,
    Landmark,
    Megaphone,
    Newspaper,
    Scale,
    ScrollText,
} from 'lucide-react';

import type { ReactNode } from 'react';

const icons: Record<string, ReactNode> = {
    // Catégories actuelles
    planification: <CalendarRange />,
    communique: <Megaphone />,
    emploi: <Briefcase />,
    marche: <Gavel />,

    // Autres icônes disponibles
    'file-text': <FileText />,
    'calendar-range': <CalendarRange />,
    briefcase: <Briefcase />,
    gavel: <Gavel />,
    landmark: <Landmark />,
    newspaper: <Newspaper />,
    scale: <Scale />,
    'scroll-text': <ScrollText />,
};

export const documentIcon = (slug?: string | null): ReactNode =>
    (slug && icons[slug]) || <FileText />;
