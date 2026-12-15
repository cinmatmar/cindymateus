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

// BASE_URL is '/' on the live site; a subfolder only for private preview builds.
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
export const withBase = (p: string) => BASE + p;
const rawHome = (l: Lang) => (l === 'en' ? '/' : `/${l}/`);
/** Route without the base (used by getStaticPaths). */
export const legalRoute = (l: Lang, k: LegalKey) => `${rawHome(l)}${legalSlugs[l][k]}/`;
export const home = (l: Lang) => withBase(rawHome(l));
export const legalPath = (l: Lang, k: LegalKey) => withBase(legalRoute(l, k));
