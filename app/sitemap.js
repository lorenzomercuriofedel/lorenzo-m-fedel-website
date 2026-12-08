import { homeLanguages, SITE_URL } from '../src/utils/seo';

export default function sitemap() {
  const languages = Object.fromEntries(
    Object.entries(homeLanguages).map(([locale, path]) => [locale, new URL(path, SITE_URL).href]),
  );

  return [
    ...Array.from(new Set(Object.values(languages)), (url) => ({
      url,
      alternates: { languages },
    })),
    { url: `${SITE_URL}/privacy` },
    { url: `${SITE_URL}/informazioni-legali` },
  ];
}
