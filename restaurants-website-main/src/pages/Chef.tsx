import { motion } from 'framer-motion';
import { SplitText } from '@/components/AnimatedText';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Award } from 'lucide-react';
import { chefImage, chefTimeline, chefAwards } from '@/data/content';
import type { PageId } from '@/components/Navbar';

interface ChefProps {
  onNavigate: (page: PageId) => void;
}

export function Chef({ onNavigate }: ChefProps) {
  return (
    <div className="pt-24">
      {/* HEADER */}
      <section className="relative flex h-[70vh] min-h-[560px] items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img src={chefImage} alt="Executive Chef" className="h-full w-full object-cover object-top" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/60 via-ink-900/40 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/70 to-transparent" />
        <div className="relative z-10 w-full px-6 text-left sm:mx-auto sm:max-w-7xl">
          <p className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80">Executive Chef</p>
          <h1 className="mt-5 font-serif text-5xl font-light text-cream sm:text-7xl md:text-8xl">
            <SplitText text="Étienne Laurent" delay={0.3} stagger={0.08} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-5 max-w-md font-serif text-lg font-light italic text-cream/70"
          >
            "I cook to create a moment that cannot be repeated — only remembered."
          </motion.p>
        </div>
      </section>

      {/* STORY */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl">
              <img src={chefImage} alt="Chef portrait" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">The Journey</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
                A life devoted to the table.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-6 space-y-4 font-sans text-sm font-light leading-relaxed text-cream/50 sm:text-base">
                <p>
                  Étienne Laurent's path began in the kitchens of his grandmother's farmhouse in
                  Provence, where he learned that the finest cooking begins with listening — to
                  the land, the season, the ingredient. He carried that belief through the great
                  kitchens of Paris, Lyon, and Tokyo.
                </p>
                <p>
                  After earning two Michelin stars in Asia and the "Chef's Choice" distinction
                  from Asia's 50 Best, he returned home to found Aurelia — a restaurant that is,
                  in his words, "less a menu than a letter to the city that raised me."
                </p>
                <p>
                  Today, Étienne leads a kitchen of twelve, each member chosen not only for
                  skill but for a shared devotion to the craft. The result is a cuisine of
                  quiet confidence — precise, poetic, and entirely its own.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="relative border-y border-gold/10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Recognition"
            title="Awards & Honors"
            subtitle="The distinctions that follow a relentless pursuit of excellence."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {chefAwards.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.1}>
                <div className="group flex h-full flex-col items-center rounded-2xl glass p-8 text-center transition-all duration-500 hover:-translate-y-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:bg-gold/10">
                    <Award size={26} />
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-light text-cream">{a.title}</h3>
                  <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.2em] text-gold/70">{a.org}</p>
                  <p className="mt-1 font-sans text-xs text-cream/40">{a.year}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="The Path"
            title="Experience Timeline"
            subtitle="Two decades of training, triumph, and transformation."
          />
          <div className="relative mt-16">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent sm:left-1/2" />
            <div className="space-y-12">
            {chefTimeline.map((e, i) => (
              <Reveal key={e.year} delay={i * 0.05}>
                <div className={`relative flex items-start gap-6 sm:gap-0 ${i % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                  <div className="hidden flex-1 sm:block" />
                  <div className="absolute left-4 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-gold ring-4 ring-ink-900 sm:left-1/2">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-gold/40" />
                  </div>
                  <div className="flex-1 pl-10 sm:pl-0">
                    <div className={`rounded-2xl glass p-6 ${i % 2 === 0 ? 'sm:ml-12' : 'sm:mr-12'}`}>
                      <span className="font-serif text-3xl gold-text">{e.year}</span>
                      <h3 className="mt-2 font-serif text-xl font-light text-cream">{e.title}</h3>
                      <p className="mt-2 font-sans text-sm font-light leading-relaxed text-cream/50">{e.description}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-gold/10 py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-serif text-4xl font-light text-cream sm:text-5xl">
              Taste the chef's vision in person.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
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
