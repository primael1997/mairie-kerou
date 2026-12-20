import { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { navigation } from '@/data/navigation';

type ChevronProps = {
  open: boolean;
};

function Chevron({ open }: ChevronProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 8 5 5 5-5" />
    </svg>
  );
}

function ActiveMark() {
  return (
    <motion.span
      layoutId="nav-active-mark"
      aria-hidden="true"
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      className="pointer-events-none absolute bottom-0.5 left-1/2 flex w-1/2 -translate-x-1/2 items-center gap-1"
    >
      <span className="h-0.5 flex-[3] rounded-full bg-ochre-500" />
      <span className="h-0.5 flex-1 rounded-full bg-ochre-500" />
    </motion.span>
  );
}

export default function Navbar({ overlay = false }: { overlay?: boolean }) {
  const { url } = usePage();
  const [scrolled, setScrolled] = useState(false);
  const [openDesktop, setOpenDesktop] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobile, setOpenMobile] = useState(null);
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  // Ferme tout à chaque navigation
  useEffect(() => {
    setOpenDesktop(null);
    setMobileOpen(false);
    setOpenMobile(null);
  }, [url]);

  // Clic extérieur + touche Échap
  useEffect(() => {
    const onPointerDown = (e: any) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDesktop(null);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDesktop(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Bloque le défilement quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (item: any) =>
    item.children
      ? item.children.some((c) => url.startsWith(c.href))
      : url.startsWith(item.href);

  const openMenu = (i) => {
    clearTimeout(closeTimer.current);
    setOpenDesktop(i);
  };
  const closeMenuSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDesktop(null), 120);
  };

  return (
    <header
      className={`font-nav fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        mobileOpen
          ? 'bg-transparent text-cream'
          : scrolled
            ? 'bg-cream/85 text-ink shadow-sm shadow-ink/5 backdrop-blur-md'
            : 'bg-transparent text-ink'
      }`}
    >
      <div
        className={`container-site flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-20' : 'h-20'
        }`}
      >
        {/* Logo → Accueil */}
        <Link href="/" className="flex items-center gap-3" aria-label="Kérou, retour à l'accueil">
          {/* Remplace ce bloc par <img src="/images/logo.svg" ... /> quand tu auras le logo */}
          <img src="/front/images/logo.png" alt="" className="h-45 w-60 object-contain"/>
        </Link>

        {/* Navigation desktop */}
        <nav ref={navRef} aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {navigation.map((item, i) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && openMenu(i)}
                onMouseLeave={() => item.children && closeMenuSoon()}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={openDesktop === i}
                      aria-haspopup="true"
                      onClick={() => setOpenDesktop(openDesktop === i ? null : i)}
                      className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text[17] font-semibold transition-colors hover:bg-forest-50 ${
                        isActive(item) ? 'text-forest-600' : ''
                      }`}
                    >
                      {item.label}
                      <Chevron open={openDesktop === i} />
                      {isActive(item) && <ActiveMark />}
                    </button>

                    <AnimatePresence>
                      {openDesktop === i && (
                        <motion.ul
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
                          className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-sand bg-white p-2 shadow-xl shadow-ink/10"
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={`block rounded-xl px-4 py-2.5 font-medium text-[15px] transition-colors hover:bg-forest-50 hover:text-forest-600 ${
                                  url.startsWith(child.href) ? 'bg-forest-50 text-forest-600' : ''
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={item.cta
                        ? 'btn-primary ml-2 !py-2'
                        : 'relative rounded-full px-4 py-2 text-[15px] font-medium hover:bg-forest-50'}
                  >
                    {item.label}
                    {!item.cta && isActive(item) && <ActiveMark />}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Bouton burger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="relative grid size-11 place-items-center lg:hidden"
        >
          <motion.span
            className="absolute h-0.5 w-6 rounded bg-current"
            animate={mobileOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
          />
          <motion.span
            className="absolute h-0.5 w-6 rounded bg-current"
            animate={mobileOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
          />
        </button>
      </div>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 -z-10 overflow-y-auto bg-forest-600 pt-24 text-cream lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
              className="container-site flex flex-col pb-12"
            >
              {navigation.map((item, i) => (
                <motion.li
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                  }}
                  className="border-b border-cream/15"
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={openMobile === i}
                        onClick={() => setOpenMobile(openMobile === i ? null : i)}
                        className="flex w-full items-center justify-between py-4 font-nav font-bold text-3xl"
                      >
                        {item.label}
                        <Chevron open={openMobile === i} />
                      </button>
                      <AnimatePresence initial={false}>
                        {openMobile === i && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className="block py-2.5 pl-2 text-lg text-cream/85 hover:text-ochre-400"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                            <li className="pb-3" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} className="block py-4 font-nav text-3xl">
                      {item.label}
                    </Link>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
