'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { CLUB, REVIEWS } from '@/data/club';
import { EASE, Eyebrow, Reveal } from './Motion';

export default function Reviews() {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? REVIEWS : REVIEWS.slice(0, 4);

  return (
    <section id="reviews" className="bg-ink px-3 py-6 sm:px-5 sm:py-8">
      <div className="mx-auto max-w-[1400px] rounded-[24px] bg-paper px-6 py-16 text-ink sm:px-12 sm:py-20 lg:px-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal><Eyebrow dark>Отзывы гостей</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.4vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em]">
                Рейтинг <span className="text-gold-dark">5.0</span>
                <br />
                Подтверждён отзывами
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 rounded-[16px] border border-ink/15 bg-white/85 p-8">
                <div className="flex items-center gap-4">
                  <div className="font-display text-[82px] font-semibold uppercase leading-none text-ink">
                    5.0
                  </div>
                  <div>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <div className="mt-2 text-[12px] font-semibold text-ink/80">на Яндекс.Картах</div>
                    <div className="mt-1 text-[12px] text-ink/50">{CLUB.reviewCount} отзывов</div>
                  </div>
                </div>
                <a
                  href={CLUB.yandexMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex items-center justify-between rounded-xl bg-ink px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-paper transition-all hover:-translate-y-0.5 hover:bg-[#1B1B20]"
                >
                  Все отзывы на Яндекс.Картах
                  <ArrowUpRight className="h-4 w-4 text-gold-light" />
                </a>
              </div>
            </Reveal>
          </div>

          <div>
            <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {shown.map((review, i) => (
                  <motion.article
                    key={review.author + review.date}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.25), ease: EASE }}
                    className="lux-card flex flex-col rounded-[14px] border border-ink/15 bg-white/80 p-7"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className="h-3.5 w-3.5 fill-gold text-gold" />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-gold/50" strokeWidth={1.4} />
                    </div>
                    <p className="mt-5 flex-1 text-[13px] font-light leading-[1.8] text-ink/75">
                      {review.text}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                      <span className="text-[13px] font-semibold text-ink">{review.author}</span>
                      <span className="text-[11px] text-ink/40">{review.date}</span>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {!expanded && REVIEWS.length > 4 && (
              <Reveal>
                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="btn-ink rounded-xl px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em]"
                  >
                    Показать ещё отзывы
                  </button>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
