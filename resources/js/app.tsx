
import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob<ResolvedComponent>(
            './pages/**/*.tsx'
        );

        return pages[`./pages/${name}.tsx`]();
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
