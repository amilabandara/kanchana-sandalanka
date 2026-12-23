import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export function initMotion(): { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; lenis: Lenis | null } {
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (lenisInstance) {
		return { gsap, ScrollTrigger, lenis: lenisInstance };
	}

	if (prefersReducedMotion) {
		return { gsap, ScrollTrigger, lenis: null };
	}

	const lenis = new Lenis({
		autoRaf: false,
		duration: 1.75,
		easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
		smoothWheel: true,
		wheelMultiplier: 0.7,
		touchMultiplier: 1.1,
	});

	lenis.on('scroll', ScrollTrigger.update);

	const onTick = (time: number) => {
		lenis.raf(time * 1000);
	};

	gsap.ticker.add(onTick);
	gsap.ticker.lagSmoothing(0);

	lenisInstance = lenis;
	tickerCallback = onTick;

	// Smooth scroll for same-page hash anchors & brand home link via Lenis
	const scrollToHash = (hash: string, pushHistory = true) => {
		if (hash === '#hero' || hash === '#top') {
			lenis.scrollTo(0, { duration: 1.4 });
			if (pushHistory) history.pushState(null, '', '#hero');
			return;
		}

		const dest = document.querySelector<HTMLElement>(hash);
		if (!dest) return;

		const headerEl = document.querySelector<HTMLElement>('[data-site-header]');
		const headerOffset =
			hash === '#gallery' ? 0 : -Math.round((headerEl?.getBoundingClientRect().height ?? 88) * 0.65);

		// Wait one frame in case mobile drawer just unlocked body overflow
		requestAnimationFrame(() => {
			lenis.scrollTo(dest, { offset: headerOffset, duration: 1.4 });
			if (pushHistory) history.pushState(null, '', hash);
		});
	};

	document.addEventListener('click', (event) => {
		const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href]');
		if (!target) return;

		const rawHref = target.getAttribute('href') ?? '';

		// Clicking brand home link while already on "/" glides cleanly to top
		if (rawHref === '/' && window.location.pathname === '/') {
			event.preventDefault();
			scrollToHash('#hero', false);
			return;
		}

		if (!rawHref.startsWith('#') && !rawHref.startsWith('/#')) return;
		if (rawHref.startsWith('/#') && window.location.pathname !== '/') return;

		const hash = rawHref.slice(rawHref.indexOf('#'));
		if (hash.length <= 1) return;

		const dest = document.querySelector<HTMLElement>(hash);
		if (!dest) return;

		event.preventDefault();
		scrollToHash(hash, true);
	});

	// Refresh ScrollTrigger measurements once fonts and images finish loading (critical after pinned sections)
	const refreshTriggers = () => {
		ScrollTrigger.refresh();
		if (window.location.hash && window.location.hash.length > 1) {
			scrollToHash(window.location.hash, false);
		}
	};
	if (document.readyState === 'complete') {
		refreshTriggers();
	} else {
		window.addEventListener('load', refreshTriggers, { once: true });
	}
	document.fonts?.ready?.then(() => ScrollTrigger.refresh());

	return { gsap, ScrollTrigger, lenis };
}

export function destroyMotion(): void {
	if (tickerCallback) {
		gsap.ticker.remove(tickerCallback);
		tickerCallback = null;
	}

	if (lenisInstance) {
		lenisInstance.destroy();
		lenisInstance = null;
	}

	ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

export { gsap, ScrollTrigger };
