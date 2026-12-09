import Navbar from '@/src/components/layout/Navbar';
import Footer from '@/src/components/layout/Footer';

export default function LegalPage({ title, subtitle, updated, children }) {
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px', lineHeight: 1.75, color: '#17334b' }} lang="it">
        <h1 style={{ fontSize: 36, fontWeight: 700 }}>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {updated && <p>Ultimo aggiornamento: {updated}</p>}
        {children}
      </main>
      <Footer />
    </>
  );
}
