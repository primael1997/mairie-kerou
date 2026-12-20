import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface PublicLayoutProps {
    children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
    return (
        <>
            <Navbar>
                {/* Header du site */}
            </Navbar>


            <main className="pt-20">
                {children}
            </main>

            <Footer>

            </Footer>
        </>
    );
}
