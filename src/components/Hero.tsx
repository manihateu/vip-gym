'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { CLUB } from '@/data/club';
import { useLead } from './ModalContext';
import { EASE, Eyebrow } from './Motion';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { openLead } = useLead();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yMain = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const yBadge = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-ink pt-[76px]">
      {/* Strict architectural backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gold/20" />
        <div className="absolute right-[8%] top-28 hidden select-none font-display text-[clamp(8rem,20vw,20rem)] font-bold uppercase leading-none tracking-[-0.04em] text-white/[0.025] xl:block">
          VIP GYM
        </div>
        <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-gold/15 lg:block" style={{ left: '50%' }} />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:px-12 lg:pb-28 lg:pt-20">
        {/* Left — monumental statement */}
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <Eyebrow>
              <span className="inline-block whitespace-nowrap">Фитнес-клуб · Ульяновск</span>{' '}
              <span className="inline-block whitespace-nowrap">· пер. Робеспьера, 9</span>
            </Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="mt-7 font-display text-[clamp(2.5rem,8vw,7.2rem)] font-semibold uppercase leading-[0.9] tracking-[-0.01em] text-paper"
          >
            Сила
            <br />
            <span className="gold-text">и дисциплина</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            className="mt-8 flex max-w-[540px] flex-col gap-5"
          >
            <div className="h-[2px] w-20 bg-gold" />
            <p className="text-[15px] font-normal leading-[1.8] text-paper/70 sm:text-[16px]">
              Просторный тренажёрный зал, групповые программы, персональный тренинг, кроссфит- и кардио-зоны.
              Закрытый клуб в центре Ульяновска для тех, кто тренируется со смыслом.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => openLead('Записаться на визит')}
              className="btn-gold group flex items-center gap-3 rounded-xl px-7 py-4 text-[12px] font-bold uppercase tracking-[0.14em]"
            >
              Записаться на визит
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a
              href="#gallery"
              className="btn-ghost flex items-center gap-2 rounded-xl px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper"
            >
              Смотреть зал
              <ArrowDownRight className="h-4 w-4 text-gold" />
            </a>
          </motion.div>

          {/* Numeric facts strip */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.48, ease: EASE }}
            className="mt-12 grid max-w-[560px] grid-cols-2 gap-px overflow-hidden rounded-xl border border-gold/25 bg-gold/20 sm:grid-cols-4"
          >
            {[
              { value: '5.0', label: 'на Яндекс.Картах' },
              { value: '214', label: 'отзыва гостей' },
              { value: '06', label: 'зон и направлений' },
              { value: '23:00', label: 'закрытие в будни' },
            ].map((item) => (
              <div key={item.label} className="bg-[#0B0B0E] px-4 py-5">
                <div className="font-display text-[30px] font-semibold uppercase leading-none text-paper">
                  {item.value}
                </div>
                <div className="mt-2 break-words text-[9px] leading-snug uppercase tracking-[0.08em] text-paper/45 sm:text-[10px] sm:tracking-[0.14em]">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — levitating sports collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
          className="relative mx-auto h-[440px] w-full max-w-[540px] sm:h-[560px] lg:h-[620px]"
        >
          <div className="absolute left-5 top-5 h-[78%] w-[80%] rounded-[20px] border border-gold/40" />

          <motion.div style={{ y: yMain }} className="levitate absolute left-0 top-0 h-[78%] w-[80%]">
            <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-gold/35 bg-ink-card shadow-levitate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/gallery/vip-gym-12.webp"
                alt="Тренажёрный зал VIP GYM"
                className="h-full w-full object-cover contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    Тренажёрный зал
                  </span>
                  <p className="mt-1 font-display text-[22px] font-semibold uppercase tracking-[0.04em] text-paper">
                    Силовая база
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/50 bg-ink/70 backdrop-blur-md">
                  <ArrowUpRight className="h-4 w-4 text-gold-light" />
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div style={{ y: ySmall }} className="levitate-sm absolute bottom-0 right-0 h-[46%] w-[46%]">
            <div className="relative h-full w-full overflow-hidden rounded-[16px] border border-gold/45 bg-ink-card shadow-levitate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/gallery/vip-gym-14.webp"
                alt="Оборудование VIP GYM"
                className="h-full w-full object-cover contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/70 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div
            style={{ y: yBadge }}
            className="absolute -right-1 top-[16%] z-20 flex items-center gap-3 rounded-xl border border-gold/50 bg-[#101014] px-4 py-3 shadow-levitate sm:top-[12%]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15">
              <Star className="h-5 w-5 fill-gold text-gold" />
            </span>
            <div>
              <div className="font-display text-[26px] font-semibold uppercase leading-none text-paper">5.0</div>
              <div className="mt-1 text-[9px] uppercase tracking-[0.18em] text-paper/55">Яндекс.Карты</div>
            </div>
          </motion.div>

          <div className="absolute bottom-[10%] left-[-2%] z-20 flex items-center gap-2.5 rounded-xl border border-gold/35 bg-[#101014]/95 px-4 py-3 shadow-levitate backdrop-blur-xl">
            <MapPin className="h-4 w-4 text-gold" />
            <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-paper/85">{CLUB.shortAddress}</span>
          </div>

          <div className="absolute left-0 top-0 z-20 flex items-center gap-2 rounded-xl border border-gold/30 bg-[#101014] px-3.5 py-2 shadow-levitate">
            <Clock className="h-3.5 w-3.5 text-gold" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-paper/75">Ежедневно</span>
          </div>
        </motion.div>
      </div>

      <div className="gold-rule" />
    </section>
  );
}
