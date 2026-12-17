import { gsap } from '../../lib/gsap';
import { INTRO_REVEAL_EVENT, isIntroPlaying } from '../../utils/intro';

// Progresso do scroll a partir do qual o índice (pasta) abre sozinho.
const REVEAL_OPEN_AT = 0.7;

export function initHeroAnimation({
  section,
  cover,
  scene,
  circle,
  circleWrap,
  reveal,
  nav = {},
  onRevealChange,
}) {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Entrada em três tempos, sem elementos vindo de direções opostas:
    // 1) a cena assenta (escala mínima, longa); 2) o nome sobe por trás da
    // máscara da linha; 3) rótulos e textos chegam juntos, curtos.
    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
    intro
      .fromTo(
        scene.querySelectorAll('[data-scene-in]'),
        { opacity: 0, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 1.8, stagger: 0.12, ease: 'power2.out' },
        0,
      )
      .fromTo(
        cover.querySelectorAll('[data-hero-line]'),
        { yPercent: 105 },
        { yPercent: 0, duration: 1.3, stagger: 0.12 },
        0.25,
      )
      .fromTo(
        cover.querySelectorAll('[data-hero-label]'),
        { opacity: 0 },
        { opacity: 1, duration: 1, stagger: 0.05, ease: 'power1.out' },
        0.6,
      )
      .fromTo(
        cover.querySelectorAll('[data-hero-fade]:not(h1)'),
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.08 },
        0.7,
      );

    // Na primeira visita a abertura cobre a tela: a entrada espera ela abrir.
    if (isIntroPlaying()) {
      intro.pause(0);
      const play = () => intro.play();
      window.addEventListener(INTRO_REVEAL_EVENT, play, { once: true });
      return () => window.removeEventListener(INTRO_REVEAL_EVENT, play);
    }
    return undefined;
  });

  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(circle, { scale: 1, opacity: 0 });
    gsap.set(cover, { opacity: 1, pointerEvents: 'auto' });
    gsap.set(reveal, { opacity: 0, display: 'none', pointerEvents: 'none' });
    nav.onLeave?.();
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const coverScale = () => {
      const wrapRect = circleWrap.getBoundingClientRect();
      const size = Math.min(circle.offsetWidth, circle.offsetHeight);
      const cx = wrapRect.left + wrapRect.width / 2;
      const cy = wrapRect.top + wrapRect.height / 2;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const maxD = Math.max(
        Math.hypot(cx, cy),
        Math.hypot(w - cx, cy),
        Math.hypot(cx, h - cy),
        Math.hypot(w - cx, h - cy),
      );
      return Math.max((maxD * 1.06) / (size / 2), 2.4);
    };

    let revealOpen = false;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${window.innerHeight}`,
        scrub: 0.6,
        onUpdate: (self) => {
          // Fora do hero (um refresh do ScrollTrigger também chama onUpdate)
          // a navbar volta ao normal em vez de ficar escondida.
          if (self.isActive) nav.onUpdate?.(self.progress);
          else nav.onLeave?.();
          const open = self.progress >= REVEAL_OPEN_AT;
          if (open !== revealOpen) {
            revealOpen = open;
            onRevealChange?.(open);
          }
        },
        onLeave: () => nav.onLeave?.(),
        onLeaveBack: () => nav.onLeaveBack?.(),
      },
      defaults: { ease: 'none' },
    });

    tl.set(cover, { pointerEvents: 'auto' }, 0.05)
      .set(cover, { pointerEvents: 'none' }, 0.4)
      .to(
        cover.querySelectorAll('[data-hero-fade]'),
        {
          yPercent: -10,
          opacity: 0,
          duration: 0.3,
          stagger: 0.02,
          ease: 'power2.in',
        },
        0.12,
      )
      // o anel se enche de vermelho, a foto e a árvore se dissolvem e o disco cresce
      .to(circle, { opacity: 1, duration: 0.08 }, 0.03)
      .to(
        scene.querySelectorAll('[data-circle-fade]'),
        {
          opacity: 0,
          scale: 1.06,
          duration: 0.22,
          stagger: { each: 0.05, from: 'end' },
          ease: 'power1.in',
        },
        0.14,
      )
      .to(circle, { scale: coverScale, duration: 0.5, ease: 'power2.inOut' }, 0.1)
      .to(reveal, { opacity: 1, duration: 0.12, ease: 'power1.inOut' }, 0.62)
      .set(reveal, { pointerEvents: 'none' }, 0.58)
      .set(reveal, { pointerEvents: 'auto' }, 0.66)
      .fromTo(
        reveal.querySelectorAll('[data-reveal-el]'),
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.1, stagger: 0.035, ease: 'power3.out' },
        0.63,
      );
  });

  return () => mm.revert();
}
