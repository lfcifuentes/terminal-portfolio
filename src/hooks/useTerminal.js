import { useState, useCallback, useRef } from 'react';
import { processCommand } from '../utils/commandProcessor';

export function useTerminal({ lang, setLang, theme, setTheme }) {
  const [history, setHistory] = useState([]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [cmdIndex, setCmdIndex] = useState(-1);
  const [input, setInput] = useState('');
  const initialized = useRef(false);

  // Always-fresh refs so closures never capture stale values
  const langRef = useRef(lang);
  const themeRef = useRef(theme);
  const setLangRef = useRef(setLang);
  const setThemeRef = useRef(setTheme);
  const inputRef = useRef(input);
  const cmdHistoryRef = useRef(cmdHistory);

  langRef.current = lang;
  themeRef.current = theme;
  setLangRef.current = setLang;
  setThemeRef.current = setTheme;
  inputRef.current = input;
  cmdHistoryRef.current = cmdHistory;

  const initBanner = useCallback((bannerLines) => {
    if (initialized.current) return;
    initialized.current = true;
    setHistory(bannerLines);
  }, []);

  const runCommand = useCallback((raw) => {
    const trimmed = raw.trim();
    const promptEntry = { type: 'prompt', value: trimmed };

    if (!trimmed) {
      setHistory((prev) => [...prev, promptEntry]);
      return;
    }

    setCmdHistory((prev) => [trimmed, ...prev]);
    setCmdIndex(-1);

    if (trimmed === 'clear') {
      setHistory([]);
      return;
    }

    const output = processCommand(trimmed, {
      lang: langRef.current,
      setLang: setLangRef.current,
      theme: themeRef.current,
      setTheme: setThemeRef.current,
    });
    setHistory((prev) => [...prev, promptEntry, ...output]);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCmdIndex((prev) => {
        const next = Math.min(prev + 1, cmdHistoryRef.current.length - 1);
        setInput(cmdHistoryRef.current[next] ?? '');
        return next;
      });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCmdIndex((prev) => {
        const next = Math.max(prev - 1, -1);
        setInput(next === -1 ? '' : cmdHistoryRef.current[next] ?? '');
        return next;
      });
    }
  }, []);

  const submit = useCallback(() => {
    runCommand(inputRef.current);
    setInput('');
  }, [runCommand]);

  return {
    history,
    input,
    setInput,
    submit,
    handleKeyDown,
    initBanner,
  };
}
