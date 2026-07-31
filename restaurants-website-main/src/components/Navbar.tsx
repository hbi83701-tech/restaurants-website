import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId = 'home' | 'about' | 'menu' | 'chef' | 'gallery' | 'reservations' | 'testimonials' | 'contact';

interface NavbarProps {
  current: PageId;
  onNavigate: (page: PageId) => void;
}

const links: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'chef', label: 'Chef' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reservations', label: 'Reservations' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ current, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: PageId) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-strong border-b border-gold/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <button onClick={() => go('home')} className="group flex items-center gap-3">
            <span className="font-serif text-2xl tracking-[0.25em] gold-text transition-all duration-500 group-hover:tracking-[0.3em]">
              AURELIA
            </span>
          </button>

          <div className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`relative font-sans text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  current === l.id ? 'text-gold' : 'text-cream/70 hover:text-cream'
                }`}
              >
                {l.label}
                {current === l.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold"
                  />
                )}
              </button>
            ))}
            <button
              onClick={() => go('reservations')}
              className="btn-gold ml-2 px-6 py-2.5 font-sans text-[11px] uppercase tracking-[0.2em]"
            >
              Reserve
            </button>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="text-cream lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-ink-900/95 backdrop-blur-xl lg:hidden"
          >
            {links.map((l, i) => (
              <motion.button
                key={l.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => go(l.id)}
                className={`font-serif text-3xl font-light transition-colors ${
                  current === l.id ? 'gold-text' : 'text-cream/80'
                }`}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
