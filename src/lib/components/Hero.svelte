<script lang="ts">
	import { SITE } from '$lib/config/site';
	import { getT } from '$lib/i18n';
	import type { Locale } from '$lib/i18n/locales';

	let { locale }: { locale: Locale } = $props();
	const t = $derived(getT(locale));
</script>

<section class="hero" aria-label="Hero">
	<!-- Parallax background -->
	<div class="hero-bg" role="presentation"></div>
	<!-- Gradient overlay -->
	<div class="hero-overlay" role="presentation"></div>
	<!-- Top fade into navy; matches the mobile status-bar theme-color so the
	     color appears to continue past the top edge of the screen -->
	<div class="hero-top-fade" role="presentation"></div>

	<div class="hero-content">
		<!-- Logo in frosted-glass container; swap to <img> alone when PNG with transparency is ready -->
		<div class="logo-frame">
			<img
				src={SITE.images.logo}
				alt={SITE.name}
				class="logo"
				width="200"
				height="80"
				loading="eager"
				fetchpriority="high"
			/>
		</div>

		<div class="hero-text">
			<h1 class="company-name">{SITE.name}</h1>
			<p class="tagline">{t.hero.tagline}</p>
		</div>
	</div>

	<div class="scroll-cue" aria-hidden="true">
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			width="24"
			height="24"
		>
			<polyline points="6 9 12 15 18 9"></polyline>
		</svg>
	</div>
</section>

<style>
	.hero {
		position: relative;
		height: 100svh;
		min-height: 520px;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		background-color: var(--navy);
	}

	/* Parallax layer: desktop uses fixed attachment for true parallax;
	   touch/mobile falls back to scroll (iOS ignores fixed on backgrounds) */
	.hero-bg {
		position: absolute;
		inset: -8% 0;
		background-image: url('/images/outside.jpeg');
		background-size: cover;
		background-position: center 40%;
		background-attachment: fixed;
	}

	@media (hover: none), (max-width: 768px) {
		.hero-bg {
			inset: 0;
			background-attachment: scroll;
		}
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			170deg,
			var(--hero-overlay-start) 0%,
			var(--hero-overlay-end) 100%
		);
	}

	/* Solid navy at the very top fading down into the overlay/image.
	   Same color as the mobile theme-color so the status-bar area blends in. */
	.hero-top-fade {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: clamp(90px, 18vh, 180px);
		background: linear-gradient(to bottom, var(--navy) 0%, rgba(0, 2, 45, 0) 100%);
		pointer-events: none;
	}

	.hero-content {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2rem;
		padding: 2rem var(--gutter);
		text-align: center;
		max-width: 680px;
		width: 100%;
	}

	/* Frosted-glass frame for the JPEG logo.
	   Remove .logo-frame styles and unwrap the <img> once a transparent PNG is available. */
	.logo-frame {
		background: rgba(255, 255, 255, 0.14);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border: 1px solid rgba(255, 255, 255, 0.22);
		border-radius: 14px;
		padding: 1rem 2rem;
		transition: transform 0.3s ease;
	}

	.logo-frame:hover {
		transform: scale(1.02);
	}

	.logo {
		width: clamp(110px, 18vw, 190px);
		height: auto;
	}

	.hero-text {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}

	.company-name {
		font-size: clamp(2rem, 5.5vw, 3.75rem);
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #ffffff;
		line-height: 1.05;
		text-shadow: 0 2px 24px rgba(0, 0, 0, 0.35);
	}

	.tagline {
		font-size: clamp(0.85rem, 2vw, 1.1rem);
		font-weight: 300;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.82);
		text-shadow: 0 1px 12px rgba(0, 0, 0, 0.3);
		position: relative;
		padding-top: 1rem;
	}

	.tagline::before {
		content: '';
		position: absolute;
		top: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 3rem;
		height: 1px;
		background: var(--gold);
	}

	/* Bouncing scroll cue */
	.scroll-cue {
		position: absolute;
		bottom: 2rem;
		left: 50%;
		transform: translateX(-50%);
		z-index: 1;
		color: rgba(255, 255, 255, 0.5);
		animation: scroll-bounce 2.2s ease-in-out infinite;
	}

	@keyframes scroll-bounce {
		0%,
		100% {
			transform: translateX(-50%) translateY(0);
			opacity: 0.5;
		}
		50% {
			transform: translateX(-50%) translateY(10px);
			opacity: 0.9;
		}
	}
</style>
