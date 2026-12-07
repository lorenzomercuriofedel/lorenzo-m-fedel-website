'use client';

import { useLocale, useTranslations } from 'next-intl';
import { siteHome } from '@/src/i18n/site-language';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Navbar.module.css';

export default function Navbar() {
  const home = siteHome(useLocale());
  const t = useTranslations('siteNav');

  return (
    <header className={styles.header}>
      <a href={home} className={styles.logoLink}>
        <img src="/company/lmf.png?v=3" width="1312" height="816"
          alt="Lorenzo Mercurio Fedel" />
      </a>
      <div className={styles.actions}>
        <a className={styles.contactLink} href={`${home}#contatti`}>{t('contacts')}</a>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
