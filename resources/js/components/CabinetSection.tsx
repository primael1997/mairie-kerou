
import { motion } from 'motion/react';
import MemberCard, { type Member } from './MemberCard';
import Section from './Section';
import SectionTitle from './SectionTitle';

type Props = {
    members: Member[];
};

export default function CabinetSection({ members }: Props) {
    return (
        <Section className="bg-forest-50">
            <SectionTitle
                title="Le cabinet du maire"
                subtitle="Découvrez les membres qui accompagnent le maire dans l'exercice de ses fonctions."
            />

            <motion.div
                variants={{
                    hidden: {},
                    show: {
                        transition: {
                            staggerChildren: 0.12,
                        },
                    },
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
            >
                {members.map((member) => (
                    <MemberCard
                        key={member.id}
                        nom={member.nom}
                        prenom={member.prenom}
                        photo={member.photo}
                        fonction_label={member.fonction}
                    />
                ))}
            </motion.div>
        </Section>
    );
}
