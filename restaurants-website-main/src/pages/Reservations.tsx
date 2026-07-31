import { useState } from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '@/components/AnimatedText';
import { Reveal } from '@/components/Reveal';
import { reservationBg } from '@/data/content';
import { Check, Calendar, Clock, Users, User, Mail, Phone, MessageSquare, Loader2 } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  specialRequests: string;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  guests?: string;
  date?: string;
  time?: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  guests: '',
  date: '',
  time: '',
  specialRequests: '',
};

const timeSlots = [
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
];

export function Reservations() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const today = new Date().toISOString().split('T')[0];

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.email.trim()) {
      e.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email';
    }
    if (!form.phone.trim()) {
      e.phone = 'Please enter your phone number';
    } else if (form.phone.replace(/\D/g, '').length < 7) {
      e.phone = 'Please enter a valid phone number';
    }
    if (!form.guests) e.guests = 'Select party size';
    else if (parseInt(form.guests) < 1 || parseInt(form.guests) > 20) e.guests = '1–20 guests';
    if (!form.date) e.date = 'Select a date';
    if (!form.time) e.time = 'Select a time';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 900));
    setStatus('success');
    setForm(initialForm);
  };

  const update = (field: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field as keyof Errors]) {
      setErrors((e) => ({ ...e, [field]: undefined }));
    }
  };

  const fieldClass = (hasError?: string) =>
    `w-full bg-transparent border-b py-3 pl-10 pr-3 font-sans text-sm font-light text-cream placeholder:text-cream/30 focus:outline-none transition-colors ${
      hasError ? 'border-red-400/60' : 'border-gold/20 focus:border-gold/60'
    }`;

  return (
    <div className="pt-24">
      {/* HEADER */}
      <section className="relative flex h-[55vh] min-h-[460px] items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img src={reservationBg} alt="Candlelit table" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/50 to-ink-900" />
        <div className="relative z-10 px-6 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.5em] text-gold/80">Book Your Evening</p>
          <h1 className="mt-5 font-serif text-6xl font-light text-cream sm:text-7xl md:text-8xl">
            <SplitText text="Reservations" delay={0.3} />
          </h1>
        </div>
      </section>

      {/* FORM */}
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/5 blur-[120px]" />
        <div className="relative mx-auto max-w-2xl px-6">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl glass-strong p-12 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-gold">
                <Check size={28} />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-light text-cream">Reservation Received</h2>
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-cream/50">
                Thank you. We have received your request and will confirm your table by email
                within 24 hours. We look forward to welcoming you to Aurelia.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="btn-outline-gold mt-8 px-8 py-3 font-sans text-[11px] uppercase tracking-[0.25em]"
              >
                Make Another Reservation
              </button>
            </motion.div>
          ) : (
            <Reveal>
              <form onSubmit={handleSubmit} className="rounded-2xl glass p-8 sm:p-10" noValidate>
                <div className="text-center">
                  <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold/80">Begin Your Evening</span>
                  <h2 className="mt-4 font-serif text-3xl font-light text-cream sm:text-4xl">
                    Reserve a Table
                  </h2>
                  <p className="mt-3 font-sans text-sm font-light text-cream/50">
                    We hold a limited number of tables each evening. Reservations are recommended.
                  </p>
                </div>

                <div className="mt-10 space-y-6">
                  {/* Name */}
                  <div>
                    <div className="relative">
                      <User size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold/50" />
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder="Full name"
                        className={fieldClass(errors.name)}
                      />
                    </div>
                    {errors.name && <p className="mt-1.5 pl-10 font-sans text-xs text-red-400/80">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <div className="relative">
                      <Mail size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold/50" />
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        placeholder="Email address"
                        className={fieldClass(errors.email)}
                      />
                    </div>
                    {errors.email && <p className="mt-1.5 pl-10 font-sans text-xs text-red-400/80">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <div className="relative">
                      <Phone size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold/50" />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        placeholder="Phone number"
                        className={fieldClass(errors.phone)}
                      />
                    </div>
                    {errors.phone && <p className="mt-1.5 pl-10 font-sans text-xs text-red-400/80">{errors.phone}</p>}
                  </div>

                  {/* Guests + Date */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <div className="relative">
                        <Users size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold/50" />
                        <select
                          value={form.guests}
                          onChange={(e) => update('guests', e.target.value)}
                          className={`${fieldClass(errors.guests)} appearance-none`}
                        >
                          <option value="" className="bg-ink-800">Guests</option>
                          {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n} className="bg-ink-800">{n} {n === 1 ? 'guest' : 'guests'}</option>
                          ))}
                        </select>
                      </div>
                      {errors.guests && <p className="mt-1.5 pl-10 font-sans text-xs text-red-400/80">{errors.guests}</p>}
                    </div>

                    <div>
                      <div className="relative">
                        <Calendar size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold/50" />
                        <input
                          type="date"
                          min={today}
                          value={form.date}
                          onChange={(e) => update('date', e.target.value)}
                          className={`${fieldClass(errors.date)} [color-scheme:dark]`}
                        />
                      </div>
                      {errors.date && <p className="mt-1.5 pl-10 font-sans text-xs text-red-400/80">{errors.date}</p>}
                    </div>
                  </div>

                  {/* Time */}
                  <div>
                    <div className="relative">
                      <Clock size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold/50" />
                      <select
                        value={form.time}
                        onChange={(e) => update('time', e.target.value)}
                        className={`${fieldClass(errors.time)} appearance-none`}
                      >
                        <option value="" className="bg-ink-800">Preferred time</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t} className="bg-ink-800">{t}</option>
                        ))}
                      </select>
                    </div>
                    {errors.time && <p className="mt-1.5 pl-10 font-sans text-xs text-red-400/80">{errors.time}</p>}
                  </div>

                  {/* Special Requests */}
                  <div>
                    <div className="relative">
                      <MessageSquare size={16} className="absolute left-0 top-4 text-gold/50" />
                      <textarea
                        value={form.specialRequests}
                        onChange={(e) => update('specialRequests', e.target.value)}
                        placeholder="Special requests (dietary needs, occasion, seating preference)"
                        rows={3}
                        className="w-full resize-none bg-transparent border-b border-gold/20 py-3 pl-10 pr-3 font-sans text-sm font-light text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold/60 transition-colors"
                      />
                    </div>
                  </div>
                </div>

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
                    'Confirm Reservation'
                  )}
                </button>
              </form>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}
