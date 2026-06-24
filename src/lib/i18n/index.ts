export { SUPPORTED, DEFAULT_LOCALE, LOCALE_LABELS, OG_LOCALE, isLocale, detectLocale } from './locales';
export type { Locale } from './locales';
export { translations } from './translations';
export type { Translations } from './translations';

import type { Locale } from './locales';
import { translations } from './translations';
import { DEFAULT_LOCALE } from './locales';

export function getT(locale: Locale) {
	return translations[locale] ?? translations[DEFAULT_LOCALE];
}
