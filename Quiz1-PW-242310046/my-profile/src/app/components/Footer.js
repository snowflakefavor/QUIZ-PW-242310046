import styles from '../../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>&copy; 2026 Aetheris Core Corp. Built for the New Era.</p>
      <div className={styles.socials}>
        <span>LinkedIn</span> | <span>X-Orbit</span> | <span>Metaverse</span>
      </div>
    </footer>
  );
}