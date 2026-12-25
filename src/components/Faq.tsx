'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQ } from '@/data/club';
import { useLead } from './ModalContext';
import { EASE, Eyebrow, Reveal } from './Motion';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const { openLead } = useLead();

  return (
    <section id="faq" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal><Eyebrow>Частые вопросы</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.4vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em]">
                Вопросы
                <br />
                <span className="gold-text">и ответы</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[360px] text-[15px] font-light leading-[1.85] text-paper/60">
                Остались вопросы? Администратор ответит по телефону или в мессенджере.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <button
                type="button"
                onClick={() => openLead('Вопрос о клубе')}
                className="btn-gold mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em]"
              >
                Задать вопрос
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </Reveal>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={item.q} delay={i * 0.04} y={20}>
                  <div
                    className={`overflow-hidden rounded-[14px] border transition-colors duration-400 ${
                      isOpen ? 'border-gold/50 bg-[#141318]' : 'border-gold/15 bg-[#101014] hover:border-gold/35'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-8 sm:py-6"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-[22px] font-semibold uppercase leading-snug tracking-[0.01em] text-paper sm:text-[25px]">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-400 ${
                          isOpen ? 'rotate-180 border-gold bg-gold text-ink' : 'border-gold/25 text-gold'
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
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-gold/15 px-6 pb-6 pt-5 text-[14px] font-light leading-[1.85] text-paper/68 sm:px-8">
                            {item.a}
                          </p>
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
