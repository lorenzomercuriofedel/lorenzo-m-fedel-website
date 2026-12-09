import { getTranslations } from 'next-intl/server';
import styles from './Footer.module.css';

export default async function Footer() {
  const t = await getTranslations('siteFooter');

  return (
    <div className={styles.band}>
      <footer className={styles.footer}>
        <div>
          <p>© 2026 Lorenzo Mercurio Fedel</p>
          <p><a href="tel:+393484605688">+39 348 460 5688</a></p>
          <p><a href="mailto:lorenzocech@outlook.com">lorenzocech@outlook.com</a></p>
        </div>
        <p>P. IVA 02833120229</p>
        <div>
          <a href="/informazioni-legali">{t('legal')}</a>
          <span> · </span>
          <a href="/privacy">{t('privacy')}</a>
        </div>
      </footer>
    </div>
  );
}
