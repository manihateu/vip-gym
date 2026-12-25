'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Phone, Send, X } from 'lucide-react';
import { CLUB } from '@/data/club';
import { EASE } from './Motion';

export default function LeadModal({
  open,
  initialInterest,
  onClose,
}: {
  open: boolean;
  initialInterest: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(initialInterest || 'Записаться на визит');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setInterest(initialInterest || 'Записаться на визит');
    if (open) { setSent(false); setError(''); }
  }, [initialInterest, open]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) { setError('Укажите ваше имя'); return; }
    if (phone.replace(/\D/g, '').length < 10) { setError('Укажите корректный номер телефона'); return; }
    setError('');
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050506]/85 p-4 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[520px] overflow-hidden rounded-[32px] border border-gold/40 bg-[#101014] p-7 text-paper shadow-[0_40px_100px_-20px_rgba(0,0,0,.8)] sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,.22),transparent_70%)] blur-xl" />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-paper/70 transition-colors hover:border-gold hover:text-paper"
              aria-label="Закрыть окно"
            >
              <X className="h-4 w-4" />
            </button>

            <AnimatePresence>
              {!sent ? (
                <motion.form key="mform" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">VIP GYM · Запись</span>
                  <h3 className="mt-3 font-display text-[38px] font-medium leading-tight">
                    Первый шаг — <span className="gold-text italic">знакомство</span>
                  </h3>
                  <p className="mt-2 text-[13px] font-light leading-relaxed text-paper/55">
                    Оставьте контакты, и администратор свяжется с вами.
                  </p>

                  <div className="mt-7 space-y-4">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ваше имя"
                      className="w-full rounded-[18px] border border-gold/20 bg-white/[0.04] px-5 py-4 text-[14px] text-paper placeholder:text-paper/30 focus:border-gold focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (___) ___-__-__"
                      className="w-full rounded-[18px] border border-gold/20 bg-white/[0.04] px-5 py-4 text-[14px] text-paper placeholder:text-paper/30 focus:border-gold focus:outline-none"
                    />
                    <input
                      type="text"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      placeholder="Что вас интересует"
                      className="w-full rounded-[18px] border border-gold/20 bg-white/[0.04] px-5 py-4 text-[14px] text-paper placeholder:text-paper/30 focus:border-gold focus:outline-none"
                    />
                  </div>

                  {error && <p className="mt-3 text-[12px] text-[#E9A18F]">{error}</p>}

                  <button
                    type="submit"
                    className="btn-gold mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[12px] font-bold uppercase tracking-[0.14em]"
                  >
                    Отправить заявку
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <p className="mt-4 text-center text-[11px] text-paper/40">
                    Нажимая «Отправить», вы соглашаетесь на обработку персональных данных
                  </p>
                  <div className="mt-5 flex items-center justify-center gap-5 border-t border-gold/15 pt-5 text-[12px] text-paper/60">
                    <a href={CLUB.tel} className="flex items-center gap-1.5 hover:text-gold-light">
                      <Phone className="h-3.5 w-3.5 text-gold" /> {CLUB.phoneDisplay}
                    </a>
                    <a href={CLUB.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-gold-light">
                      <Send className="h-3.5 w-3.5 text-gold" /> Telegram
                    </a>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="msuccess"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-full border border-gold/50 bg-gold/15">
                    <Check className="h-8 w-8 text-gold-light" />
                  </div>
                  <h3 className="mt-6 font-display text-[36px] font-medium">Заявка принята</h3>
                  <p className="mx-auto mt-3 max-w-[340px] text-[13px] font-light leading-[1.8] text-paper/65">
                    Спасибо! Администратор VIP GYM свяжется с вами в ближайшее время.
                  </p>
                  <a
                    href={CLUB.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    Написать в Telegram <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
