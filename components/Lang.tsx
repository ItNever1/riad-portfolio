"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DICT, LANGS, type Dict, type Lang } from "@/lib/i18n";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const LangCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, t: DICT.en });

const STORAGE_KEY = "riad-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // restore saved preference
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "az" || saved === "en" || saved === "ru") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.lang = l;
  };

  return (
    <LangCtx.Provider value={{ lang, setLang, t: DICT[lang] }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang() {
  return useContext(LangCtx);
}

/** Segmented AZ | EN | RU switcher for the nav */
export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-white/15 p-0.5"
    >
      {LANGS.map((l) => (
        <button
          key={l.id}
          onClick={() => setLang(l.id)}
          aria-pressed={lang === l.id}
          className={`rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] transition-all duration-300 ${
            lang === l.id
              ? "bg-cyan/15 text-cyan"
              : "text-white/40 hover:text-white"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
