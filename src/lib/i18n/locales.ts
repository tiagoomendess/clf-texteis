export const SUPPORTED = ['pt', 'en', 'fr', 'it', 'de', 'es', 'nl'] as const;
export type Locale = (typeof SUPPORTED)[number];
export const DEFAULT_LOCALE: Locale = 'pt';

export const LOCALE_LABELS: Record<Locale, string> = {
	pt: 'Português',
	en: 'English',
	fr: 'Français',
	it: 'Italiano',
	de: 'Deutsch',
	es: 'Español',
	nl: 'Nederlands'
};

export const OG_LOCALE: Record<Locale, string> = {
	pt: 'pt_PT',
	en: 'en_GB',
	fr: 'fr_FR',
	it: 'it_IT',
	de: 'de_DE',
	es: 'es_ES',
	nl: 'nl_NL'
};

export function isLocale(value: string): value is Locale {
	return (SUPPORTED as readonly string[]).includes(value);
}

export function detectLocale(acceptLanguages: string | null): Locale {
	if (!acceptLanguages) return DEFAULT_LOCALE;
	const candidates = acceptLanguages
		.split(',')
		.map((l) => l.split(';')[0].trim().toLowerCase().split('-')[0]);
	for (const candidate of candidates) {
		if (isLocale(candidate)) return candidate;
	}
	return DEFAULT_LOCALE;
}
