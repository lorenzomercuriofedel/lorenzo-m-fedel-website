import { siteHome, siteLocales } from '../i18n/site-language';

export const SITE_TITLE = 'Lorenzo Mercurio Fedel';
export const SITE_URL = 'https://www.lorenzo-fedel.it';

export const homeLanguages = {
  ...Object.fromEntries(siteLocales.map((locale) => [locale, siteHome(locale)])),
  'x-default': siteHome('it'),
};
