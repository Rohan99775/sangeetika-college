"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Language = "hi" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: <T>(content: { hi: T; en: T }) => T;
}

const STORAGE_KEY = "sangeetika-lang";

let currentLang: Language = "hi";
let hydratedFromStorage = false;
const listeners = new Set<() => void>();

function readInitialClientLang(): Language {
  if (typeof window === "undefined") {
    return "hi";
  }
  if (!hydratedFromStorage) {
    hydratedFromStorage = true;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "hi" || saved === "en") {
        currentLang = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
  }
  return currentLang;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setStoreLang(next: Language): void {
  if (currentLang === next) return;
  currentLang = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }
  listeners.forEach((listener) => listener());
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function getServerSnapshot(): Language {
  return "hi";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Language>(
    subscribe,
    readInitialClientLang,
    getServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setStoreLang(next);
  }, []);

  const toggleLang = useCallback(() => {
    setStoreLang(currentLang === "hi" ? "en" : "hi");
  }, []);

  const t = useCallback(
    <T,>(content: { hi: T; en: T }): T => content[lang],
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, setLang, toggleLang, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
