'use client';

import { ArrowUpRight } from 'lucide-react';
import { STEPS } from '@/data/club';
import { useLead } from './ModalContext';
import { Eyebrow, Reveal } from './Motion';

export default function Steps() {
  const { openLead } = useLead();

  return (
    <section id="steps" className="bg-ink px-3 py-6 sm:px-5 sm:py-8">
      <div className="mx-auto max-w-[1400px] rounded-[24px] bg-paper px-6 py-16 text-ink sm:px-12 sm:py-20 lg:px-20 lg:py-28">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow dark>Первый визит</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.4vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em]">
                Четыре шага
                <br />
                <span className="text-gold-dark">до первой тренировки</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <button
              type="button"
              onClick={() => openLead('Записаться на визит')}
              className="btn-ink inline-flex items-center gap-3 rounded-xl px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em]"
            >
              Оставить заявку
              <ArrowUpRight className="h-4 w-4 text-gold-light" />
            </button>
          </Reveal>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
          <div className="pointer-events-none absolute left-8 right-8 top-11 hidden h-px bg-gradient-to-r from-gold/50 via-gold/25 to-gold/50 2xl:block" />
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.09} y={36}>
              <div className="lux-card group relative flex h-full flex-col rounded-[16px] border border-ink/15 bg-white/80 p-7 hover:bg-white">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-ink font-display text-[26px] font-semibold text-gold-light shadow-[0_14px_30px_-12px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:-translate-y-1.5">
                  {step.num}
                </div>
                <h3 className="mt-7 break-words font-display text-[clamp(1.15rem,2.6vw,1.65rem)] font-semibold uppercase leading-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-[13px] font-light leading-[1.8] text-ink/65">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
