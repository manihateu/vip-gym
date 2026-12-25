'use client';

const ITEMS = [
  'Тренажёрный зал',
  'Йога в гамаках',
  'Сайкл',
  'Персональный тренинг',
  'Кроссфит-зона',
  'Кардио-зона',
  'Свободные веса',
  'Закрытый клуб',
];

export default function Ticker() {
  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-gold/25 bg-[#0D0D10] py-4" aria-hidden="true">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {ITEMS.map((item) => (
              <span key={item + copy} className="flex items-center">
                <span className="px-7 font-display text-[20px] font-semibold uppercase tracking-[0.12em] text-paper/80">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
