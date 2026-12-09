import { SITE_TITLE } from '@/src/utils/seo';
import LegalPage from '@/src/components/legal/LegalPage';

export const metadata = {
  title: `Informazioni legali | ${SITE_TITLE}`,
  description: 'Dati identificativi e recapiti del titolare del portfolio di Lorenzo Mercurio Fedel.',
  alternates: { canonical: '/informazioni-legali' },
};

export default function LegalInformationPage() {
  return (
    <LegalPage
      title="Informazioni legali"
      subtitle={`Denominazione attività: ${SITE_TITLE} - Iscrizione alla Gestione Separata INPS`}
    >
      <dl>
        <dt>Titolare - Cognome, nome</dt>
        <dd>Mercurio Fedel, Lorenzo</dd>
        <dt>Partita IVA e C.F.</dt>
        <dd>02833120229 - MRCLNZ97P29L378M</dd>
        <dt>Indirizzo</dt>
        <dd>Via dello Stadio 7, 38042 Baselga di Piné (TN), Italia</dd>
        <dt>Email</dt>
        <dd><a href="mailto:lorenzocech@outlook.com">lorenzocech@outlook.com</a></dd>
        <dt>PEC</dt>
        <dd><a href="mailto:lorenzomercuriofedel@pec.it">lorenzomercuriofedel@pec.it</a></dd>
        <dt>Cellulare</dt>
        <dd><a href="tel:+393484605688">+39 348 460 5688</a></dd>
      </dl>
    </LegalPage>
  );
}
