import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplitText } from '@/components/AnimatedText';
import { MenuCard } from '@/components/MenuCard';
import { Reveal } from '@/components/Reveal';
import { menuItems, type MenuCategory } from '@/data/content';
import type { PageId } from '@/components/Navbar';

interface MenuProps {
  onNavigate: (page: PageId) => void;
}

const categories: MenuCategory[] = ['Starters', 'Main Course', 'Desserts', 'Drinks'];

export function Menu({ onNavigate }: MenuProps) {
  const [active, setActive] = useState<MenuCategory>('Starters');
  const filtered = menuItems.filter((m) => m.category === active);

  return (
    <div className="pt-24">
      {/* HEADER */}
      <section className="relative flex h-[50vh] min-h-[420px] items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src="https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Gourmet plated dish"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/50 to-ink-900" />
        <div className="relative z-10 px-6 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80">Seasonal · Tasting · À la Carte</p>
          <h1 className="mt-5 font-serif text-6xl font-light text-cream sm:text-7xl md:text-8xl">
            <SplitText text="The Menu" delay={0.3} />
          </h1>
        </div>
      </section>

      {/* CATEGORY TABS */}
      <section className="relative py-12">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative px-5 py-3 font-sans text-[11px] uppercase tracking-[0.25em] transition-colors duration-300 sm:px-8 ${
                    active === cat ? 'text-gold' : 'text-cream/50 hover:text-cream'
                  }`}
                >
                  {cat}
                  {active === cat && (
                    <motion.span
                      layoutId="menu-tab"
                      className="absolute inset-x-2 -bottom-px h-px bg-gold"
                    />
                  )}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* MENU GRID */}
      <section className="relative pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-gold/10 py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">Reservations</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-serif text-4xl font-light text-cream sm:text-5xl">
              Secure your table for the evening.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <button
              onClick={() => onNavigate('reservations')}
              className="btn-gold mt-8 px-10 py-4 font-sans text-[11px] uppercase tracking-[0.25em]"
            >
              Reserve a Table
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
