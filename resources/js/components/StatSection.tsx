import { Home, Landmark, Map as MapIcon, Users } from 'lucide-react';
import { motion } from 'motion/react';
import StatItem from './StatItem';
import { ReactNode } from 'react';

type Stat = {
    icon: ReactNode;
    label: string;
    value: number
};

const defaultStats: Stat[] = [
    { icon: <MapIcon />, label: 'Superficie (km²)', value: 3745 },
    { icon: <Users />, label: 'Habitants', value: 100197
 },
    { icon: <Landmark />, label: 'Arrondissements', value: 4 },
    { icon: <Home />, label: 'Quartiers et villages', value: 43 },
];

export default function StatsSection({ stats = defaultStats }: { stats?: Stat[] }) {
    return (
        <section
            aria-label="Kérou en chiffres"
            className="relative bg-forest-600 text-cream"
        >
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ staggerChildren: 0.12 }}
                className="container-site grid grid-cols-2 divide-cream/15 lg:grid-cols-4 lg:divide-x"
            >
                {stats.map((s) => (
                    <StatItem key={s.label} {...s} />
                ))}
            </motion.div>
        </section>
    );
}
