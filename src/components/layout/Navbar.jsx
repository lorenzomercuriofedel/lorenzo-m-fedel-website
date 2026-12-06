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
        <img src="/company/emme_effe__logouff.png?v=lmf-transparente" width="1194" height="631"
          alt="Lorenzo Mercurio Fedel" />
      </a>
      <LanguageSwitcher />
    </header>
  );
}
