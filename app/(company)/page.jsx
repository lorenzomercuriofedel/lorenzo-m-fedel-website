import { getTranslations } from 'next-intl/server';
import Footer from '@/src/components/layout/Footer';
import Navbar from '@/src/components/layout/Navbar';
import styles from './CompanyHome.module.css';

export default async function CompanyPage() {
  const t = await getTranslations('company');
  const nav = await getTranslations('siteNav');

  return (
    <>
      <a className="skip" href="#contenuto">{t('skip')}</a>
      <Navbar />
      <main id="contenuto">
        <section className={`hero wrap ${styles.hero}`}>
          <div className="hero-copy">
            <h1>Lorenzo Mercurio Fedel</h1>
            <p className="intro">Baselga di Piné · Trentino</p>
            <div className="hero-actions">
              <a className="button" href="#ambiti">{nav('services')}</a>
            </div>
          </div>
          <div className={`terrain ${styles.terrain}`}>
            <img src="/company/territorio.svg?v=20260915-palette" alt="" width="600" height="650" />
          </div>
        </section>

        <section id="ambiti" className={`wrap ${styles.services}`} aria-labelledby="services-title">
          <h2 id="services-title">{nav('services')}</h2>
          <div className={styles.cards}>
            <article className={styles.card}>
              <h3>{t('realEstate')}</h3>
              <p>{t('realEstateDetails')}</p>
              <small>{t('noBrokerage')}</small>
            </article>
            <article className={styles.card}>
              <h3>{t('geospatialData')}</h3>
              <p>{t('geospatialDetails')}</p>
            </article>
            <article className={styles.card}>
              <h3>{t('dataEntry')}</h3>
              <p>{t('dataEntryDetails')}</p>
            </article>
          </div>
        </section>

        <section id="contatti" className={styles.contact} aria-labelledby="contact-title">
          <div className={`wrap ${styles.contactContent}`}>
            <h2 id="contact-title">{nav('contacts')}</h2>
            <address className={styles.links}>
              <a href="mailto:info@emmeeffeservices.it">info@emmeeffeservices.it</a>
              <a href="https://wa.me/393484605688">WhatsApp ↗</a>
            </address>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
