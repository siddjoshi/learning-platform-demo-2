import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <span className={styles.text}>Built with ♥ to learn GitHub Copilot</span>
        <a
          href="https://docs.github.com/en/copilot"
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub Copilot Docs
        </a>
      </div>
    </footer>
  );
}
