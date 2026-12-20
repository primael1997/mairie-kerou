import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

type StatItemProps = {
    icon: ReactNode;
    label: string;
    value: number;
};

const format = new Intl.NumberFormat('fr-FR');

function Counter({ to }: { to: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
    const reduce = useReducedMotion();

    useEffect(() => {
        if (!inView || !ref.current) return;

        if (reduce) {
            ref.current.textContent = format.format(to);
            return;
        }

        const controls = animate(0, to, {
            duration: 2,
            ease: [0.2, 0.7, 0.2, 1],
            onUpdate: (v) => {
                if (ref.current) {
                    ref.current.textContent = format.format(Math.round(v));
                }
            },
        });

        return () => controls.stop();
    }, [inView, to, reduce]);

    return <span ref={ref}>{format.format(0)}</span>;
}

export default function StatItem({ icon, label, value }: StatItemProps) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 24 },
                show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
                },
            }}
            className="group flex flex-col items-center gap-3 px-4 py-8 text-center sm:py-10"
        >
            <div className="grid size-12 place-items-center rounded-xl bg-cream/10 text-ochre-400 transition duration-300 group-hover:-translate-y-1 group-hover:bg-cream/15 [&>svg]:size-6">
                {icon}
            </div>
            <p className="font-display text-4xl leading-none tabular-nums sm:text-5xl">
                <Counter to={value} />
            </p>
            <p className="text-sm font-medium tracking-wide text-cream/80">
                {label}
            </p>
        </motion.div>
    );
}
