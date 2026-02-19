import { useState, useCallback } from 'react';

const STORAGE_KEY = 'portfolio-lang';
const SUPPORTED = ['es', 'en'];
const DEFAULT = 'es';

function getInitialLang() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED.includes(stored)) return stored;
  const browser = navigator.language?.slice(0, 2);
  if (SUPPORTED.includes(browser)) return browser;
  return DEFAULT;
}

export function useLang() {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = useCallback((newLang) => {
    if (!SUPPORTED.includes(newLang)) return false;
    setLangState(newLang);
    localStorage.setItem(STORAGE_KEY, newLang);
    return true;
  }, []);

  return { lang, setLang, supportedLangs: SUPPORTED };
}
