import {
    Building2,
    FileText,
    GraduationCap,
    HeartPulse,
    Store,
    Wheat,
} from 'lucide-react';
import type { ReactNode } from 'react';

const icons: Record<string, ReactNode> = {
    'file-text': <FileText />,
    'building-2': <Building2 />,
    store: <Store />,
    'heart-pulse': <HeartPulse />,
    'graduation-cap': <GraduationCap />,
    wheat: <Wheat />,
};

export const iconFor = (name: string): ReactNode => icons[name] ?? <FileText />;
