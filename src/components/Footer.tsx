'use client';

import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { CLUB } from '@/data/club';
import { useLead } from './ModalContext';

const NAV = [
  { href: '#about', label: 'О клубе' },
  { href: '#zones', label: 'Направления' },
  { href: '#membership', label: 'Карты' },
  { href: '#schedule', label: 'Расписание' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Footer() {
  const { openLead } = useLead();
  return (
    <footer className="relative bg-[#060608] pb-10 pt-20 text-paper">
      <div className="gold-rule absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_.7fr_.8fr]">
          <div>
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-gold/40 bg-[#0E0E11]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="images/logo.png" alt="" className="h-full w-full scale-[2.1] object-cover mix-blend-screen" />
              </div>
              <div>
                <div className="font-display text-[28px] font-semibold uppercase tracking-[0.04em]">
                  VIP <span className="gold-text">GYM</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-paper/40">Ульяновск</div>
              </div>
            </div>
            <p className="mt-6 max-w-[380px] text-[13px] font-light leading-[1.85] text-paper/50">
              {CLUB.address}
              <br />
              {CLUB.scheduleShort}
            </p>
            <a href={CLUB.tel} className="mt-5 inline-flex items-center gap-2 font-display text-[28px] font-semibold uppercase text-paper transition-colors hover:text-gold-light">
              {CLUB.phoneDisplay}
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </a>
          </div>

          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">Навигация</div>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-[13px] text-paper/60 transition-colors hover:text-gold-light">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">Связь</div>
            <div className="mt-5 flex flex-col gap-3">
              <a href={CLUB.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-gold/20 px-4 py-3 text-[13px] text-paper/75 transition-colors hover:border-gold/60 hover:text-paper">
                Telegram <ArrowUpRight className="h-4 w-4 text-gold" />
              </a>
              <a href={CLUB.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-gold/20 px-4 py-3 text-[13px] text-paper/75 transition-colors hover:border-gold/60 hover:text-paper">
                WhatsApp <ArrowUpRight className="h-4 w-4 text-gold" />
              </a>
              <a href={CLUB.vk} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-gold/20 px-4 py-3 text-[13px] text-paper/75 transition-colors hover:border-gold/60 hover:text-paper">
                ВКонтакте <ArrowUpRight className="h-4 w-4 text-gold" />
              </a>
              <button
                type="button"
                onClick={() => openLead('Записаться на визит')}
                className="btn-gold mt-2 rounded-xl py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
              >
                Записаться на визит
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-gold/15 pt-7 text-[11px] text-paper/35 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} VIP GYM · {CLUB.legal.name} · ОГРН {CLUB.legal.ogrn} · ИНН {CLUB.legal.inn}</span>
          <a href="#top" className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-paper/50 transition-colors hover:text-gold-light">
            Наверх <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
