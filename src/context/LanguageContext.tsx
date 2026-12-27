"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Lang = "ar" | "en";

interface LanguageContextValue {
  lang: Lang;
  isAr: boolean;
  isRtl: boolean;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: <T>(ar: T, en: T) => T;
}

const STORAGE_KEY = "powergym_lang";
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "en";
}

function getServerSnapshot(): Lang {
  return "en";
}

function applyDocumentLang(lang: Lang) {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  html.removeAttribute("data-lang-pending");
}

function persistLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
  try {
    document.cookie = `${STORAGE_KEY}=${lang}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    // Ignore cookie errors
  }
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  isAr: false,
  isRtl: false,
  setLang: () => {},
  toggleLang: () => {},
  t: (_ar, en) => en,
});

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  useIsomorphicLayoutEffect(() => {
    applyDocumentLang(lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    persistLang(next);
    applyDocumentLang(next);
    notifyListeners();
  }, []);

  const toggleLang = useCallback(() => {
    const current = getClientSnapshot();
    const next: Lang = current === "ar" ? "en" : "ar";
    setLang(next);
  }, [setLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isAr: lang === "ar",
      isRtl: lang === "ar",
      setLang,
      toggleLang,
      t: <T,>(ar: T, en: T): T => (lang === "ar" ? ar : en),
    }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
