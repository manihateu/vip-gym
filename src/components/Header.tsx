'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { CLUB } from '@/data/club';
import { useLead } from './ModalContext';
import { EASE } from './Motion';

const LINKS = [
  { href: '#about', label: 'О клубе' },
  { href: '#zones', label: 'Направления' },
  { href: '#membership', label: 'Карты' },
  { href: '#schedule', label: 'Расписание' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openLead } = useLead();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#08080A]/88 backdrop-blur-2xl border-b border-gold/20 shadow-[0_12px_40px_rgba(0,0,0,.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-2.5 px-4 sm:gap-5 sm:px-8 lg:px-8 xl:px-8 2xl:px-12">
          <a href="#top" className="group flex shrink-0 items-center gap-2.5 sm:gap-3.5" aria-label="VIP GYM — на главную">
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-gold/40 bg-[#0E0E11]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/logo.png"
                alt=""
                className="h-full w-full scale-[2.1] object-cover object-center mix-blend-screen transition-transform duration-500 group-hover:scale-[2.3]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-[20px] font-semibold leading-none tracking-[0.12em] text-paper sm:text-[22px]">
                VIP <span className="gold-text">GYM</span>
              </span>
              <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.3em] text-paper/45 sm:block xl:hidden 2xl:block">
                Ульяновск · пер. Робеспьера
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-0 xl:flex 2xl:gap-1" aria-label="Основная навигация">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-paper/70 transition-colors hover:text-paper 2xl:px-3.5 2xl:text-[12px] 2xl:tracking-[0.06em]"
              >
                {link.label}
                <span className="absolute bottom-0.5 left-4 right-4 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 xl:flex 2xl:gap-4">
            <a
              href={CLUB.tel}
              className="flex items-center gap-2 whitespace-nowrap text-[12px] font-medium tracking-wide text-paper/85 transition-colors hover:text-gold-light 2xl:text-[13px]"
            >
              <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={1.8} />
              {CLUB.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => openLead('Записаться на визит')}
              className="btn-gold flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] 2xl:px-5 2xl:text-[12px] 2xl:tracking-[0.12em]"
            >
              Записаться
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-[#111114]/80 text-paper xl:hidden"
            aria-label="Открыть меню"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-[#08080A] xl:hidden"
          >
            <div className="flex h-[76px] items-center justify-between px-5">
              <span className="font-display text-[22px] font-semibold tracking-[0.12em]">
                VIP <span className="gold-text">GYM</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 text-paper"
                aria-label="Закрыть меню"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1 px-5">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, ease: EASE }}
                  className="flex items-center justify-between border-b border-gold/15 py-4 font-display text-[32px] font-semibold uppercase tracking-[0.02em] text-paper"
                >
                  {link.label}
                  <ArrowUpRight className="h-5 w-5 text-gold" strokeWidth={1.5} />
                </motion.a>
              ))}
            </nav>

            <div className="mt-8 px-5">
              <button
                type="button"
                onClick={() => { setMenuOpen(false); openLead('Записаться на визит'); }}
                className="btn-gold w-full rounded-xl py-4 text-[13px] font-bold uppercase tracking-[0.15em]"
              >
                Записаться на визит
              </button>
              <a
                href={CLUB.tel}
                className="mt-4 block text-center text-[15px] font-medium text-paper/80"
              >
                {CLUB.phoneDisplay}
              </a>
              <p className="mt-2 text-center text-[12px] text-paper/45">{CLUB.address}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
