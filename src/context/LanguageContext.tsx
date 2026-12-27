"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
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

function readCookieLang(): Lang | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)powergym_lang=(ar|en)(?:;|$)/);
  return m ? (m[1] as Lang) : null;
}

function applyDocumentLang(lang: Lang) {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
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

export function LanguageProvider({
  initialLang = "en",
  children,
}: {
  initialLang?: Lang;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // Sync cookie across tabs / migrate any old localStorage-only value once
  useEffect(() => {
    const cookieLang = readCookieLang();
    if (!cookieLang) {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "ar" || saved === "en") {
          persistLang(saved);
          if (saved !== initialLang) {
            applyDocumentLang(saved);
            setLangState(saved);
          }
        }
      } catch {
        // Ignore storage errors
      }
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === "ar" || e.newValue === "en")) {
        applyDocumentLang(e.newValue);
        setLangState(e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [initialLang]);

  const setLang = useCallback((next: Lang) => {
    persistLang(next);
    applyDocumentLang(next);
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "ar" ? "en" : "ar";
      persistLang(next);
      applyDocumentLang(next);
      return next;
    });
  }, []);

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
