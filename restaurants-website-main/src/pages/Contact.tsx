import { useState } from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '@/components/AnimatedText';
import { Reveal } from '@/components/Reveal';
import { MapPin, Phone, Mail, Clock, Send, Check, Loader2 } from 'lucide-react';
import type { PageId } from '@/components/Navbar';

interface ContactProps {
  onNavigate: (page: PageId) => void;
}

export function Contact({ onNavigate }: ContactProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email');
      return;
    }
    setError('');
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 800));
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
  };

  const info = [
    { icon: MapPin, label: 'Address', value: '12 Rue de l\'Étoile, Paris 75008, France' },
    { icon: Phone, label: 'Phone', value: '+33 1 42 00 00 00' },
    { icon: Mail, label: 'Email', value: 'reservations@aurelia.com' },
    { icon: Clock, label: 'Hours', value: 'Tue–Sun · 6:00 PM – 11:00 PM' },
  ];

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
            src="https://images.pexels.com/photos/15113069/pexels-photo-15113069.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Aurelia contact"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/50 to-ink-900" />
        <div className="relative z-10 px-6 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80">Get in Touch</p>
          <h1 className="mt-5 font-serif text-6xl font-light text-cream sm:text-7xl md:text-8xl">
            <SplitText text="Contact" delay={0.3} />
          </h1>
        </div>
      </section>

      {/* INFO + FORM */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          {/* INFO */}
          <div>
            <Reveal>
              <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">Reach Us</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
                We would love to hear from you.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 font-sans text-sm font-light leading-relaxed text-cream/50 sm:text-base">
                For reservations, private events, press inquiries, or simply to say hello —
                our team is at your service. Every message is read with care.
              </p>
            </Reveal>

            <div className="mt-10 space-y-5">
              {info.map((item, i) => (
                <Reveal key={item.label} delay={0.1 * i}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <item.icon size={17} />
                    </div>
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold/70">{item.label}</p>
                      <p className="mt-1 font-sans text-sm font-light text-cream/70">{item.value}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* FORM */}
          <Reveal delay={0.2}>
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl glass-strong p-12 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Check size={28} />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-light text-cream">Message Sent</h3>
                <p className="mt-3 font-sans text-sm font-light text-cream/50">
                  Thank you for reaching out. We will respond within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="btn-outline-gold mt-8 px-8 py-3 font-sans text-[11px] uppercase tracking-[0.25em]"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl glass p-8 sm:p-10" noValidate>
                <h3 className="font-serif text-2xl font-light text-cream">Send a Message</h3>

                <div className="mt-8 space-y-6">
                  <div>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full border-b border-gold/20 bg-transparent py-3 font-sans text-sm font-light text-cream placeholder:text-cream/30 focus:border-gold/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Your email"
                      className="w-full border-b border-gold/20 bg-transparent py-3 font-sans text-sm font-light text-cream placeholder:text-cream/30 focus:border-gold/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Your message"
                      rows={5}
                      className="w-full resize-none border-b border-gold/20 bg-transparent py-3 font-sans text-sm font-light text-cream placeholder:text-cream/30 focus:border-gold/60 focus:outline-none"
                    />
                  </div>
                </div>

                {error && <p className="mt-4 font-sans text-xs text-red-400/80">{error}</p>}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-gold mt-8 flex w-full items-center justify-center gap-2 py-4 font-sans text-[11px] uppercase tracking-[0.25em] disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="relative pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="overflow-hidden rounded-2xl glass p-2">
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
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-gold/10 py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-serif text-4xl font-light text-cream sm:text-5xl">
              Or reserve your table now.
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
