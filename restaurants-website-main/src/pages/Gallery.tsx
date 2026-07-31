import { useState } from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '@/components/AnimatedText';
import { Reveal } from '@/components/Reveal';
import { Lightbox } from '@/components/Lightbox';
import { galleryImages } from '@/data/content';
import type { PageId } from '@/components/Navbar';

interface GalleryProps {
  onNavigate: (page: PageId) => void;
}

export function Gallery({ onNavigate }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const navigate = (dir: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return prev;
      const next = prev + dir;
      if (next < 0) return galleryImages.length - 1;
      if (next >= galleryImages.length) return 0;
      return next;
    });
  };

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
          <img src={galleryImages[0].src} alt="Aurelia gallery" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/50 to-ink-900" />
        <div className="relative z-10 px-6 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80">Moments · Atmosphere · Cuisine</p>
          <h1 className="mt-5 font-serif text-6xl font-light text-cream sm:text-7xl md:text-8xl">
            <SplitText text="Gallery" delay={0.3} />
          </h1>
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {galleryImages.map((img, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxIndex(i)}
                className="group relative block w-full overflow-hidden rounded-xl"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 ${
                    img.span === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                />
                <div className="absolute inset-0 bg-ink-900/0 transition-all duration-300 group-hover:bg-ink-900/50" />
                <div className="absolute inset-0 flex items-end p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="font-sans text-xs uppercase tracking-[0.2em] text-cream/80">{img.alt}</p>
                </div>
                <div className="absolute inset-3 rounded-lg ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/30" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-gold/10 py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-serif text-4xl font-light text-cream sm:text-5xl">
              Experience it in person.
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

      <Lightbox
        images={galleryImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={navigate}
      />
    </div>
  );
}
