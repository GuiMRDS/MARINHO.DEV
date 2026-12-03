import { pt } from './pt';
import { en } from './en';
import { es } from './es';

export const languages = {
	pt: { label: 'Português', short: 'PT', path: '/', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
	en: { label: 'English', short: 'EN', path: '/en/', htmlLang: 'en-US', ogLocale: 'en_US' },
	es: { label: 'Español', short: 'ES', path: '/es/', htmlLang: 'es', ogLocale: 'es_ES' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';
export const langCodes = Object.keys(languages) as Lang[];

/** chave do localStorage com o idioma escolhido manualmente pelo visitante */
export const LANG_STORAGE_KEY = 'marinho-lang';

export type Content = typeof pt;

const dictionaries: Record<Lang, Content> = { pt, en, es };

export const getContent = (lang: Lang): Content => dictionaries[lang] ?? dictionaries[defaultLang];
