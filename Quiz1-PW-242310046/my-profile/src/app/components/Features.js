import styles from '../../styles/Feature.module.css';

const features = [
  { title: "Neural Link", desc: "Konektivitas tanpa batas antar perangkat." },
  { title: "Clean Energy", desc: "Efisiensi 100% dari sumber daya terbarukan." },
  { title: "Quantum Computing", desc: "Kecepatan proses data di luar nalar." }
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <h2 className={styles.sectionTitle}>Core Technology</h2>
      <div className={styles.grid}>
        {features.map((f, i) => (
          <div key={i} className={styles.card}>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}