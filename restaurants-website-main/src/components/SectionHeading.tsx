import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}>
      <Reveal>
        <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-gold/50" />
          <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">{eyebrow}</span>
          <span className="h-px w-8 bg-gold/50" />
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p className="mt-5 font-sans text-sm font-light leading-relaxed text-cream/50 sm:text-base">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
