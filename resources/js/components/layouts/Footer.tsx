import { Link } from '@inertiajs/react';
import { motion } from 'motion/react';

const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'Projets', href: '/kerou/projets' },
    { label: 'Actualités', href: '/publications/actualites' },
    { label: 'Partenaires', href: '/kerou/partenaires' },
];

const usefulLinks = [
    { label: 'Mentions légales', href: '/mentions-legales' },
    { label: 'Gestion des cookies', href: '/cookies' },
];

// À remplacer par les vraies coordonnées
const contact = {
    address: 'Commune de Kérou, Atacora, Bénin',
    phone: '+229 00 00 00 00',
    email: 'contact@exemple.bj',
};

const socials = [
    {
        label: 'Facebook',
        href: '#',
        path: 'M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z',
    },
    {
        label: 'X (Twitter)',
        href: '#',
        path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
    },
    {
        label: 'LinkedIn',
        href: '#',
        path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
    },
];

const linkClass = 'text-sm text-cream/90 transition-colors hover:text-ochre-400';

function Column({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div>
            <h2 className="font-nav text-lg font-bold">{title}</h2>
            <ul className="mt-5 space-y-3">{children}</ul>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="bg-linear-to-br from-forest-600 via-forest-800 to-forest-900 px-5 pt-12 pb-6 text-cream sm:px-8 lg:px-16">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                className="mx-auto max-w-[1440px] bg-white/10"
            >
                <div className="grid gap-10 p-6 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
                    {/* Logo, texte, réseaux */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link
                            href="/"
                            aria-label="Commune de Kérou, accueil"
                            className="inline-flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-ink"
                        >
                            {/* Remplace par <img src="/images/logo.png" alt="..." className="h-12 w-auto" /> */}
                            {/* <span className="grid size-11 place-items-center rounded-lg bg-forest-600 font-nav text-xl font-bold text-cream">
                                K
                            </span>
                            <span className="font-nav leading-tight font-bold">
                                <span className="block text-sm text-ochre-700">Commune</span>
                                <span className="block text-lg">de Kérou</span>
                            </span> */}
                            <img src="/front/images/logo.png" alt="" className="h-20 w-40 object-contain"/>
                        </Link>

                        <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/90">
                            Site officiel de la Commune de Kérou. Retrouvez
                            toutes les informations, services et démarches
                            citoyennes.
                        </p>

                        <ul className="mt-6 flex gap-3">
                            {socials.map((s) => (
                                <li key={s.label}>
                                    <a
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        className="grid size-11 place-items-center rounded border border-cream/30 bg-white/10 transition duration-300 hover:-translate-y-1 hover:bg-ochre-400 hover:text-forest-900"
                                    >
                                        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
                                            <path d={s.path} />
                                        </svg>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Column title="Navigation">
                        {navLinks.map((l) => (
                            <li key={l.label}>
                                <Link href={l.href} className={`${linkClass} uppercase`}>
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </Column>

                    <Column title="Liens utiles">
                        {usefulLinks.map((l) => (
                            <li key={l.label}>
                                <Link href={l.href} className={linkClass}>
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </Column>

                    <Column title="Contact">
                        <li className={linkClass}>{contact.address}</li>
                        <li>
                            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className={linkClass}>
                                {contact.phone}
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${contact.email}`} className={linkClass}>
                                {contact.email}
                            </a>
                        </li>
                    </Column>
                </div>

                {/* Barre tricolore (vert, jaune, rouge) */}
                <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                    className="flex h-2 origin-left"
                >
                    <span className="flex-1 bg-[#008751]" />
                    <span className="flex-1 bg-[#fcd116]" />
                    <span className="flex-1 bg-[#e8112d]" />
                </motion.div>
            </motion.div>

            <p className="mt-5 text-center text-sm text-cream/85">
                © {new Date().getFullYear()} Commune de Kérou — Tous droits réservés.
            </p>
        </footer>
    );
}
