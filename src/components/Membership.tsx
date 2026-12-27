'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Dumbbell, Info } from 'lucide-react';
import { CLUB, MEMBERSHIPS } from '@/data/club';
import { useLead } from './ModalContext';
import { EASE, Eyebrow, Reveal } from './Motion';

export default function Membership() {
  const { openLead } = useLead();

  return (
    <section id="membership" className="bg-ink px-3 py-6 sm:px-5 sm:py-8">
      <div className="mx-auto max-w-[1400px] rounded-[24px] bg-paper px-6 py-16 text-ink sm:px-12 sm:py-20 lg:px-20 lg:py-28">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow dark>Форматы посещения · VIP GYM</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.6vw,5.2rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em]">
                Формат под <span className="text-gold-dark">вашу цель</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-[420px] text-[14px] font-light leading-[1.85] text-ink/65">
              Не навязываем готовые пакеты: администратор поможет выбрать формат и расскажет
              о действующих условиях при личном знакомстве с клубом.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {MEMBERSHIPS.map((m, i) => (
            <Reveal key={m.index} delay={i * 0.09} y={40}>
              {m.highlight ? (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: EASE }}
                  className="levitate relative flex h-full flex-col overflow-hidden rounded-[18px] border border-gold/60 bg-ink p-6 text-paper shadow-[0_35px_80px_-25px_rgba(0,0,0,.55)] sm:p-10 lg:p-6 xl:p-10"
                >
                  <div className="relative flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      {m.label}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/40 bg-gold/10">
                      <Dumbbell className="h-5 w-5 text-gold-light" strokeWidth={1.8} />
                    </span>
                  </div>
                  <div className="relative mt-8 font-display text-[clamp(1.5rem,4vw,2.375rem)] font-semibold uppercase leading-[1] text-paper lg:text-[clamp(1.5rem,2.3vw,2.375rem)]">
                    {m.name}
                  </div>
                  <p className="relative mt-4 text-[14px] font-light leading-[1.8] text-paper/65">
                    {m.text}
                  </p>
                  <div className="relative mt-8 flex-1 border-t border-gold/20 pt-6">
                    {m.features.map((f) => (
                      <div key={f} className="flex items-center gap-3 py-2 text-[13px] text-paper/85">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gold/15">
                          <Check className="h-3 w-3 text-gold-light" strokeWidth={2.5} />
                        </span>
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="relative mt-8">
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-paper/45">Стоимость</span>
                      <span className="font-display text-[20px] font-semibold uppercase tracking-[0.06em] text-gold-light">по запросу</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openLead(m.cta)}
                      className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl py-4 text-[12px] font-bold uppercase tracking-[0.14em]"
                    >
                      {m.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="lux-card flex h-full flex-col rounded-[18px] border border-ink/15 bg-white/80 p-6 sm:p-10 lg:p-6 xl:p-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                      {m.label}
                    </span>
                    <span className="font-display text-[22px] text-ink/25">{m.index}</span>
                  </div>
                  <div className="mt-8 break-words font-display text-[clamp(1.5rem,4vw,2.375rem)] font-semibold uppercase leading-[1] text-ink lg:text-[clamp(1.5rem,2.3vw,2.375rem)]">
                    {m.name}
                  </div>
                  <p className="mt-4 text-[14px] font-light leading-[1.8] text-ink/65">{m.text}</p>
                  <div className="mt-8 flex-1 border-t border-ink/10 pt-6">
                    {m.features.map((f) => (
                      <div key={f} className="flex items-center gap-3 py-2 text-[13px] text-ink/80">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gold/15">
                          <Check className="h-3 w-3 text-gold-dark" strokeWidth={2.5} />
                        </span>
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-ink/45">Стоимость</span>
                      <span className="font-display text-[20px] font-semibold uppercase tracking-[0.06em] text-ink/70">по запросу</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openLead(m.cta)}
                      className="btn-ink flex w-full items-center justify-center gap-2 rounded-xl py-4 text-[12px] font-semibold uppercase tracking-[0.14em]"
                    >
                      {m.cta}
                      <ArrowUpRight className="h-4 w-4 text-gold-light" />
                    </button>
                  </div>
                </div>
              )}
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 flex items-start gap-3 rounded-xl border border-ink/15 bg-paper-soft/70 px-5 py-4 text-[12px] leading-relaxed text-ink/60">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
            <span>
              Актуальные цены, сроки действия карт и специальные предложения уточняйте у администратора
              по телефону {CLUB.phoneDisplay} или в форме заявки — условия фиксируются при личном знакомстве.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
