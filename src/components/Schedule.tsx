'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { CLUB, SCHEDULE } from '@/data/club';
import { useLead } from './ModalContext';
import { Eyebrow, Reveal } from './Motion';

const TZ = 'Europe/Ulyanovsk';
const JS_DAY: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export default function Schedule() {
  const { openLead } = useLead();
  const [now, setNow] = useState<{ day: number; minutes: number } | null>(null);

  useEffect(() => {
    const update = () => {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ,
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(new Date());
      const dayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
      const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
      const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
      setNow({ day: JS_DAY[dayStr] ?? 1, minutes: h * 60 + m });
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  const today = now?.day;
  const current = today !== undefined ? SCHEDULE.find((s) => s.weekday === today) : undefined;
  const isOpen = current && now ? now.minutes >= current.open * 60 && now.minutes < current.close * 60 : null;

  return (
    <section id="schedule" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="gold-rule absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal><Eyebrow>Режим работы</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.4vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em]">
                График <span className="gold-text">клуба</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[420px] text-[15px] font-light leading-[1.85] text-paper/60">
                Утренние и вечерние тренировки в будни, полный день на выходных — приходите
                в удобное время.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 rounded-[16px] border border-gold/25 bg-[#111114] p-7">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    {isOpen && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                    )}
                    <span className={`relative inline-flex h-3 w-3 rounded-full ${isOpen === false ? 'bg-paper/30' : 'bg-gold'}`} />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {isOpen === null ? 'График клуба' : isOpen ? 'Открыто сейчас' : 'Сейчас закрыто'}
                  </span>
                </div>
                <div className="mt-5 font-display text-[44px] font-semibold uppercase leading-none text-paper">
                  {current ? current.hours : '08:00–23:00'}
                </div>
                <div className="mt-2 text-[12px] text-paper/45">
                  {current ? `Сегодня · ${current.day.toLowerCase()}` : 'По ульяновскому времени'}
                </div>
                <div className="mt-6 flex items-center gap-2 border-t border-gold/15 pt-5 text-[12px] text-paper/65">
                  <MapPin className="h-4 w-4 text-gold" />
                  {CLUB.shortAddress}, {CLUB.city}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-[16px] border border-gold/20 bg-[#101014]">
              <div className="flex items-center justify-between border-b border-gold/15 px-4 py-5 sm:px-7">
                <span className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper/55">
                  <Clock className="h-4 w-4 text-gold" /> Часы работы
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light">UTC+4</span>
              </div>
              <div className="divide-y divide-gold/10">
                {SCHEDULE.map((row, i) => {
                  const active = row.weekday === today;
                  return (
                    <motion.div
                      key={row.day}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-4 transition-colors sm:flex-nowrap sm:px-7 sm:py-5 ${
                        active ? 'bg-gold/10' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-4">
                        <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-[11px] font-bold uppercase tracking-wider ${
                          active ? 'bg-gold text-ink' : 'border border-gold/20 text-paper/50'
                        }`}>
                          {row.short}
                        </span>
                        <span className={`text-[13px] sm:text-[14px] ${active ? 'font-semibold text-paper' : 'text-paper/65'}`}>
                          {row.day}
                          {active && (
                            <span className="ml-2 rounded-full border border-gold/40 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-gold-light sm:ml-3">
                              сегодня
                            </span>
                          )}
                        </span>
                      </div>
                      <span className={`ml-auto font-display text-[18px] font-medium tracking-wide sm:ml-0 sm:text-[22px] md:text-[24px] ${active ? 'text-gold-light' : 'text-paper/85'}`}>
                        {row.hours}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
              <div className="border-t border-gold/15 p-6">
                <button
                  type="button"
                  onClick={() => openLead('Записаться на удобное время')}
                  className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl py-4 text-[12px] font-bold uppercase tracking-[0.14em]"
                >
                  Записаться в клуб
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
