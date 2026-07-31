import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { MenuItem } from '@/data/content';

interface MenuCardProps {
  item: MenuItem;
  index?: number;
}

export function MenuCard({ item, index = 0 }: MenuCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl glass"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
        {item.signature && (
          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full glass-strong px-3 py-1">
            <Star size={11} className="fill-gold text-gold" />
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-gold">Signature</span>
          </div>
        )}
      </div>

      <div className="relative p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl font-light text-cream">{item.name}</h3>
          <span className="shrink-0 font-serif text-xl gold-text">{item.price}</span>
        </div>
        <p className="mt-3 font-sans text-sm font-light leading-relaxed text-cream/50">
          {item.description}
        </p>
        <div className="mt-5 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold/50 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
      </div>
    </motion.article>
  );
}
