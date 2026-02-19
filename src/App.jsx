import { useEffect } from 'react';
import { Terminal } from './components/Terminal/Terminal';
import { useTheme } from './hooks/useTheme';
import { useLang } from './hooks/useLang';
import './styles/main.scss';

function App() {
  const { theme, setTheme } = useTheme();
  const { lang, setLang } = useLang();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <main style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Terminal
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
      />
    </main>
  );
}

export default App;
