import { SITE_TITLE, SITE_URL } from '@/src/utils/seo';
import './company.css';
import CookieNotice from '@/src/components/legal/CookieNotice';
import { getLocale, getMessages } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  icons: {
    icon: [
      { url: '/favicon.ico?v=3', sizes: '16x16 32x32 48x48' },
      { url: '/icon.png?v=3', type: 'image/png', sizes: '192x192' },
    ],
    apple: { url: '/apple-icon.png?v=3', sizes: '180x180' },
  },
};

export const viewport = { themeColor: '#224f8b' };

export default async function CompanyLayout({ children }) {
  const locale = await getLocale();
  const messages = await getMessages();
  return <html lang={locale}><body><NextIntlClientProvider locale={locale} messages={messages}>{children}</NextIntlClientProvider><CookieNotice locale={locale} /></body></html>;
}
