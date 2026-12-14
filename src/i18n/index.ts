import { en, type Dict } from './en';
import { fr } from './fr';
import { pt } from './pt';

export type Lang = 'en' | 'fr' | 'pt';
export const LANGS: Lang[] = ['en', 'fr', 'pt'];
export const dicts: Record<Lang, Dict> = { en, fr, pt };
export const htmlLang: Record<Lang, string> = { en: 'en', fr: 'fr', pt: 'pt-PT' };

export type LegalKey = 'privacy' | 'notice' | 'cookies';
export const legalSlugs: Record<Lang, Record<LegalKey, string>> = {
  en: { privacy: 'privacy-policy', notice: 'legal-notice', cookies: 'cookies' },
  fr: { privacy: 'politique-de-confidentialite', notice: 'mentions-legales', cookies: 'cookies' },
  pt: { privacy: 'politica-de-privacidade', notice: 'aviso-legal', cookies: 'cookies' },
};

export const home = (l: Lang) => (l === 'en' ? '/' : `/${l}/`);
export const legalPath = (l: Lang, k: LegalKey) => `${home(l) === '/' ? '/' : home(l)}${legalSlugs[l][k]}/`;
