import { useLayoutEffect, useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { gsap } from '../../lib/gsap';
import { collageImages } from '../../data/images';
import s from './Statement.module.css';
import { toWords } from './words';
import { DUR, EASE } from './tokens';
import { isReducedMotion } from './env';

// Experimento C (parte 1): a frase do About se escreve com a leitura.
// Cada palavra sai de tinta clara para tinta cheia no ritmo do scroll, e as
// duas palavras de ênfase (design, código) terminam em vermelho. O leque
// abre junto, como quem acompanha a frase.
export default function Statement() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const reduced = isReducedMotion();
  const words = toWords(t('about.intro'));

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const section = ref.current;
    const q = gsap.utils.selector(section);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        q('[data-line]'),
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: DUR.reveal,
          stagger: 0.1,
          ease: EASE.settle,
          scrollTrigger: { trigger: section, start: 'top 70%' },
        },
      );

      gsap.fromTo(
        q('[data-word]'),
        { '--fill': 0 },
        {
          '--fill': 1,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: {
            trigger: q('[data-statement]')[0],
            start: 'top 78%',
            end: 'bottom 48%',
            scrub: 0.5,
          },
        },
      );

      gsap.fromTo(
        q('[data-fan]'),
        { rotate: -24, yPercent: 18, autoAlpha: 0 },
        {
          rotate: 4,
          yPercent: -8,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 85%', end: 'bottom 30%', scrub: 0.8 },
        },
      );
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={ref}
      className={s.statement}
      aria-labelledby="statement-title"
      data-reduced={reduced ? '' : undefined}
    >
      <div className={s.inner}>
        <p className={`eyebrow ${s.eyebrow}`}>
          <span className="jp" lang="ja">
            私について
          </span>
          {t('about.eyebrow')}
        </p>
        <h2 id="statement-title" className={s.title}>
          <span className={s.line}>
            <span data-line>
              <Trans i18nKey="about.h1a" components={{ em: <em /> }} />
            </span>
          </span>
          <span className={s.line}>
            <span data-line>
              <Trans i18nKey="about.h1b" components={{ em: <em /> }} />
            </span>
          </span>
        </h2>
        <p className={s.text} data-statement>
          {words.map(({ word, strong }, i) => (
            <span key={i} className={strong ? `${s.word} ${s.strong}` : s.word} data-word>
              {word}{' '}
            </span>
          ))}
        </p>
      </div>
      <img
        className={s.fan}
        src={collageImages.sensu.src}
        width={collageImages.sensu.width}
        height={collageImages.sensu.height}
        alt=""
        aria-hidden="true"
        loading="lazy"
        data-fan
      />
    </section>
  );
}
