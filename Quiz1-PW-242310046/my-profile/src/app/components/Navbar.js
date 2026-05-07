'use client';
import { useState, useEffect } from 'react';
import styles from '../../styles/Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>AETHERIS</div>
    
      <div className={styles.hamburger} onClick={() => setIsOpen(!isOpen)}>
        <span className={isOpen ? styles.barOpen : ''}></span>
        <span className={isOpen ? styles.barHide : ''}></span>
        <span className={isOpen ? styles.barOpen2 : ''}></span>
      </div>

      <ul className={`${styles.navLinks} ${isOpen ? styles.navActive : ''}`}>
        <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
        <li><a href="#innovation" onClick={() => setIsOpen(false)}>Innovation</a></li>
        <li><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
      </ul>
      
      <button className={styles.cta}>Login</button>
    </nav>
  );
}