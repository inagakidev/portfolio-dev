import { gsap } from '../lib/gsap';
import { withMotion } from './withMotion';

export function revealHeadings(section) {
  section.querySelectorAll('[data-anim="heading"]').forEach((el, i) =>
    gsap.fromTo(
      el,
      { xPercent: -8, opacity: 0 },
      {
        xPercent: 0,
        opacity: 1,
        duration: 1.1,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 82%' },
      },
    ),
  );
}

function revealRows(section, { y, start, delay }) {
  section.querySelectorAll('[data-anim="row"]').forEach((el, i) =>
    gsap.fromTo(
      el,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        delay: delay(i),
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start },
      },
    ),
  );
}

export const initAboutAnimations = withMotion((section) => {
  revealHeadings(section);

  section.querySelectorAll('[data-anim="para"]').forEach((el, i) => {
    gsap.fromTo(
      el,
      { y: 44, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      },
    );
  });

  // Polaroid, carimbo e post-it "pousam" na mesa com uma rotação leve.
  section.querySelectorAll('[data-anim="pin"]').forEach((el, i) => {
    gsap.from(el, {
      y: 50,
      rotate: i % 2 ? 8 : -8,
      opacity: 0,
      duration: 1.1,
      delay: i * 0.12,
      ease: 'back.out(1.4)',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  gsap.from(section.querySelectorAll('[data-anim="tool"]'), {
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.05,
    ease: 'back.out(1.6)',
    scrollTrigger: { trigger: section.querySelector('[data-anim="tools"]'), start: 'top 90%' },
  });
});

export const initMarqueeAnimation = withMotion((strip) => {
  gsap.to(strip.querySelector('[data-anim="marquee"]'), {
    xPercent: -50,
    ease: 'none',
    scrollTrigger: { trigger: strip, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
  });
});

export const initContactAnimations = withMotion((section) => {
  revealHeadings(section);
  revealRows(section, { y: 36, start: 'top 90%', delay: (i) => i * 0.08 });
});
