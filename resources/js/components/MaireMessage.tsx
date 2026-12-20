import { Quote } from 'lucide-react';

type MaireMessageProps = {
    title?: string;
    paragraphs: string[];
    signature: string;
};

export default function MaireMessage({
    title = 'Mot du maire',
    paragraphs,
    signature,
}: MaireMessageProps) {
    return (
        <article className="rounded-3xl border border-sand bg-white p-7 shadow-sm sm:p-10 lg:p-12">
            <span
                aria-hidden="true"
                className="grid size-14 place-items-center rounded-2xl bg-ochre-100 text-ochre-700"
            >
                <Quote className="size-6" />
            </span>

            <h2 className="mt-6 font-nav text-2xl font-bold text-ink sm:text-3xl">
                {title}
            </h2>

            <span aria-hidden="true" className="mt-4 flex w-16 items-center gap-1.5">
                <span className="h-1 flex-[3] rounded-full bg-ochre-500" />
                <span className="h-1 flex-1 rounded-full bg-ochre-500" />
            </span>

            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
                <p className="text-justify">
                    Chères concitoyennes, chers concitoyens, <br />
                    C’est avec une grande joie que je vous souhaite la bienvenue
                    sur le site web officiel de la Mairie de Kérou. Ce portail
                    numérique marque une étape importante dans notre volonté de
                    rapprocher l’administration municipale de ses administrés, en
                    favorisant la transparence, la participation citoyenne et
                    l’accès à l’information. <br />

                    À travers cet outil moderne, vous pourrez suivre nos projets,
                    nos actions de développement et découvrir les richesses culturelles,
                    économiques et sociales de notre commune. La Mairie de Kérou s’inscrit
                    ainsi dans la dynamique nationale de transformation numérique impulsée
                    par le Gouvernement du Bénin. <br />

                    J’invite chaque citoyen, chaque partenaire et chaque ami de Kérou à
                    s’approprier cet outil, à nous faire part de ses suggestions et à
                    contribuer activement à la construction d’une commune forte, moderne et
                    prospère.<br />

                    Ensemble, faisons de Kérou un modèle de développement participatif et durable.<br />

                    Avec toute ma considération,
                </p>
            </div>

            <p className="mt-10 border-t border-sand pt-6 font-nav font-bold text-forest-600">
                {signature}
            </p>
        </article>
    );
}
