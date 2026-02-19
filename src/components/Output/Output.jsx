import styles from './Output.module.scss';

const TYPE_CLASS = {
  text: '',
  dim: styles.dim,
  accent: styles.accent,
  green: styles.green,
  cyan: styles.cyan,
  yellow: styles.yellow,
  red: styles.red,
  orange: styles.orange,
  error: styles.error,
  banner: styles.banner,
  'help-row': styles.helpRow,
  'accent-alt': styles.accentAlt,
  prompt: styles.promptLine,
};

export function OutputLine({ entry, prompt }) {
  if (entry.type === 'prompt') {
    return (
      <div className={styles.promptLine}>
        <Prompt prompt={prompt} />
        <span className={styles.promptCmd}>{entry.value}</span>
      </div>
    );
  }

  if (entry.type === 'link') {
    return (
      <div className={styles.line}>
        <span className={styles.linkLabel}>{`  ${entry.label.padEnd(12)}: `}</span>
        <a
          className={styles.link}
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {entry.value}
        </a>
      </div>
    );
  }

  const cls = TYPE_CLASS[entry.type] ?? '';
  return (
    <div className={`${styles.line} ${cls}`}>
      <pre>{entry.value}</pre>
    </div>
  );
}

function Prompt({ prompt }) {
  return (
    <span className={styles.prompt}>
      <span className={styles.promptUser}>{prompt.user}</span>
      <span className={styles.promptAt}>@</span>
      <span className={styles.promptHost}>{prompt.host}</span>
      <span className={styles.promptSep}>:</span>
      <span className={styles.promptPath}>{prompt.path}</span>
      <span className={styles.promptDollar}>$ </span>
    </span>
  );
}

export function Output({ history, prompt, outputRef }) {
  return (
    <div className={styles.output} ref={outputRef}>
      {history.map((entry, i) => (
        <OutputLine key={i} entry={entry} prompt={prompt} />
      ))}
    </div>
  );
}
