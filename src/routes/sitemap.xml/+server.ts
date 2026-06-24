import type { RequestHandler } from './$types';
import { SUPPORTED, DEFAULT_LOCALE } from '$lib/i18n/locales';
import { SITE } from '$lib/config/site';

export const prerender = true;

export const GET: RequestHandler = () => {
	const hreflangAlternates = (lang: string) =>
		[
			...SUPPORTED.map(
				(l) => `\t\t<xhtml:link rel="alternate" hreflang="${l}" href="${SITE.url}/${l}"/>`
			),
			`\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}/${DEFAULT_LOCALE}"/>`
		].join('\n');

	const localeUrls = SUPPORTED.map(
		(lang) => `
	<url>
		<loc>${SITE.url}/${lang}</loc>
		<changefreq>monthly</changefreq>
		<priority>${lang === DEFAULT_LOCALE ? '1.0' : '0.9'}</priority>
${hreflangAlternates(lang)}
	</url>`
	).join('');

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
	xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
	xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
	<url>
		<loc>${SITE.url}/</loc>
		<changefreq>monthly</changefreq>
		<priority>0.8</priority>
	</url>${localeUrls}
</urlset>`;

	return new Response(sitemap.trim(), {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'max-age=3600, public'
		}
	});
};
