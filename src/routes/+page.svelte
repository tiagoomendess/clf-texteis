<script lang="ts">
	import { browser } from '$app/environment';
	import { SUPPORTED, DEFAULT_LOCALE } from '$lib/i18n/locales';

	if (browser) {
		const candidates = [...(navigator.languages ?? [navigator.language])].map((l) =>
			l.split('-')[0].toLowerCase()
		);
		const matched = candidates.find((l) => (SUPPORTED as readonly string[]).includes(l));
		location.replace(`/${matched ?? DEFAULT_LOCALE}`);
	}
</script>

<svelte:head>
	<meta http-equiv="refresh" content="0;url=/pt" />
	<title>CLF Têxteis</title>
</svelte:head>
