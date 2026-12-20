import { motion } from 'motion/react';
import MemberCard, { Member } from './MemberCard';


function groupByLevel(members: Member[]): [number, Member[]][] {
    const map = new Map<number, Member[]>();
    members.forEach((m) => map.set(m.niveau, [...(map.get(m.niveau) ?? []), m]));
    return [...map.entries()].sort(([a], [b]) => a - b);
}

export default function MembersByLevel({ members }: { members: Member[] }) {
    if (members.length === 0) {
        return <p className="py-10 text-center text-muted">Aucun membre à afficher pour le moment.</p>;
    }

    return (
        <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.07 }}
            className="space-y-14"
        >
            {groupByLevel(members).map(([niveau, list]) => (
                <div
                    key={niveau}
                    className="flex flex-wrap justify-center gap-x-6 gap-y-10"
                >
                    {list.map((m) => (
                        <div key={m.id} className="basis-[calc(50%-0.75rem)] sm:basis-56 lg:basis-60">
                            <MemberCard {...m} />
                        </div>
                    ))}
                </div>
            ))}
        </motion.div>
    );
}
