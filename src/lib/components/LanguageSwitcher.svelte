<script lang="ts">
	import { SUPPORTED, LOCALE_LABELS } from '$lib/i18n/locales';
	import type { Locale } from '$lib/i18n/locales';

	let { locale, label = '' }: { locale: Locale; label?: string } = $props();
</script>

<nav class="lang-switcher" aria-label={label || 'Language selection'}>
	{#if label}
		<span class="lang-label">{label}</span>
	{/if}
	<ul role="list">
		{#each SUPPORTED as lang}
			<li>
				<a
					href="/{lang}"
					hreflang={lang}
					aria-label={LOCALE_LABELS[lang]}
					aria-current={lang === locale ? 'page' : undefined}
					class:active={lang === locale}
					title={LOCALE_LABELS[lang]}
				>
					{lang.toUpperCase()}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.lang-switcher {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.lang-label {
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--text-muted);
	}

	ul {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		flex-wrap: wrap;
		list-style: none;
	}

	a {
		display: inline-block;
		padding: 0.3rem 0.55rem;
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		transition:
			color 0.2s ease,
			border-color 0.2s ease,
			background-color 0.2s ease;
	}

	a:hover {
		color: var(--gold);
		border-color: var(--gold);
		background-color: color-mix(in srgb, var(--gold) 8%, transparent);
	}

	a.active {
		color: var(--gold);
		border-color: var(--gold);
		background-color: color-mix(in srgb, var(--gold) 12%, transparent);
		pointer-events: none;
	}
</style>
