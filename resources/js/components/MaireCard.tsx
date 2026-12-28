import { Mail, Phone } from 'lucide-react';

export type MaireCardProps = {
    photo: string | null;
    name: string;
    role: string;
    mandate?: string;
    phone?: string;
    email?: string;
};

export default function MaireCard({
    photo,
    name,
    role,
    mandate,
    phone,
    email,
}: MaireCardProps) {
    return (
        <article className="overflow-hidden rounded-3xl bg-forest-600 p-3 text-cream shadow-xl shadow-forest-900/15">
            <div className="aspect-4/5 overflow-hidden rounded-2xl bg-forest-800">
                <img
                    src="/front/images/maire.webp"
                    alt={`Portrait de ${name}`}
                    className="size-full object-cover"
                />
            </div>

            <div className="px-4 pt-6 pb-4">
                <p className="eyebrow text-ochre-400">{role}</p>
                <h2 className="mt-2 font-nav text-2xl leading-tight font-bold">
                    {name}
                </h2>

                <span aria-hidden="true" className="mt-4 flex w-12 items-center gap-1">
                    <span className="h-0.5 flex-[3] rounded-full bg-ochre-400" />
                    <span className="h-0.5 flex-1 rounded-full bg-ochre-400" />
                </span>

                <dl className="mt-5 space-y-4 text-sm">
                {mandate && (
                    <div>
                        <dt className="text-cream/70">Mandat</dt>
                        <dd className="mt-0.5 font-semibold">{mandate}</dd>
                    </div>
                )}
                    {phone && (
                        <div className="flex items-center gap-3">
                            <Phone aria-hidden="true" className="size-4 shrink-0 text-ochre-400" />
                            <dt className="sr-only">Téléphone</dt>
                            <dd>
                                <a
                                    href={`tel:${phone.replace(/\s/g, '')}`}
                                    className="transition-colors hover:text-ochre-400"
                                >
                                    {phone}
                                </a>
                            </dd>
                        </div>
                    )}

                    {email && (
                        <div className="flex items-center gap-3">
                            <Mail aria-hidden="true" className="size-4 shrink-0 text-ochre-400" />
                            <dt className="sr-only">E-mail</dt>
                            <dd className="min-w-0 break-words">
                                <a
                                    href={`mailto:${email}`}
                                    className="transition-colors hover:text-ochre-400"
                                >
                                    {email}
                                </a>
                            </dd>
                        </div>
                    )}
                </dl>
            </div>
        </article>
    );
}
