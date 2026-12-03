import styles from './styles.module.css';

/**
 * Janela de terminal decorativa para mostrar saídas reais da aplicação.
 * Uso: <Terminal title="biblioconsole">{`texto`}</Terminal>
 */
export default function Terminal({title = 'biblioconsole', children}) {
  return (
    <div className={styles.window} role="figure" aria-label={`Terminal: ${title}`}>
      <div className={styles.bar}>
        <span className={styles.dot} style={{background: '#ff5f57'}} />
        <span className={styles.dot} style={{background: '#febc2e'}} />
        <span className={styles.dot} style={{background: '#28c840'}} />
        <span className={styles.title}>{title}</span>
      </div>
      <pre className={styles.body}>
        <code>{children}</code>
      </pre>
    </div>
  );
}
