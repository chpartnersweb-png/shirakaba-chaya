import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const hero = document.querySelector<HTMLElement>('[data-hero]');
const header = document.querySelector<HTMLElement>('[data-site-header]');

if (header) {
  const updateHeader = () => header.classList.toggle('is-at-top', window.scrollY <= 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('pageshow', updateHeader);
}

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  if (!hero) return;

  const lenis = new Lenis({ autoRaf: true });
  lenis.on('scroll', ScrollTrigger.update);

  const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
  intro.from('[data-hero-image] img', { scale: 1.09, duration: 2.4 }, 0);
  intro.from('[data-hero-motion]', { opacity: 0.12, y: 14, duration: 1.05, stagger: 0.15 }, 0.22);
  intro.from('.hero-guide', { scaleY: 0, duration: 0.8 }, 1.04);

  gsap.to('[data-hero-image]', {
    yPercent: 14,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.from(element, {
      opacity: 0.22,
      y: 22,
      duration: 0.84,
      ease: 'power2.out',
      immediateRender: false,
      clearProps: 'opacity,transform',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true },
    });
  });

  return () => lenis.destroy();
});
