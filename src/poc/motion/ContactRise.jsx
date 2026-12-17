import { useLayoutEffect, useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { TbArrowUpRight } from 'react-icons/tb';
import { gsap } from '../../lib/gsap';
import { contactLinks, profile } from '../../data/profile';
import s from './ContactRise.module.css';
import { isReducedMotion } from './env';

function Heading({ id }) {
  const { t } = useTranslation();
  return (
    <>
      <p className={`eyebrow ${s.eyebrow}`}>
        <span className="jp" lang="ja">
          第四章
        </span>
        {t('contact.eyebrow')}
      </p>
      <h2 id={id} className={s.title}>
        <span className={s.titleLine}>{t('contact.h1a')}</span>
        <span className={s.titleLine}>
          <Trans i18nKey="contact.h1b" components={{ em: <em /> }} />
        </span>
      </h2>
    </>
  );
}

function Details() {
  const { t } = useTranslation();
  return (
    <>
      <p className={s.note} data-reveal>
        {t('contact.note')}
      </p>
      <a className={s.mail} href={`mailto:${profile.socials.email}`} data-reveal>
        {profile.socials.email}
        <TbArrowUpRight aria-hidden="true" />
      </a>
      <ul className={s.links} aria-label={t('contact.socialsAria')}>
        {contactLinks
          .filter((l) => l.id !== 'email')
          .map((l) => (
            <li key={l.id} data-reveal>
              <a href={l.href} target="_blank" rel="noreferrer">
                <span className={s.links__label}>{t(`contact.${l.id}`)}</span>
                {l.value}
              </a>
            </li>
          ))}
      </ul>
    </>
  );
}

// Experimento C (parte 2): da área clara para o vermelho do contato.
// Um sol pequeno nasce embaixo do título e cresce até virar a seção inteira.
// São duas camadas iguais: papel com tinta embaixo e vermelho com branco em
// cima, recortado pelo círculo. Onde o sol passa, o título já troca de cor.
export default function ContactRise() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const reduced = isReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const section = ref.current;
    const q = gsap.utils.selector(section);
    const [sun] = q('[data-sun]');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });
      tl
        // nasce: o disco sobe do pé da tela até logo abaixo do título
        .fromTo(
          sun,
          { '--cy': '118%', '--r': '7vmin' },
          { '--cy': '76%', duration: 0.35, ease: 'power2.out' },
          0,
        )
        // e cresce, subindo até o centro, até cobrir a seção
        .to(sun, { '--r': '78vmax', '--cy': '50%', duration: 0.42, ease: 'power2.in' }, 0.42)
        .fromTo(
          q('[data-sun] [data-reveal]'),
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.1, stagger: 0.025, ease: 'power2.out' },
          0.82,
        );
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={ref}
      id="contact"
      className={s.contact}
      aria-labelledby="contact-title"
      data-reduced={reduced ? '' : undefined}
    >
      <div className={s.sticky}>
        <div className={`${s.layer} ${s.paper}`} aria-hidden="true" inert>
          <div className={s.inner}>
            <Heading />
            {/* mesmo conteúdo, invisível, para o título ficar na mesma altura */}
            <div className={s.ghost}>
              <Details />
            </div>
          </div>
        </div>

        <div className={`${s.layer} ${s.red}`} data-sun>
          <div className={s.inner}>
            <Heading id="contact-title" />
            <Details />
          </div>
          <p className={s.footer} data-reveal>
            {t('contact.footerCopy', { year: profile.year })}
          </p>
        </div>
      </div>
    </section>
  );
}
