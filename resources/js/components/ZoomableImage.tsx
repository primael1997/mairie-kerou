import { Download, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

type ZoomableImageProps = {
    src: string;
    alt: string;
    downloadName?: string; // si fourni, affiche un bouton « Télécharger »
};

const round =
    'grid size-11 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/20';

export default function ZoomableImage({ src, alt, downloadName }: ZoomableImageProps) {
    const [failed, setFailed] = useState(false);
    const [open, setOpen] = useState(false);
    const [zoomed, setZoomed] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);

    const close = () => {
        setOpen(false);
        setZoomed(false);
    };

    // Échap pour fermer, scroll de la page bloqué, focus sur le bouton fermer
    useEffect(() => {
        if (!open) return;

        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    if (failed) {
        return (
            <div className="grid aspect-16/10 place-items-center rounded-2xl border-2 border-dashed border-sand bg-cream/60 p-8 text-center">
                <div>
                    <p className="font-nav text-xl font-bold text-ink">
                        L’organigramme sera bientôt disponible
                    </p>
                    <p className="mt-2 text-muted">
                        Déposez l’image dans <code>public/images/mairie/</code>.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Agrandir l’organigramme"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-cream/60"
            >
                <img
                    src={src}
                    alt={alt}
                    onError={() => setFailed(true)}
                    className="mx-auto h-auto w-full"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-forest-600 px-4 py-2.5 text-sm font-semibold text-cream shadow-lg transition duration-300 group-hover:bg-forest-800 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <Maximize2 aria-hidden="true" className="size-4" />
                    Agrandir
                </span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={alt}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[60] flex flex-col bg-ink/95"
                    >
                        <div className="flex items-center justify-end gap-2 p-4">
                            {downloadName && (
                                <a href={src} download={downloadName} aria-label="Télécharger l’image" className={round}>
                                    <Download aria-hidden="true" className="size-5" />
                                </a>
                            )}
                            <button
                                type="button"
                                onClick={() => setZoomed((z) => !z)}
                                aria-label={zoomed ? 'Réduire' : 'Zoomer'}
                                className={round}
                            >
                                {zoomed ? (
                                    <ZoomOut aria-hidden="true" className="size-5" />
                                ) : (
                                    <ZoomIn aria-hidden="true" className="size-5" />
                                )}
                            </button>
                            <button ref={closeRef} type="button" onClick={close} aria-label="Fermer" className={round}>
                                <X aria-hidden="true" className="size-5" />
                            </button>
                        </div>

                        {/* data-lenis-prevent : laisse ce panneau défiler même avec le défilement fluide */}
                        <div
                            data-lenis-prevent
                            onClick={(e) => e.target === e.currentTarget && close()}
                            className="flex min-h-0 flex-1 overflow-auto p-4 pt-0"
                        >
                            <motion.img
                                src={src}
                                alt={alt}
                                onClick={() => setZoomed((z) => !z)}
                                animate={{ width: zoomed ? '220%' : '100%' }}
                                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                                className={`m-auto h-auto max-w-none rounded-lg bg-white object-contain ${
                                    zoomed ? 'cursor-zoom-out' : 'max-h-full w-auto cursor-zoom-in'
                                }`}
                                style={zoomed ? undefined : { maxWidth: '100%', maxHeight: '100%' }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
