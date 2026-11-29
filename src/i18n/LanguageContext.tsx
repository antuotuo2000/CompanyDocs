import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'zh' | 'en';

interface LanguageContextValue {
  lang: Language;
  isEn: boolean;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: (zh: string, en: string) => string;
}

const STORAGE_KEY = 'gptdocs-lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'zh',
  isEn: false,
  setLang: () => {},
  toggleLang: () => {},
  t: (zh) => zh,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'zh';
    } catch {
      return 'zh';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title =
      lang === 'en'
        ? 'Wang Anan Data Center — Global Equity Research & Moat Knowledge Base'
        : '王安安 · 数据中心 — 全球商业护城河与五维深度投研知识库';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isEn: lang === 'en',
      setLang: (next) => setLangState(next),
      toggleLang: () => setLangState((prev) => (prev === 'zh' ? 'en' : 'zh')),
      t: (zh, en) => (lang === 'en' ? en : zh),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
