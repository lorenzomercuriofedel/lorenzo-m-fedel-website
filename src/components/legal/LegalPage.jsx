import Navbar from '@/src/components/layout/Navbar';
import Footer from '@/src/components/layout/Footer';
import { SITE_TITLE } from '@/src/utils/seo';

export default function LegalPage({ title, subtitle = SITE_TITLE, updated, showLegalLinks = true, children }) {
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px', lineHeight: 1.75, color: '#17334b' }} lang="it">
        <h1 style={{ fontSize: 36, fontWeight: 700 }}>{title}</h1>
        <p>{subtitle}{updated && <> · Ultimo aggiornamento: {updated}</>}</p>
        {showLegalLinks && (
          <nav style={{ display: 'flex', gap: 24, margin: '20px 0' }}>
            <a href="/informazioni-legali">Informazioni legali</a>
            <a href="/privacy">Privacy e cookie</a>
          </nav>
        )}
        {children}
      </main>
      <Footer />
    </>
  );
}
