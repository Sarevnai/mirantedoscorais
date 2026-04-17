"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import QualificationModal from "./QualificationModal";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

interface ModalContextValue {
  open: () => void;
  close: () => void;
  isOpen: boolean;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function useQualificationModal(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useQualificationModal must be used inside ModalProvider");
  }
  return ctx;
}

export default function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) sessionStorage.setItem(key, value);
    }
  }, []);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <ModalContext.Provider value={{ open, close, isOpen }}>
      {children}
      <QualificationModal isOpen={isOpen} onClose={close} />
    </ModalContext.Provider>
  );
}
