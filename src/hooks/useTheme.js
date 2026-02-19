import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'portfolio-theme';
const SUPPORTED = ['dracula', 'green', 'hacker'];
const DEFAULT = 'dracula';

function getInitialTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED.includes(stored)) return stored;
  return DEFAULT;
}

export function useTheme() {
  const [theme, setThemeState] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setTheme = useCallback((newTheme) => {
    if (!SUPPORTED.includes(newTheme)) return false;
    setThemeState(newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    return true;
  }, []);

  return { theme, setTheme, supportedThemes: SUPPORTED };
}
