import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/src/components/layout/Footer';
import Navbar from '@/src/components/layout/Navbar';
import { homeLanguages, SITE_TITLE, SITE_URL } from '@/src/utils/seo';
import styles from './CompanyHome.module.css';

const openGraphLocales = { it: 'it_IT', en: 'en_US', de: 'de_DE' };

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getTranslations('company');
  const title = `${SITE_TITLE} | ${t('seoTitle')}`;
  const description = t('seoDescription');
  const canonical = homeLanguages[locale];

  return {
    title,
    description,
    alternates: { canonical, languages: homeLanguages },
    openGraph: {
      title,
      description,
      siteName: SITE_TITLE,
      type: 'website',
      locale: openGraphLocales[locale],
      alternateLocale: Object.values(openGraphLocales).filter((value) => value !== openGraphLocales[locale]),
      url: canonical,
    },
  };
}

export default async function CompanyPage() {
  const t = await getTranslations('company');
  const nav = await getTranslations('siteNav');
  const locale = await getLocale();
  const url = new URL(homeLanguages[locale], SITE_URL).href;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_TITLE,
      url: `${SITE_URL}/`,
      description: t('seoDescription'),
    },
  };
  const emphasis = { strong: (text) => <strong>{text}</strong> };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, '\\u003c'),
      }} />
      <a className="skip" href="#contenuto">{t('skip')}</a>
      <Navbar />
      <main id="contenuto">
        <section className={`hero wrap ${styles.hero}`}>
          <div className="hero-copy">
            <p className="eyebrow">Baselga di Piné · Trentino</p>
            <h1>Lorenzo <span className={styles.middleName}>Mercurio</span> Fedel</h1>
            <p className="intro">{t('professionalTitle')}</p>
          </div>
          <div className={`terrain ${styles.terrain}`}>
            <img src="/company/territorio.svg?v=20260915-palette" alt="" width="600" height="650" />
            <img className={styles.cadastralMap} src="/company/mappa-catastale.png" alt="" width="988" height="648" />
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

        <section id="chi-sono" className={`wrap ${styles.about}`} aria-labelledby="about-title">
          <h2 id="about-title">{t('aboutTitle')}</h2>
          <div className={styles.aboutGroup}>
            <h3>{t('aboutOriginsTitle')}</h3>
            <p>{t.rich('aboutOrigins', emphasis)}</p>
          </div>
          <div className={styles.aboutGroup}>
            <h3>{t('aboutItTitle')}</h3>
            <p>{t('aboutCareerIntro')}</p>
            <p>{t.rich('aboutCareer', emphasis)}</p>
          </div>
          <div className={`${styles.aboutGroup} ${styles.hobbies}`}>
            <h3>{t('hobbiesTitle')}</h3>
            <p>{t.rich('hobbiesMeteo', {
              link: (name) => <a href="https://meteopine.it/">{name}</a>,
            })}</p>
          </div>
          <div className={styles.aboutGroup}>
            <h3>{t('aboutCareerTitle')}</h3>
            <p>{t.rich('aboutToday', emphasis)}</p>
          </div>
          <div className={styles.aboutGroup}>
            <h3>{t('aboutSkillsTitle')}</h3>
            <p>{t.rich('aboutGeospatial', emphasis)}</p>
            <p>{t.rich('aboutApproach', emphasis)}</p>
            <p>{t.rich('aboutFocus', emphasis)}</p>
          </div>
        </section>

        <section id="contatti" className={styles.contact} aria-label={nav('contacts')}>
          <div className={`wrap ${styles.contactContent}`}>
            <address className={styles.links}>
              <a className={styles.socialLink} href="https://wa.me/393484605688">
                <img src="/company/whatsapp-glyph.svg" alt="" width="24" height="24" />
                <span>{t('contactWhatsApp')}</span>
              </a>
            </address>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
