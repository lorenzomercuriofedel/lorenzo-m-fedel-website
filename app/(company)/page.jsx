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
              <a className={styles.whatsapp} href="https://wa.me/393484605688">
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 448 512" fill="currentColor">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-156.9zM223.9 438.7c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7a184.6 184.6 0 1 1 156.3 86.5zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.5-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.2 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30-17.1-41.1-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.5-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.4-2.4-5.1-3.8-10.6-6.8z" />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a href="https://www.linkedin.com/in/lorenzomercuriofedel/">LinkedIn ↗</a>
            </address>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
