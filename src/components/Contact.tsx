'use client';

import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { CLUB } from '@/data/club';
import { EASE, Eyebrow, Reveal } from './Motion';

const INTERESTS = [
  'Записаться на визит',
  'Клубная карта',
  'Персональный тренинг',
  'Экскурсия по клубу',
  'Групповые программы',
  'Другой вопрос',
];

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [consent, setConsent] = useState(true);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) { setError('Пожалуйста, укажите ваше имя'); return; }
    if (phone.replace(/\D/g, '').length < 10) { setError('Укажите корректный номер телефона'); return; }
    if (!consent) { setError('Необходимо согласие на обработку данных'); return; }
    setError('');
    setSent(true);
  };

  return (
    <section id="contacts" className="bg-ink px-3 py-6 sm:px-5 sm:py-8">
      <div className="mx-auto max-w-[1400px] rounded-[24px] bg-paper px-6 py-16 text-ink sm:px-12 sm:py-20 lg:px-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 xl:grid-cols-[1fr_1fr] xl:gap-16">
          <div>
            <Reveal><Eyebrow dark>Контакты · Запись</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2rem,8vw,5.2rem)] font-semibold uppercase leading-[0.92] tracking-[0.01em] xl:text-[clamp(2.8rem,4.4vw,5.2rem)]">
                Приходите
                <br />
                <span className="text-gold-dark">тренироваться</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[430px] text-[15px] font-light leading-[1.85] text-ink/65">
                Оставьте заявку или свяжитесь с нами напрямую — расскажем о клубе, форматах карт
                и подберём удобное время для первого визита.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 space-y-3">
                <a
                  href={CLUB.tel}
                  className="lux-card flex items-center gap-4 rounded-[14px] border border-ink/15 bg-white/80 px-6 py-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-gold-light">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/45">Телефон</span>
                    <span className="mt-0.5 block break-words font-display text-[20px] font-semibold uppercase text-ink sm:text-[26px]">{CLUB.phoneDisplay}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-gold-dark" />
                </a>

                <a
                  href={CLUB.route}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lux-card flex items-center gap-4 rounded-[14px] border border-ink/15 bg-white/80 px-6 py-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-gold-light">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/45">Адрес</span>
                    <span className="mt-0.5 block break-words text-[14px] font-semibold text-ink sm:text-[15px]">{CLUB.address}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-gold-dark" />
                </a>

                <div className="flex items-center gap-4 rounded-[14px] border border-ink/15 bg-white/80 px-6 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-gold-light">
                    <Clock className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/45">Режим работы</span>
                    <span className="mt-0.5 block text-[14px] font-medium text-ink">
                      Пн–Пт 08:00–23:00 · Сб–Вс 09:00–21:00
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={CLUB.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white/70 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink transition-all hover:-translate-y-1 hover:border-gold-dark"
                >
                  <Send className="h-3.5 w-3.5 text-gold-dark" /> Telegram
                </a>
                <a
                  href={CLUB.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white/70 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink transition-all hover:-translate-y-1 hover:border-gold-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold-dark" /> WhatsApp
                </a>
                <a
                  href={CLUB.vk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white/70 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink transition-all hover:-translate-y-1 hover:border-gold-dark"
                >
                  VK
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold-dark" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Form card */}
          <Reveal delay={0.14}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[18px] border border-gold/40 bg-ink p-5 text-paper shadow-[0_35px_80px_-28px_rgba(0,0,0,.55)] sm:p-10">

              <AnimatePresence>
                {!sent ? (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="relative flex flex-1 flex-col"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                      Запись на визит
                    </span>
                    <h3 className="mt-3 font-display text-[clamp(1.8rem,5vw,2.25rem)] font-semibold uppercase leading-tight">
                      Оставьте контакты
                    </h3>
                    <p className="mt-2 text-[13px] font-light leading-relaxed text-paper/55">
                      Администратор свяжется с вами и подберёт удобное время.
                    </p>

                    <div className="mt-8 space-y-4">
                      <label className="block">
                        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50">Имя</span>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Как к вам обращаться"
                          className="w-full rounded-xl border border-gold/20 bg-white/[0.04] px-5 py-4 text-[14px] text-paper placeholder:text-paper/30 transition-colors focus:border-gold focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50">Телефон</span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+7 (___) ___-__-__"
                          className="w-full rounded-xl border border-gold/20 bg-white/[0.04] px-5 py-4 text-[14px] text-paper placeholder:text-paper/30 transition-colors focus:border-gold focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50">Интересует</span>
                        <select
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full appearance-none rounded-xl border border-gold/20 bg-[#141418] px-5 py-4 text-[14px] text-paper transition-colors focus:border-gold focus:outline-none"
                        >
                          {INTERESTS.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                      </label>
                    </div>

                    <label className="mt-6 flex cursor-pointer items-start gap-3 text-[11px] leading-relaxed text-paper/50">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#C9A24B]"
                      />
                      <span>Согласен(на) на обработку персональных данных для связи по заявке</span>
                    </label>

                    <AnimatePresence>
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 overflow-hidden text-[12px] text-[#E9A18F]"
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      className="btn-gold mt-7 flex w-full items-center justify-center gap-2.5 rounded-xl py-4 text-[12px] font-bold uppercase tracking-[0.14em]"
                    >
                      Отправить заявку
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <p className="mt-4 text-center text-[11px] text-paper/35">
                      Или напишите нам в{' '}
                      <a href={CLUB.telegram} target="_blank" rel="noopener noreferrer" className="text-gold-light underline underline-offset-4">Telegram</a>
                      {' '} /{' '}
                      <a href={CLUB.whatsapp} target="_blank" rel="noopener noreferrer" className="text-gold-light underline underline-offset-4">WhatsApp</a>
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="relative flex flex-1 flex-col items-center justify-center py-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
                      className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-gold/15"
                    >
                      <Check className="h-9 w-9 text-gold-light" strokeWidth={1.8} />
                    </motion.div>
                    <h3 className="mt-7 font-display text-[38px] font-semibold uppercase leading-tight">Заявка принята</h3>
                    <p className="mt-3 max-w-[340px] text-[14px] font-light leading-[1.8] text-paper/65">
                      Спасибо, {name.trim()}! Администратор VIP GYM свяжется с вами по номеру {phone}.
                      Для оперативной связи также можно написать в мессенджер.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <a
                        href={CLUB.telegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold rounded-xl px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                      >
                        Написать в Telegram
                      </a>
                      <button
                        type="button"
                        onClick={() => { setSent(false); setName(''); setPhone(''); }}
                        className="btn-ghost rounded-xl px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                      >
                        Новая заявка
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal delay={0.12}>
          <div className="mt-14 overflow-hidden rounded-[16px] border border-ink/15 bg-white">
            <iframe
              title="VIP GYM на карте — Ульяновск, переулок Робеспьера, 9"
              src={`https://yandex.ru/map-widget/v1/?pt=${CLUB.coords.lon},${CLUB.coords.lat}&z=16&l=map`}
              className="h-[340px] w-full border-0 grayscale-[0.35] contrast-[1.05] sm:h-[420px]"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
