import styles from '../../styles/Hero.module.css';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>The Future is <span className={styles.highlight}>Autonomous</span></h1>
        <p className={styles.subtitle}>Membangun fondasi digital untuk peradaban masa depan.</p>
        <div className={styles.btnGroup}>
          <button className={styles.primaryBtn}>Explore Vision</button>
        </div>
      </div>
    </section>
  );
}