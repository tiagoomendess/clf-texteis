<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$lib/components/Seo.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import ContactFooter from '$lib/components/ContactFooter.svelte';

	let { data }: { data: PageData } = $props();
</script>

<Seo locale={data.locale} />
<Hero locale={data.locale} />
<ContactFooter locale={data.locale} />
