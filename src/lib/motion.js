import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// shared state between DOM animations and the 3D scene
export const store = { section: 0, velocity: 0, intro: 0 };

export const prefersReduced =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export let lenis = null;

export function initSmoothScroll() {
  if (prefersReduced) return () => {};
  lenis = new Lenis({ lerp: 0.08, smoothWheel: true });

  lenis.on('scroll', (e) => {
    store.velocity = e.velocity;   // feeds the orb's "energy"
    ScrollTrigger.update();        // keep GSAP in sync with Lenis
  });

  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);           // one clock for everything
  gsap.ticker.lagSmoothing(0);

  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
}

export function scrollTo(target) {
  if (lenis) lenis.scrollTo(target, { duration: 1.6 });
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
}