'use client';

import { motion } from 'framer-motion';
import { CarFront, CreditCard, KeyRound, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { CLUB } from '@/data/club';
import { EASE, Eyebrow, Reveal } from './Motion';

const EXTRA_ICONS: Record<string, typeof CarFront> = {
  Парковка: CarFront,
  'Оплата картой': CreditCard,
  'Ограниченный доступ': KeyRound,
  Сауна: Sparkles,
  'Личный тренер': UserRound,
};

export default function About() {
  return (
    <section id="about" className="bg-ink px-3 py-6 sm:px-5 sm:py-8">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[24px] bg-paper px-6 py-16 text-ink sm:px-12 sm:py-20 lg:px-20 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow dark>О клубе · VIP GYM · Ульяновск</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.6vw,5.2rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em] text-ink">
                Не просто зал.
                <br />
                <span className="text-gold-dark">Система тренировок.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-7 max-w-[540px] text-[15px] font-normal leading-[1.85] text-ink/75 sm:text-[16px]">
                {CLUB.description}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-2.5">
                {CLUB.extras.map((extra) => {
                  const Icon = EXTRA_ICONS[extra] || ShieldCheck;
                  return (
                    <span
                      key={extra}
                      className="flex items-center gap-2.5 rounded-lg border border-ink/15 bg-white/70 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink/80 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white"
                    >
                      <Icon className="h-4 w-4 text-gold-dark" strokeWidth={1.8} />
                      {extra}
                    </span>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-12 grid grid-cols-1 gap-6 border-t border-ink/15 pt-8 sm:grid-cols-3 sm:gap-4">
                {[
                  { n: '5.0', t: 'рейтинг на Яндекс.Картах' },
                  { n: '214', t: 'отзыва гостей' },
                  { n: '06', t: 'зон и направлений' },
                ].map((s) => (
                  <div key={s.t}>
                    <div className="font-display text-[42px] font-semibold uppercase leading-none text-ink sm:text-[54px]">
                      {s.n}
                    </div>
                    <div className="mt-2 break-words text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/50">{s.t}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-[540px] sm:h-[530px]">
            <div className="absolute -right-2 -top-2 h-[72%] w-[76%] rounded-[18px] border border-gold/70" />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="levitate absolute left-0 top-4 h-[72%] w-[76%] overflow-hidden rounded-[18px] bg-ink shadow-[0_35px_80px_-28px_rgba(0,0,0,.45)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/gallery/vip-gym-14.webp"
                alt="Тренажёрный зал VIP GYM"
                className="h-full w-full object-cover contrast-[1.06]"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.16, ease: EASE }}
              className="levitate-sm absolute bottom-0 right-0 h-[44%] w-[48%] overflow-hidden rounded-[14px] border-4 border-paper bg-ink shadow-[0_35px_80px_-25px_rgba(0,0,0,.45)]"
              style={{ ['--tilt' as string]: '-2deg' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/gallery/vip-gym-11.webp"
                alt="Зона клуба VIP GYM"
                className="h-full w-full object-cover contrast-[1.06]"
              />
            </motion.div>
            <div className="absolute bottom-[17%] left-[4%] z-20 rounded-lg bg-ink px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light shadow-levitate">
              Закрытый формат клуба
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
