import { useRef, useEffect } from 'react';
import styles from './CommandLine.module.scss';

export function CommandLine({ input, setInput, onSubmit, onKeyDown, prompt }) {
  const inputRef = useRef(null);

  // Keep input focused
  useEffect(() => {
    inputRef.current?.focus();
  });

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      onSubmit();
    } else {
      onKeyDown(e);
    }
  }

  function handleContainerClick() {
    inputRef.current?.focus();
  }

  return (
    <div className={styles.commandLine} onClick={handleContainerClick}>
      <span className={styles.prompt}>
        <span className={styles.user}>{prompt.user}</span>
        <span className={styles.at}>@</span>
        <span className={styles.host}>{prompt.host}</span>
        <span className={styles.sep}>:</span>
        <span className={styles.path}>{prompt.path}</span>
        <span className={styles.dollar}>$&nbsp;</span>
      </span>
      <span className={styles.inputWrapper}>
        {/* Mirror span measures the text width so the cursor follows it */}
        <span className={styles.inputMirror} aria-hidden="true">{input || ''}</span>
        <span className={styles.cursor} aria-hidden="true" />
        <input
          ref={inputRef}
          className={styles.input}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          aria-label="Terminal input"
        />
      </span>
    </div>
  );
}
