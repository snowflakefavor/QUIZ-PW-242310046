'use client';
import { useState } from 'react';
import styles from '../../styles/Services.module.css';
const services = {
  SmartCity: "Integrasi sensor kota untuk manajemen lalu lintas otomatis.",
  AIGov: "Sistem pemerintahan digital yang transparan dan efisien.",
  SpaceNet: "Satelit internet berkecepatan cahaya di seluruh orbit."
};
export default function Services() {
  const [active, setActive] = useState('SmartCity');
  return (
    <section id="services" className={styles.services}>
      <h2>Our Solutions</h2>
      <div className={styles.tabContainer}>
        {Object.keys(services).map((key) => (
          <button 
            key={key} 
            className={active === key ? styles.activeTab : styles.tab}
            onClick={() => setActive(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <div className={styles.display}>
        <p>{services[active]}</p>
      </div>
    </section>
  );
}