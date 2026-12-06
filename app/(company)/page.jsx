import { getTranslations } from 'next-intl/server';
import Footer from '@/src/components/layout/Footer';
import LanguageSwitcher from '@/src/components/layout/LanguageSwitcher';
import styles from './BusinessCard.module.css';

export default async function CompanyPage() {
  const t = await getTranslations('company');

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.top}>
            <p className={styles.brand}>Emme-Effe Services</p>
            <LanguageSwitcher />
          </div>
          <h1>Lorenzo Mercurio Fedel</h1>
          <p className={styles.location}>Baselga di Piné · Trentino</p>
          <ul id="ambiti" className={styles.services}>
            <li>
              {t('realEstate')}
              <small>{t('noBrokerage')}</small>
            </li>
            <li>{t('geospatialData')}</li>
            <li>{t('dataEntry')}</li>
          </ul>
          <address id="contatti" className={styles.contacts}>
            <a href="mailto:info@emmeeffeservices.it">info@emmeeffeservices.it</a>
            <a href="https://wa.me/393484605688">WhatsApp ↗</a>
          </address>
        </div>
      </main>
      <Footer />
    </div>
  );
}
