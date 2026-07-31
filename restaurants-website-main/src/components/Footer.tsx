import { useState } from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import type { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 700));
    setStatus('done');
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-gold/10 bg-ink-800">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-serif text-2xl tracking-[0.25em] gold-text">AURELIA</h3>
            <p className="mt-5 max-w-xs font-sans text-sm font-light leading-relaxed text-cream/50">
              A modern fine dining experience where seasonal purity meets cinematic luxury.
            </p>
            <div className="mt-6 flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold/80">Explore</h4>
            <ul className="mt-5 space-y-3">
              {(['home', 'about', 'menu', 'chef', 'gallery'] as PageId[]).map((p) => (
                <li key={p}>
                  <button
                    onClick={() => onNavigate(p)}
                    className="font-sans text-sm font-light text-cream/60 transition-colors hover:text-gold"
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold/80">Contact</h4>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 font-sans text-sm font-light text-cream/60">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold/60" />
                12 Rue de l'Étoile, Paris 75008
              </li>
              <li className="flex items-center gap-3 font-sans text-sm font-light text-cream/60">
                <Phone size={15} className="shrink-0 text-gold/60" />
                +33 1 42 00 00 00
              </li>
              <li className="flex items-center gap-3 font-sans text-sm font-light text-cream/60">
                <Mail size={15} className="shrink-0 text-gold/60" />
                reservations@aurelia.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold/80">Newsletter</h4>
            <p className="mt-5 font-sans text-sm font-light text-cream/50">
              Join our list for exclusive menus and private events.
            </p>
            <form onSubmit={subscribe} className="mt-4">
              <div className="flex items-center gap-2 border-b border-gold/20 pb-2 transition-colors focus-within:border-gold/60">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full bg-transparent font-sans text-sm font-light text-cream placeholder:text-cream/30 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'done'}
                  className="shrink-0 text-gold transition-transform hover:scale-110 disabled:opacity-50"
                  aria-label="Subscribe"
                >
                  {status === 'done' ? <Check size={18} /> : <Send size={16} />}
                </button>
              </div>
              {status === 'done' && (
                <p className="mt-2 font-sans text-xs text-gold/80">Welcome to Aurelia. You are on the list.</p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 sm:flex-row">
          <p className="font-sans text-xs font-light text-cream/40">
            © {new Date().getFullYear()} Aurelia. All rights reserved.
          </p>
          <p className="font-sans text-xs font-light tracking-[0.2em] text-cream/40">
            CRAFTED WITH INTENTION
          </p>
        </div>
      </div>
    </footer>
  );
}
