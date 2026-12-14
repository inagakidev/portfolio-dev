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

  // Polaroid e carimbo "pousam" na mesa com uma rotação leve.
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

  // Profundidade no scroll: cada peça da colagem anda num ritmo; as do fundo
  // ficam para trás e as da frente avançam (data-depth em AboutCollage).
  section.querySelectorAll('[data-depth]').forEach((el) => {
    const depth = Number(el.dataset.depth) || 0;
    if (!depth) return;
    gsap.fromTo(
      el,
      { y: depth * 3 },
      {
        y: depth * -3,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      },
    );
  });

  // As pastas chegam em sequência, como papéis pousando na mesa.
  gsap.from(section.querySelectorAll('[data-anim="folder"]'), {
    y: 40,
    rotate: (i) => (i % 2 ? 3 : -3),
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'back.out(1.4)',
    scrollTrigger: { trigger: section.querySelector('[data-anim="folder"]'), start: 'top 90%' },
  });
});

export const initContactAnimations = withMotion((section) => {
  revealHeadings(section);
  revealRows(section, { y: 30, start: 'top 95%', delay: (i) => 0.2 + i * 0.08 });

  // O e-mail sobe letra por letra, cada uma de dentro da própria linha.
  const mail = section.querySelector('[data-anim="mail"]');
  if (mail) {
    gsap.from(mail.querySelectorAll('[data-char]'), {
      yPercent: 110,
      rotate: 8,
      opacity: 0,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.025,
      scrollTrigger: { trigger: mail, start: 'top 90%' },
    });
  }
});
