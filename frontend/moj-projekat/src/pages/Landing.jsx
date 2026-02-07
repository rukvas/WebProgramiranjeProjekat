import { Link } from 'react-router-dom';
import styles from './Landing.module.css';

export default function Landing() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden />
        <div className={styles.heroContent}>
          <span className={styles.badge}>Nova kolekcija</span>
          <h1 className={styles.heroTitle}>
            Patike <span className={styles.heroAccent}>Shop</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Stil, udobnost i kvalitet na jednom mestu. Izaberite savršen par za svaki dan.
          </p>
          <div className={styles.heroActions}>
            <Link to="/prodavnica" className={styles.ctaPrimary}>
              Pogledaj prodavnicu
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Zašto mi?</h2>
        <div className={styles.featureGrid}>
          <article className={styles.featureCard}>
            <div className={styles.featureIcon}>👤</div>
            <h3>Jednostavan nalog</h3>
            <p>Registrujte se za minut i pristupite korpi i porudžbinama.</p>
          </article>
          <article className={styles.featureCard}>
            <div className={styles.featureIcon}>🛒</div>
            <h3>Korpa na jednom kliku</h3>
            <p>Dodajte patike u korpu, menjajte količinu ili uklonite stavke.</p>
          </article>
          <article className={styles.featureCard}>
            <div className={styles.featureIcon}>📦</div>
            <h3>Brza „dostava”</h3>
            <p>Unesite adresu i telefon – porudžbina je odmah zabeležena.</p>
          </article>
        </div>
      </section>

      <footer className={styles.footer}>
        <a href="mailto:patikeshop@gmail.com">patikeshop@gmail.com</a>
      </footer>
    </main>
  );
}
