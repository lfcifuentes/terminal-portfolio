import { useEffect, useRef } from 'react';
import { Output } from '../Output/Output';
import { CommandLine } from '../CommandLine/CommandLine';
import { getBannerLines } from '../Banner/Banner';
import { useTerminal } from '../../hooks/useTerminal';
import styles from './Terminal.module.scss';

const PROMPT = {
  user: 'visitor',
  host: 'portfolio',
  path: '~',
};

export function Terminal({ lang, setLang, theme, setTheme }) {
  const { history, input, setInput, submit, handleKeyDown, initBanner } =
    useTerminal({ lang, setLang, theme, setTheme });

  const outputRef = useRef(null);

  // Initialize banner on mount
  useEffect(() => {
    initBanner(getBannerLines(lang));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-scroll: scroll the output container to its bottom
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className={styles.terminal}>
      <div className={styles.titleBar}>
        <div className={styles.dots}>
          <span className={`${styles.dot} ${styles.red}`} />
          <span className={`${styles.dot} ${styles.yellow}`} />
          <span className={`${styles.dot} ${styles.green}`} />
        </div>
        <span className={styles.title}>visitor@portfolio — terminal</span>
        <span className={styles.themeTag}>[{theme}]</span>
      </div>

      <div className={styles.body}>
        <Output history={history} prompt={PROMPT} outputRef={outputRef} />
        <CommandLine
          input={input}
          setInput={setInput}
          onSubmit={submit}
          onKeyDown={handleKeyDown}
          prompt={PROMPT}
        />
      </div>
    </div>
  );
}
