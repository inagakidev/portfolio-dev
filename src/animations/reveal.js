import { gsap } from '../lib/gsap';
import { withMotion } from './withMotion';
import { INTRO_REVEAL_EVENT, isIntroPlaying } from '../utils/intro';

const EASE = 'expo.out';

function onScroll(el, start = 'top 86%') {
  return { trigger: el, start, once: true };
}

// Revelações "de impressão" usadas em todas as seções. Cada elemento diz como
// entra pelo atributo data-reveal:
//   lines   — cada .line-mask > span sobe de dentro da máscara
//   fade    — sobe 24px e aparece
//   stagger — os filhos diretos entram em sequência
//   image   — a moldura abre de baixo para cima e a imagem assenta
//   rule    — o fio se desenha da esquerda para a direita
//   chars   — cada [data-char] sobe em sequência, como tipos sendo compostos
export const initReveal = withMotion((scope) => {
  scope.querySelectorAll('[data-reveal="lines"]').forEach((el) => {
    gsap.from(el.querySelectorAll('.line-mask > span'), {
      yPercent: 105,
      duration: 1.1,
      stagger: 0.08,
      ease: EASE,
      scrollTrigger: onScroll(el),
    });
  });

  scope.querySelectorAll('[data-reveal="fade"]').forEach((el) => {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 1,
      ease: EASE,
      scrollTrigger: onScroll(el, 'top 90%'),
    });
  });

  scope.querySelectorAll('[data-reveal="stagger"]').forEach((el) => {
    gsap.from(el.children, {
      y: 18,
      opacity: 0,
      duration: 0.9,
      stagger: 0.06,
      ease: EASE,
      scrollTrigger: onScroll(el, 'top 88%'),
    });
  });

  scope.querySelectorAll('[data-reveal="image"]').forEach((el) => {
    const tl = gsap.timeline({ scrollTrigger: onScroll(el, 'top 82%') });
    tl.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' });
    const img = el.querySelector('img');
    if (img) tl.from(img, { scale: 1.12, duration: 1.6, ease: EASE }, 0.15);
  });

  scope.querySelectorAll('[data-reveal="chars"]').forEach((el) => {
    gsap.from(el.querySelectorAll('[data-char]'), {
      yPercent: 110,
      duration: 0.9,
      stagger: 0.022,
      ease: EASE,
      scrollTrigger: onScroll(el, 'top 90%'),
    });
  });

  scope.querySelectorAll('[data-reveal="rule"]').forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(0% 100% 0% 0%)',
      duration: 1.2,
      ease: 'expo.inOut',
      scrollTrigger: onScroll(el, 'top 92%'),
    });
  });
});

// Entrada do hero: o retrato abre, o sol nasce atrás dele, o nome sobe linha
// a linha e o resto aparece. Na primeira visita espera a cortina da intro.
export const initHeroReveal = withMotion((hero) => {
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.from(hero.querySelector('[data-hero="plate"]'), {
    clipPath: 'inset(100% 0% 0% 0%)',
    duration: 1.4,
    ease: 'expo.inOut',
  })
    .from(hero.querySelector('[data-hero="portrait"]'), { scale: 1.1, duration: 1.8 }, 0.2)
    .from(hero.querySelector('[data-hero="sun"]'), { y: 90, opacity: 0, duration: 1.8 }, 0.5)
    .from(
      hero.querySelectorAll('[data-hero="name"] .line-mask > span'),
      {
        yPercent: 105,
        duration: 1.2,
        stagger: 0.09,
      },
      0.35,
    )
    .from(
      hero.querySelectorAll('[data-hero="fade"]'),
      {
        y: 16,
        opacity: 0,
        duration: 1,
        stagger: 0.07,
      },
      0.8,
    )
    .from(
      hero.querySelectorAll('[data-hero="rule"]'),
      {
        clipPath: 'inset(0% 100% 0% 0%)',
        duration: 1.2,
        ease: 'expo.inOut',
      },
      0.4,
    );

  // O sol desce devagar enquanto a página rola: o hero "se põe".
  gsap.to(hero.querySelector('[data-hero="sun"]'), {
    yPercent: 35,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });

  if (isIntroPlaying()) {
    tl.pause(0);
    const play = () => tl.play();
    window.addEventListener(INTRO_REVEAL_EVENT, play, { once: true });
    return () => window.removeEventListener(INTRO_REVEAL_EVENT, play);
  }
  return undefined;
});

// Contato: o sol do hero volta e se põe atrás do horizonte enquanto a seção
// sobe na tela.
export const initSunset = withMotion((section) => {
  const sun = section.querySelector('[data-sunset]');
  if (!sun) return;
  gsap.fromTo(
    sun,
    { yPercent: 0 },
    {
      yPercent: 45,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom bottom', scrub: true },
    },
  );
});
