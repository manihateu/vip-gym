'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PHOTOS, ZONES } from '@/data/club';
import { useLead } from './ModalContext';
import { EASE, Eyebrow, Reveal } from './Motion';

const ZONE_PHOTOS = [
  PHOTOS[0].src,
  PHOTOS[3].src,
  PHOTOS[1].src,
  PHOTOS[4].src,
  PHOTOS[9].src,
  PHOTOS[11].src,
];

export default function Zones() {
  const [open, setOpen] = useState<number | null>(0);
  const { openLead } = useLead();

  return (
    <section id="zones" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="sport-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow>Направления · Тренировочные зоны</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.4vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em]">
                Шесть зон.
                <br />
                <span className="gold-text">Один стандарт.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[420px] text-[15px] font-light leading-[1.85] text-paper/60">
                Силовые станции, свободные веса, групповые программы, кроссфит и кардио — всё в одном клубе
                в центре Ульяновска. Раскройте направление, чтобы узнать подробнее.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <button
                type="button"
                onClick={() => openLead('Экскурсия по клубу')}
                className="btn-ghost mt-9 inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em]"
              >
                Записаться на экскурсию
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </button>
            </Reveal>
          </div>

          <div className="flex flex-col gap-3.5">
            {ZONES.map((zone, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={zone.index} delay={i * 0.05} y={24}>
                  <div
                    className={`overflow-hidden rounded-[14px] border transition-all duration-500 ${
                      isOpen
                        ? 'border-gold/55 bg-[#141318] shadow-[0_25px_60px_-28px_rgba(201,162,75,.28)]'
                        : 'border-gold/15 bg-[#101014] hover:border-gold/35 hover:-translate-y-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-7"
                      aria-expanded={isOpen}
                    >
                      <span className={`font-display text-[22px] font-medium transition-colors ${isOpen ? 'text-gold' : 'text-paper/35'}`}>
                        {zone.index}
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-[26px] font-semibold uppercase leading-tight tracking-[0.02em] text-paper sm:text-[30px]">
                          {zone.title}
                        </span>
                        <span className="mt-1 block text-[12px] tracking-[0.02em] text-paper/45">
                          {zone.subtitle}
                        </span>
                      </span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-400 ${
                          isOpen
                            ? 'rotate-180 border-gold bg-gold text-ink'
                            : 'border-gold/25 text-gold'
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 gap-6 border-t border-gold/15 px-6 pb-7 pt-6 sm:grid-cols-[1.25fr_.75fr] sm:px-8">
                            <div>
                              <p className="text-[14px] font-light leading-[1.85] text-paper/70">
                                {zone.text}
                              </p>
                              <div className="mt-5 flex flex-wrap gap-2">
                                {zone.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-gold/25 bg-gold/8 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.04em] text-gold-light"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="h-[170px] overflow-hidden rounded-xl border border-gold/20 bg-ink-card">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={ZONE_PHOTOS[i]}
                                alt={zone.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
