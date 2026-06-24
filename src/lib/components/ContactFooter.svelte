<script lang="ts">
	import { SITE } from '$lib/config/site';
	import { getT } from '$lib/i18n';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import type { Locale } from '$lib/i18n/locales';

	let { locale }: { locale: Locale } = $props();
	const t = $derived(getT(locale));

	const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(
		`${SITE.address.street}, ${SITE.address.postal} ${SITE.address.city}, ${SITE.address.region}, ${SITE.address.country}`
	)}`;
</script>

<footer class="contact-footer">
	<div class="gold-bar" role="presentation"></div>

	<section class="contact-section" aria-labelledby="contact-heading">
		<div class="container">
			<h2 id="contact-heading" class="section-title">{t.contact.title}</h2>

			<div class="cards">
				<!-- Address -->
				<div class="card">
					<div class="card-icon" aria-hidden="true">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="currentColor"
							width="22"
							height="22"
						>
							<path
								d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
							/>
						</svg>
					</div>
					<h3 class="card-title">{t.contact.address}</h3>
					<address class="card-body">
						<p>{SITE.address.street}</p>
						<p>{SITE.address.postal} {SITE.address.city}</p>
						<p>{SITE.address.region}, {SITE.address.country}</p>
					</address>
					<a href={mapUrl} class="card-link" target="_blank" rel="noopener noreferrer">
						{t.contact.viewOnMap}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							width="14"
							height="14"
							aria-hidden="true"
						>
							<line x1="7" y1="17" x2="17" y2="7"></line>
							<polyline points="7 7 17 7 17 17"></polyline>
						</svg>
					</a>
				</div>

				<!-- General Contact -->
				<div class="card">
					<div class="card-icon" aria-hidden="true">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="currentColor"
							width="22"
							height="22"
						>
							<path
								d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
							/>
						</svg>
					</div>
					<h3 class="card-title">{t.contact.generalContact}</h3>
					<dl class="card-body">
						<dt>{t.contact.email}</dt>
						<dd>
							<a href="mailto:{SITE.contacts.general.email}">{SITE.contacts.general.email}</a>
						</dd>
						<dt>{t.contact.phone}</dt>
						<dd>
							<a href="tel:{SITE.contacts.general.phone}">{SITE.contacts.general.phoneDisplay}</a>
						</dd>
					</dl>
				</div>

				<!-- Manager Contact -->
				<div class="card">
					<div class="card-icon" aria-hidden="true">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="currentColor"
							width="22"
							height="22"
						>
							<path
								d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
							/>
						</svg>
					</div>
					<h3 class="card-title">{t.contact.managerContact}</h3>
					<dl class="card-body">
						<dt>{t.contact.email}</dt>
						<dd>
							<a href="mailto:{SITE.contacts.manager.email}">{SITE.contacts.manager.email}</a>
						</dd>
						<dt>{t.contact.phone}</dt>
						<dd>
							<a href="tel:{SITE.contacts.manager.phone}">{SITE.contacts.manager.phoneDisplay}</a>
						</dd>
					</dl>
				</div>
			</div>
		</div>
	</section>

	<div class="footer-bottom">
		<div class="container footer-inner">
			<div class="footer-controls">
				<LanguageSwitcher {locale} label={t.languageLabel} />
				<ThemeToggle />
			</div>
			<p class="copyright">
				&copy; {new Date().getFullYear()}
				{SITE.name}. {t.footer.copyright}
			</p>
		</div>
	</div>
</footer>

<style>
	.contact-footer {
		background: var(--bg-surface);
		border-top: 1px solid var(--border);
	}

	.gold-bar {
		height: 4px;
		background: linear-gradient(90deg, var(--navy), var(--gold), var(--navy));
	}

	/* ── Contact Section ── */
	.contact-section {
		padding: var(--section-pad-y) 0;
	}

	.section-title {
		font-size: clamp(1.5rem, 3vw, 2rem);
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text);
		margin-bottom: 2.5rem;
		position: relative;
		display: inline-block;
	}

	.section-title::after {
		content: '';
		position: absolute;
		left: 0;
		bottom: -0.5rem;
		width: 2.5rem;
		height: 2px;
		background: var(--gold);
	}

	/* ── Card Grid ── */
	.cards {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}

	@media (max-width: 860px) {
		.cards {
			grid-template-columns: 1fr;
			max-width: 480px;
		}
	}

	/* ── Individual Card ── */
	.card {
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.75rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		box-shadow: var(--shadow);
		transition:
			box-shadow 0.25s ease,
			transform 0.25s ease,
			border-color 0.25s ease;
	}

	.card:hover {
		box-shadow: var(--shadow-hover);
		transform: translateY(-3px);
		border-color: color-mix(in srgb, var(--gold) 35%, var(--border));
	}

	.card-icon {
		color: var(--gold);
		line-height: 1;
	}

	.card-title {
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin-top: 0.25rem;
	}

	.card-body {
		color: var(--text);
		font-size: 0.95rem;
		line-height: 1.7;
		flex: 1;
	}

	.card-body a {
		word-break: break-word;
	}

	.card-link {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--gold);
		margin-top: auto;
		padding-top: 0.5rem;
		border-top: 1px solid var(--border);
		transition: gap 0.2s ease;
	}

	.card-link:hover {
		gap: 0.5rem;
		color: var(--gold-hover);
	}

	/* ── Footer Bottom ── */
	.footer-bottom {
		border-top: 1px solid var(--border);
		padding: 1.5rem 0;
		background: var(--bg);
	}

	.footer-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1rem;
	}

	.footer-controls {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.copyright {
		font-size: 0.8rem;
		color: var(--text-muted);
		letter-spacing: 0.02em;
	}
</style>
