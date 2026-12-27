'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import type { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 34,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-[7px] h-px w-8 shrink-0 bg-gold" />
      <span
        className={`min-w-0 text-[10px] font-bold uppercase leading-relaxed tracking-[0.12em] sm:text-[11px] sm:tracking-[0.18em] ${dark ? 'text-[#8A6E32]' : 'text-gold-light'}`}
      >
        {children}
      </span>
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#9C7A32] via-[#F0D89E] to-[#C9A24B]"
    />
  );
}
