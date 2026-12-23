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
