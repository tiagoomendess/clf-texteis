import type { EntryGenerator, PageLoad } from './$types';
import { SUPPORTED, isLocale } from '$lib/i18n/locales';
import { error } from '@sveltejs/kit';

export const prerender = true;

export const entries: EntryGenerator = () => SUPPORTED.map((lang) => ({ lang }));

export const load: PageLoad = ({ params }) => {
	if (!isLocale(params.lang)) {
		error(404, 'Language not supported');
	}
	return { locale: params.lang };
};
