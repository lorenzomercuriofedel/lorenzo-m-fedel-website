'use client';

import { useLocale } from 'next-intl';
import { siteHome } from '@/src/i18n/site-language';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Navbar.module.css';

export default function Navbar() {
  const home = siteHome(useLocale());

  return (
    <header className={styles.header}>
      <a href={home} className={styles.logoLink}>
        <img src="/company/lmf.png?v=original" width="1536" height="1024"
          alt="Lorenzo Mercurio Fedel" />
      </a>
      <LanguageSwitcher />
    </header>
  );
}
