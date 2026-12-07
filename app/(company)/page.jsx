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
            <p className="eyebrow">Baselga di Piné · Trentino</p>
            <h1>Lorenzo Mercurio Fedel</h1>
            <p className="intro">{t('professionalTitle')}</p>
          </div>
          <div className={`terrain ${styles.terrain}`}>
            <img src="/company/territorio.svg?v=20260915-palette" alt="" width="600" height="650" />
            <img className={styles.cadastralMap} src="/company/mappa-catastale.png" alt="" width="988" height="648" />
          </div>
        </section>

        <section id="chi-sono" className={`wrap ${styles.about}`} aria-labelledby="about-title">
          <h2 id="about-title">{t('aboutTitle')}</h2>
          <p>{t('aboutOrigins')}</p>
          <p>{t('aboutCareer')}</p>
          <p>{t('aboutToday')}</p>
          <p>{t('aboutGeospatial')}</p>
          <p>{t('aboutApproach')}</p>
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
              <a href="mailto:info@lorenzo-fedel.it">info@lorenzo-fedel.it</a>
              <a className={styles.socialLink} href="https://wa.me/393484605688">
                <img src="/company/whatsapp-glyph.svg" alt="" width="24" height="24" />
                <span>WhatsApp</span>
              </a>
            </address>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
