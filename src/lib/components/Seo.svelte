<script lang="ts">
	import { SITE } from '$lib/config/site';
	import { SUPPORTED, DEFAULT_LOCALE, OG_LOCALE } from '$lib/i18n/locales';
	import { getT } from '$lib/i18n';
	import type { Locale } from '$lib/i18n/locales';

	let { locale }: { locale: Locale } = $props();

	const t = $derived(getT(locale));
	const canonical = $derived(`${SITE.url}/${locale}`);
	const ogImage = $derived(`${SITE.url}${SITE.images.outside}`);

	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': ['Organization', 'LocalBusiness'],
			name: SITE.name,
			description: t.meta.description,
			url: SITE.url,
			logo: `${SITE.url}${SITE.images.logo}`,
			image: ogImage,
			address: {
				'@type': 'PostalAddress',
				streetAddress: SITE.address.street,
				postalCode: SITE.address.postal,
				addressLocality: `${SITE.address.city}, ${SITE.address.region}`,
				addressCountry: SITE.address.countryCode
			},
			geo: {
				'@type': 'GeoCoordinates',
				latitude: SITE.geo.lat,
				longitude: SITE.geo.lng
			},
			telephone: SITE.contacts.general.phone,
			email: SITE.contacts.general.email,
			contactPoint: [
				{
					'@type': 'ContactPoint',
					telephone: SITE.contacts.general.phone,
					email: SITE.contacts.general.email,
					contactType: 'customer service',
					availableLanguage: ['Portuguese', 'English']
				},
				{
					'@type': 'ContactPoint',
					telephone: SITE.contacts.manager.phone,
					email: SITE.contacts.manager.email,
					contactType: 'sales',
					availableLanguage: ['Portuguese']
				}
			],
			sameAs: []
		})
	);
</script>

<svelte:head>
	<title>{t.meta.title}</title>
	<meta name="description" content={t.meta.description} />
	<link rel="canonical" href={canonical} />

	<!-- Indexing -->
	<meta name="robots" content="index, follow" />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE.name} />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1280" />
	<meta property="og:image:height" content="720" />
	<meta property="og:locale" content={OG_LOCALE[locale]} />

	<!-- Twitter / X Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={t.meta.title} />
	<meta name="twitter:description" content={t.meta.description} />
	<meta name="twitter:image" content={ogImage} />

	<!-- hreflang alternates -->
	{#each SUPPORTED as lang}
		<link rel="alternate" hreflang={lang} href="{SITE.url}/{lang}" />
	{/each}
	<link rel="alternate" hreflang="x-default" href="{SITE.url}/{DEFAULT_LOCALE}" />

	<!-- Sitemap reference -->
	<link rel="sitemap" type="application/xml" href="/sitemap.xml" />

	<!-- JSON-LD Structured Data -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>
