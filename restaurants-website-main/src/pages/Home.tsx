import { motion } from 'framer-motion';
import { Star, ArrowRight, Quote, MapPin } from 'lucide-react';
import { SplitText, FadeWord } from '@/components/AnimatedText';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { MenuCard } from '@/components/MenuCard';
import { Counter } from '@/components/Counter';
import type { PageId } from '@/components/Navbar';
import { menuItems, testimonials, stats, galleryImages, heroImage, aboutImage } from '@/data/content';

interface HomeProps {
  onNavigate: (page: PageId) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const featured = menuItems.filter((m) => m.featured).slice(0, 3);
  const chefRec = menuItems.find((m) => m.id === 'duck')!;
  const insta = galleryImages.slice(0, 6);

  return (
    <div>
      {/* HERO */}
      <section className="relative flex h-screen min-h-[700px] items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1], delay: 2.2 }}
          className="absolute inset-0"
        >
          <img src={heroImage} alt="Aurelia dining room" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/50 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/60 to-transparent" />

        <div className="relative z-10 px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.8 }}
            className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80 sm:text-xs"
          >
            Modern Fine Dining · Paris
          </motion.p>

          <h1 className="mt-6 font-serif text-6xl font-light leading-none text-cream sm:text-8xl md:text-9xl">
            <SplitText text="Aurelia" delay={2.8} stagger={0.12} />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.6, duration: 1 }}
            className="mx-auto mt-6 max-w-xl font-serif text-lg font-light italic text-cream/70 sm:text-xl"
          >
            <FadeWord text="Where every course is a curtain rising on a masterpiece." delay={3.6} />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 0.8 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <button
              onClick={() => onNavigate('reservations')}
              className="btn-gold px-9 py-4 font-sans text-[11px] uppercase tracking-[0.25em]"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => onNavigate('menu')}
              className="btn-outline-gold px-9 py-4 font-sans text-[11px] uppercase tracking-[0.25em]"
            >
              Explore Menu
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-cream/40">Scroll</span>
            <span className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* INTRO / ABOUT TEASER */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl">
                <img src={aboutImage} alt="Aurelia interior" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl glass p-6 sm:block">
                <p className="font-serif text-5xl gold-text">15+</p>
                <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.25em] text-cream/60">Years of Mastery</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">The Aurelia Philosophy</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
                A sanctuary for the senses, crafted with intention.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 font-sans text-sm font-light leading-relaxed text-cream/50 sm:text-base">
                Aurelia is the culmination of a lifelong pursuit — to redefine fine dining as an
                immersive, cinematic experience. Each dish is composed with the precision of a
                composer and the soul of an artist, rooted in seasonal purity and elevated by
                quiet luxury.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <button
                onClick={() => onNavigate('about')}
                className="group mt-8 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.25em] text-gold transition-colors hover:text-gold-light"
              >
                Discover Our Story
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/5 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Signature Selection"
            title="Featured Dishes"
            subtitle="A curated glimpse of the season's most celebrated compositions."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('menu')}
              className="btn-outline-gold inline-flex items-center gap-2 px-9 py-4 font-sans text-[11px] uppercase tracking-[0.25em]"
            >
              View Full Menu
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* CHEF'S RECOMMENDATION */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <Reveal>
              <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">Chef's Recommendation</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
                {chefRec.name}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 font-sans text-sm font-light leading-relaxed text-cream/50 sm:text-base">
                {chefRec.description} This is the dish that defines a season — the one our chef
                returns to again and again, a perfect balance of richness, acidity, and texture.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex items-center gap-6">
                <span className="font-serif text-4xl gold-text">{chefRec.price}</span>
                <button
                  onClick={() => onNavigate('chef')}
                  className="btn-outline-gold px-7 py-3 font-sans text-[11px] uppercase tracking-[0.25em]"
                >
                  Meet the Chef
                </button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl">
              <img src={chefRec.image} alt={chefRec.name} className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/15 rounded-2xl" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="relative border-y border-gold/10 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-serif text-5xl font-light gold-text sm:text-6xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 font-sans text-[10px] uppercase tracking-[0.3em] text-cream/50">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Acclaim"
            title="In Their Words"
            subtitle="What the world's most discerning voices say about Aurelia."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-2xl glass p-8">
                  <Quote size={28} className="text-gold/40" />
                  <p className="mt-5 flex-1 font-serif text-lg font-light italic leading-relaxed text-cream/70">
                    "{t.quote}"
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="font-sans text-sm text-cream">{t.name}</p>
                      <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold/60">{t.role}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={12} className="fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('testimonials')}
              className="btn-outline-gold inline-flex items-center gap-2 px-9 py-4 font-sans text-[11px] uppercase tracking-[0.25em]"
            >
              Read All Reviews
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* INSTAGRAM GALLERY */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="@aurelia"
            title="The Gallery"
            subtitle="A glimpse into the world of Aurelia. Follow us for the latest."
          />
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {insta.map((img, i) => (
              <motion.a
                key={i}
                href="#"
                onClick={(e) => { e.preventDefault(); onNavigate('gallery'); }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative aspect-square overflow-hidden rounded-lg"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-ink-900/0 transition-colors duration-300 group-hover:bg-ink-900/40" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* MAP PREVIEW */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Find Us"
            title="Visit Aurelia"
            subtitle="12 Rue de l'Étoile, Paris 75008. Reservations recommended."
          />
          <Reveal>
            <div className="mt-16 overflow-hidden rounded-2xl glass p-2">
              <div className="overflow-hidden rounded-xl">
                <iframe
                  title="Aurelia location"
                  src="https://www.google.com/maps?q=Champs-Élysées,Paris&output=embed"
                  className="h-[400px] w-full grayscale invert-[0.9] hue-rotate-180 contrast-[0.9]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex items-center justify-center gap-3 font-sans text-sm text-cream/60">
              <MapPin size={16} className="text-gold/70" />
              12 Rue de l'Étoile, Paris 75008, France
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
