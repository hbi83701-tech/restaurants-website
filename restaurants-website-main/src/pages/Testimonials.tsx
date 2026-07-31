import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SplitText } from '@/components/AnimatedText';
import { Reveal } from '@/components/Reveal';
import { testimonials } from '@/data/content';
import type { PageId } from '@/components/Navbar';

interface TestimonialsProps {
  onNavigate: (page: PageId) => void;
}

export function Testimonials({ onNavigate }: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused]);

  const t = testimonials[index];

  return (
    <div className="pt-24">
      {/* HEADER */}
      <section className="relative flex h-[50vh] min-h-[420px] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-ink-800" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[140px]" />
        <div className="relative z-10 px-6 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80">Acclaim · Reviews · Praise</p>
          <h1 className="mt-5 font-serif text-6xl font-light text-cream sm:text-7xl md:text-8xl">
            <SplitText text="Testimonials" delay={0.3} />
          </h1>
        </div>
      </section>

      {/* CAROUSEL */}
      <section
        className="relative py-24 sm:py-32"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="mx-auto max-w-4xl px-6">
          <div className="relative min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                <Quote size={40} className="text-gold/40" />
                <div className="mt-6 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-8 max-w-2xl font-serif text-xl font-light italic leading-relaxed text-cream/80 sm:text-2xl">
                  "{t.quote}"
                </p>
                <div className="mt-10 flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="h-16 w-16 rounded-full object-cover ring-2 ring-gold/30" loading="lazy" />
                  <div className="text-left">
                    <p className="font-serif text-lg text-cream">{t.name}</p>
                    <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold/70">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CONTROLS */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={prev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold/70 transition-all hover:border-gold hover:bg-gold/10 hover:text-gold"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-gold' : 'w-1.5 bg-gold/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold/70 transition-all hover:border-gold hover:bg-gold/10 hover:text-gold"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* GRID OF ALL */}
      <section className="relative border-t border-gold/10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, i) => (
              <Reveal key={item.name} delay={(i % 3) * 0.1}>
                <div className="flex h-full flex-col rounded-2xl glass p-8 transition-all duration-500 hover:-translate-y-2">
                  <div className="flex gap-1">
                    {Array.from({ length: item.rating }).map((_, j) => (
                      <Star key={j} size={12} className="fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 font-serif text-base font-light italic leading-relaxed text-cream/70">
                    "{item.quote}"
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="font-sans text-sm text-cream">{item.name}</p>
                      <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-gold/60">{item.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-gold/10 py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-serif text-4xl font-light text-cream sm:text-5xl">
              Join them at our table.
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
