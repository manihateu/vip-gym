'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import LeadModal from './LeadModal';

type ModalContextValue = { openLead: (interest?: string) => void; closeLead: () => void };
const ModalContext = createContext<ModalContextValue>({ openLead: () => {}, closeLead: () => {} });

export const useLead = () => useContext(ModalContext);

export default function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [interest, setInterest] = useState<string>('');

  const openLead = (value?: string) => {
    setInterest(value || '');
    setIsOpen(true);
  };
  const closeLead = () => setIsOpen(false);

  return (
    <ModalContext.Provider value={{ openLead, closeLead }}>
      {children}
      <LeadModal open={isOpen} initialInterest={interest} onClose={closeLead} />
    </ModalContext.Provider>
  );
}
