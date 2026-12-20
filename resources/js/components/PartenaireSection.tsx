import SectionTitle from "./SectionTitle";

type Partner = {
    name: string;
    logo: string;
    href?: string;
};

// À remplacer par les vrais partenaires et leurs logos
const partners: Partner[] = [
    { name: '[Partenaire 1]', logo: '/front/images/partenaires/giz.png' },
    { name: '[Partenaire 2]', logo: '/front/images/partenaires/snv.webp' },
    { name: '[Partenaire 3]', logo: '/front/images/partenaires/unicef.webp' },
    { name: '[Partenaire 4]', logo: '/front/images/partenaires/dedras.webp' },
    { name: '[Partenaire 5]', logo: '/front/images/partenaires/sia.webp' },
    { name: '[Partenaire 6]', logo: '/front/images/partenaires/ancb.webp' },
];

// Assure que la rangée est assez longue pour remplir les grands écrans
const MIN_ITEMS = 8;
const row: Partner[] = Array.from(
    { length: Math.max(partners.length, Math.ceil(MIN_ITEMS / partners.length) * partners.length) },
    (_, i) => partners[i % partners.length],
);

function Logo({ partner, hidden }: { partner: Partner; hidden?: boolean }) {
    const content = (
        <img
            src={partner.logo}
            alt={hidden ? '' : partner.name}
            loading="lazy"
            className="max-h-14 w-auto max-w-32 object-contain"
        />
    );

    const box =
        'mr-6 grid h-24 w-44 shrink-0 place-items-center rounded-2xl border border-sand bg-cream px-6 grayscale opacity-70 transition duration-300 hover:grayscale-0 hover:opacity-100 focus-visible:grayscale-0 focus-visible:opacity-100';

    return (
        <li className="list-none">
            {partner.href ? (
                <a
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={hidden ? -1 : undefined}
                    aria-label={hidden ? undefined : partner.name}
                    className={box}
                >
                    {content}
                </a>
            ) : (
                <div className={box}>{content}</div>
            )}
        </li>
    );
}

export default function PartnersSection() {
    return (
        <section className="bg-white py-20 md:py-28">
            <div className="container-content">
                <SectionTitle
                    eyebrow="Ils nous accompagnent"
                    title="Nos partenaires"
                    subtitle="Institutions et organisations qui contribuent au développement de la commune."
                />
            </div>

            <div
                role="region"
                aria-label="Logos de nos partenaires"
                className="group mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:overflow-x-auto"
            >
                <div className="flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                    <ul className="flex shrink-0">
                        {row.map((p, i) => (
                            <Logo key={`a-${i}`} partner={p} />
                        ))}
                    </ul>
                    {/* Copie identique pour une boucle sans coupure (masquée aux lecteurs d'écran) */}
                    <ul aria-hidden="true" className="flex shrink-0 motion-reduce:hidden">
                        {row.map((p, i) => (
                            <Logo key={`b-${i}`} partner={p} hidden />
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
