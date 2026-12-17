import { gsap } from '../../lib/gsap';
import { revealHeadings } from '../../animations/sectionAnimations';

export function initProjectAnimations(container) {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: reduce)', () => {
    container.querySelectorAll('[data-project]').forEach((project) => {
      const panels = project.querySelectorAll('[data-anim="shoji-panel"]');
      gsap.set(panels, { xPercent: (i) => (i === 0 ? -100 : 100) });
    });
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    revealHeadings(container);

    container.querySelectorAll('[data-project]').forEach((project) => {
      const title = project.querySelector('[data-anim="title"]');
      const num = project.querySelectorAll('[data-anim="num"]');
      const image = project.querySelector('[data-anim="image"]');
      const panels = project.querySelectorAll('[data-anim="shoji-panel"]');
      const text = project.querySelector('[data-anim="text"]');

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: project,
          start: 'top 80%',
          end: 'bottom 35%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(title, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'expo.out' })
        .fromTo(
          num,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.06 },
          '-=0.8',
        )
        .fromTo(image, { scale: 1.03 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, '-=0.8')
        .fromTo(
          panels,
          { xPercent: 0 },
          {
            xPercent: (i) => (i === 0 ? -100 : 100),
            duration: 1.25,
            ease: 'expo.inOut',
            stagger: 0.04,
          },
          '<',
        )
        .fromTo(text, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, '-=0.9');
    });
  });

  return () => mm.revert();
}
