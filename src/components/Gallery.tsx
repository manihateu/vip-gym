'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PHOTOS } from '@/data/club';
import { EASE, Eyebrow, Reveal } from './Motion';

type Filter = 'all' | 'landscape' | 'portrait';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Все фото' },
  { id: 'landscape', label: 'Зал и оборудование' },
  { id: 'portrait', label: 'Детали' },
];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const list = PHOTOS.filter((p) => filter === 'all' || p.orientation === filter);
  const visible = showAll || filter !== 'all' ? list : list.slice(0, 10);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i - 1 + list.length) % list.length));
  }, [list.length]);
  const next = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i + 1) % list.length));
  }, [list.length]);

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, close, prev, next]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="sport-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow>Галерея · Настоящие фото клуба</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,5.4vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em]">
                Зал <span className="gold-text">в деталях</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-lg border px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${
                    filter === f.id
                      ? 'border-gold bg-gold text-ink'
                      : 'border-gold/25 text-paper/65 hover:border-gold/70 hover:text-paper'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((photo, i) => {
              const indexInFull = PHOTOS.indexOf(photo);
              return (
                <motion.button
                  key={photo.src}
                  layout
                  type="button"
                  onClick={() => setLightbox(i)}
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.55, delay: Math.min(i * 0.035, 0.35), ease: EASE }}
                  className={`gallery-item group relative overflow-hidden rounded-[14px] border border-gold/20 bg-ink-card text-left hover:border-gold/70 ${
                    photo.orientation === 'portrait' ? 'row-span-2 aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                  aria-label={`Открыть фото ${i + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={`VIP GYM — фото клуба ${indexInFull + 1}`}
                    loading="eager"
                    className="h-full w-full object-cover contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-lg border border-gold/50 bg-ink/80 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <Expand className="h-4 w-4 text-gold-light" />
                  </span>
                  <span className="absolute left-4 top-4 rounded-md bg-ink/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-light opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover:opacity-100">
                    {String(indexInFull + 1).padStart(2, '0')} / {PHOTOS.length}
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filter === 'all' && !showAll && list.length > 10 && (
          <Reveal>
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="btn-ghost flex items-center gap-2 rounded-xl px-8 py-4 text-[12px] font-bold uppercase tracking-[0.14em]"
              >
                Показать все {PHOTOS.length} фото
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </button>
            </div>
          </Reveal>
        )}
      </div>

      <AnimatePresence>
        {lightbox !== null && list[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050506]/96 p-4 backdrop-blur-2xl sm:p-10"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-ink/80 text-paper transition-colors hover:border-gold hover:text-gold-light"
              aria-label="Закрыть просмотр"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="absolute left-5 top-7 text-[11px] font-bold uppercase tracking-[0.24em] text-gold-light">
              {String(lightbox + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl border border-gold/30 bg-ink/80 text-paper transition-colors hover:border-gold hover:text-gold-light sm:left-7"
              aria-label="Предыдущее фото"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={list[lightbox].src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="max-h-[82vh] max-w-[92vw] overflow-hidden rounded-[14px] border border-gold/30 shadow-levitate"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={list[lightbox].src}
                alt={`VIP GYM — фото ${lightbox + 1}`}
                className="max-h-[82vh] w-auto object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl border border-gold/30 bg-ink/80 text-paper transition-colors hover:border-gold hover:text-gold-light sm:right-7"
              aria-label="Следующее фото"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
