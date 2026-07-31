import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Counter } from '@/components/Counter';
import { SplitText } from '@/components/AnimatedText';
import { motion } from 'framer-motion';
import { Award, Leaf, Sparkles, Heart } from 'lucide-react';
import { aboutImage, stats } from '@/data/content';
import type { PageId } from '@/components/Navbar';

interface AboutProps {
  onNavigate: (page: PageId) => void;
}

const values = [
  { icon: Leaf, title: 'Seasonal Purity', text: 'Sourced at the peak of each season from trusted growers and the sea\'s edge.' },
  { icon: Sparkles, title: 'Quiet Luxury', text: 'An atmosphere of understated elegance — never ostentatious, always intentional.' },
  { icon: Heart, title: 'Crafted with Intention', text: 'Every detail, from cellar to service, composed with deliberate care.' },
  { icon: Award, title: 'Uncompromising Standard', text: 'Three Michelin stars earned and held through relentless pursuit of excellence.' },
];

export function About({ onNavigate }: AboutProps) {
  return (
    <div className="pt-24">
      {/* HEADER */}
      <section className="relative flex h-[60vh] min-h-[500px] items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img src={aboutImage} alt="Aurelia dining room" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/50 to-ink-900" />
        <div className="relative z-10 px-6 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80">Est. 2018 · Paris</p>
          <h1 className="mt-5 font-serif text-6xl font-light text-cream sm:text-7xl md:text-8xl">
            <SplitText text="Our Story" delay={0.3} />
          </h1>
        </div>
      </section>

      {/* NARRATIVE */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl">
              <img src={aboutImage} alt="Aurelia interior" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">The Beginning</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
                A vision years in the making.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-6 space-y-4 font-sans text-sm font-light leading-relaxed text-cream/50 sm:text-base">
                <p>
                  Aurelia was born from a singular conviction — that fine dining could be more
                  than a meal. It could be a memory etched in light, texture, and taste. Founded
                  in 2018 by a chef returning home after a decade abroad, the restaurant was
                  conceived as a sanctuary where the world's most discerning guests might pause
                  and be moved.
                </p>
                <p>
                  The room itself is a study in restraint: dark walls, candlelight, the soft gleam
                  of gold. Nothing competes for attention. Everything is in service of the
                  experience. Here, luxury is not loud. It is felt.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative border-y border-gold/10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="What We Believe"
            title="Our Philosophy"
            subtitle="Four principles that guide every plate, every pour, every moment."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="group h-full rounded-2xl glass p-8 transition-all duration-500 hover:-translate-y-2 hover:glow-gold">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:bg-gold/10">
                    <v.icon size={22} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-light text-cream">{v.title}</h3>
                  <p className="mt-3 font-sans text-sm font-light leading-relaxed text-cream/50">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-20">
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

      {/* CTA */}
      <section className="relative py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-serif text-4xl font-light text-cream sm:text-5xl">
              Begin your Aurelia evening.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 font-sans text-sm font-light text-cream/50">
              Reservations are recommended. We look forward to welcoming you.
            </p>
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
