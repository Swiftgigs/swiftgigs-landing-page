'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Check, Globe } from 'lucide-react';
import { LANGS, translations, type Lang } from '@/lib/translations';

const KEY = 'swiftgigs-lang';
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  // Start in English so the server and first client render match, then apply the saved choice.
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as Lang | null;
    if (saved && LANGS.some((l) => l.code === saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem(KEY, l);
  };

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

/** Returns the text in the chosen language, or the English text if there is no translation. */
export function useT() {
  const { lang } = useLang();
  return (text: string) => (lang === 'en' ? text : translations[lang][text.trim()] ?? text);
}

/** <T>Some English text</T> */
export function T({ children }: { children: ReactNode }) {
  const t = useT();
  return <>{typeof children === 'string' ? t(children) : children}</>;
}

export function LanguageSwitcher({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [open]);

  const current = LANGS.find((l) => l.code === lang)!;
  return (
    <div className={`relative ${className}`} onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors ${
          dark ? 'bg-white/10 text-white hover:bg-white/15' : 'text-foreground/70 hover:bg-foreground/5'
        }`}
      >
        <Globe className="size-4" />
        {current.short}
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 top-full z-[70] mt-2 w-40 overflow-hidden rounded-2xl border border-border bg-background p-1 text-foreground shadow-xl">
          {LANGS.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-muted"
              >
                {l.label}
                {l.code === lang && <Check className="size-4 text-primary" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** A simple row of language buttons, used in the mobile menu and the footer. */
export function LanguagePills({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className={`flex flex-wrap gap-1.5 ${className}`}>
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(l.code)}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              active
                ? dark ? 'bg-white text-ink' : 'bg-primary text-white'
                : dark ? 'bg-white/10 text-white/70 hover:bg-white/15' : 'bg-muted text-foreground/70 hover:bg-muted/70'
            }`}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
