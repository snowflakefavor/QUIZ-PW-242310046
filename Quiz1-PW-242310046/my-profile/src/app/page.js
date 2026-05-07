import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Footer from './components/Footer';
import styles from './page.module.css'; 
export const metadata = {
  title: 'Aetheris | Future Company',
  description: 'Landing page profil perusahaan masa depan',
};
export default function Home() {
  return (
    <div className={styles.mainWrapper}>
      <Navbar />
      
      <main className={styles.content}>
        <section id="home">
          <Hero />
        </section>
        
        <section id="innovation">
          <Features />
        </section>
        
        <section id="services">
          <Services />
        </section>
      </main>

      <Footer />
    </div>
  );
}