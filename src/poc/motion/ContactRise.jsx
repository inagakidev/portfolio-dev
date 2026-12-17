import { useLayoutEffect, useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import {
  TbArrowUp,
  TbArrowUpRight,
  TbBrandGithub,
  TbBrandInstagram,
  TbBrandLinkedin,
  TbCheck,
  TbCopy,
} from 'react-icons/tb';
import { gsap } from '../../lib/gsap';
import { contactLinks, profile } from '../../data/profile';
import TokyoClock from '../../components/Decorative/TokyoClock';
import SectionHead from '../../components/ui/SectionHead';
// O contato do site, com o mesmo conteúdo e os mesmos estilos (só lidos).
import c from '../../components/Contact/Contact.module.css';
import s from './ContactRise.module.css';
import { isReducedMotion } from './env';

const ICONS = { linkedin: TbBrandLinkedin, github: TbBrandGithub, instagram: TbBrandInstagram };
const EMAIL = profile.socials.email;
const socials = contactLinks.filter((link) => link.id !== 'email');
const MARQUEE = Array.from({ length: 6 });

function CopyEmail({ tabIndex }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      className={c.copy}
      data-copied={copied}
      onClick={copy}
      tabIndex={tabIndex}
      data-reveal
    >
      <span className={c.copy__icon} key={String(copied)} aria-hidden="true">
        {copied ? <TbCheck /> : <TbCopy />}
      </span>
      <span aria-live="polite">{copied ? t('contact.copied') : t('contact.copy')}</span>
    </button>
  );
}

// O conteúdo inteiro do contato. A camada de papel usa o mesmo conteúdo,
// invisível fora do título, para o título ficar exatamente na mesma altura
// nas duas camadas.
function Body({ ghost = false }) {
  const { t } = useTranslation();
  const tab = ghost ? -1 : undefined;

  return (
    <>
      <div className={`${c.marquee} ${ghost ? s.hidden : ''}`} aria-hidden="true" data-reveal>
        <div className={c.marquee__track}>
          {MARQUEE.map((_, i) => (
            <span key={i} lang="ja">
              連絡 <small>Contact</small>
            </span>
          ))}
        </div>
      </div>

      <div className={`section__inner ${c.inner} ${s.inner}`}>
        <SectionHead id="contact" />

        <h2
          id={ghost ? undefined : 'contact-title'}
          className={`section-heading ${c.heading}`}
          data-heading
        >
          <span>
            <Trans i18nKey="contact.h1a" />
          </span>
          <span>
            <Trans i18nKey="contact.h1b" components={{ em: <em /> }} />
          </span>
        </h2>

        <div className={`${s.group} ${ghost ? s.hidden : ''}`}>
          <p className={c.note} data-reveal>
            {t('contact.note')}
          </p>

          <p className={c.status} data-reveal>
            <span className={c.status__dot} aria-hidden="true" />
            {t('contact.status')}
          </p>

          <a className={c.mail} href={`mailto:${EMAIL}`} tabIndex={tab}>
            <span className="visually-hidden">{t('contact.email')}: </span>
            <span className={c.mail__text} aria-hidden="true">
              {[...EMAIL].map((char, i) => (
                <span key={i} className={c.mail__char} style={{ '--i': i }} data-char>
                  {char}
                </span>
              ))}
            </span>
            <span className="visually-hidden">{EMAIL}</span>
            <TbArrowUpRight className={c.mail__arrow} aria-hidden="true" />
          </a>

          <div className={c.actions}>
            <CopyEmail tabIndex={tab} />
            <ul className={c.socials} aria-label={t('contact.socialsAria')}>
              {socials.map((link) => {
                const Icon = ICONS[link.id];
                return (
                  <li key={link.id} data-reveal>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={c.pill}
                      tabIndex={tab}
                      aria-label={`${t(`contact.${link.id}`)} · ${link.value}`}
                    >
                      <Icon className={c.pill__icon} aria-hidden="true" />
                      {t(`contact.${link.id}`)}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <footer className={`${c.footer} ${ghost ? s.hidden : ''}`} data-reveal>
        <div className={c.footer__inner}>
          <p className={c.footer__copy}>
            {t('contact.footerCopy', {
              year: profile.year,
              name: `${profile.name.first} ${profile.name.last}`,
            })}
          </p>
          <TokyoClock className={c.footer__note} />
          <button
            type="button"
            className={c.backTop}
            tabIndex={tab}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className={c.backTop__arrow} aria-hidden="true">
              <TbArrowUp />
            </span>
            <span className="eyebrow">{t('contact.backToTop')}</span>
          </button>
        </div>
      </footer>
    </>
  );
}

// Experimento C: da área clara para o vermelho do contato.
// Um sol pequeno nasce embaixo do título e cresce até virar a seção inteira.
// São duas camadas iguais: papel com tinta embaixo e o contato vermelho em
// cima, recortado pelo círculo. Onde o sol passa, o título já troca de cor.
// `onCovered` avisa quando o vermelho cobre a tela (a navbar troca de cor).
export default function ContactRise({ onCovered }) {
  const ref = useRef(null);
  const reduced = isReducedMotion();

  useLayoutEffect(() => {
    const section = ref.current;
    const q = gsap.utils.selector(section);
    const [sticky] = q('[data-sticky]');
    const [sun] = q('[data-sun]');
    const [heading] = q('[data-sun] [data-heading]');

    // Conteúdo mais alto que a tela (celular): o bloco preso encosta pela
    // base em vez de pelo topo, para nada ficar cortado.
    const fit = () => {
      sticky.style.setProperty(
        '--stick',
        `${Math.min(0, window.innerHeight - sun.offsetHeight)}px`,
      );
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(sun);

    if (reduced) {
      return () => ro.disconnect();
    }

    const ctx = gsap.context(() => {
      const vmin = () => Math.min(window.innerWidth, window.innerHeight) / 100;
      const below = () => heading.offsetTop + heading.offsetHeight + vmin() * 13;
      const full = () => Math.hypot(sun.offsetWidth, sun.offsetHeight) / 2 + 40;
      let covered = false;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = self.progress > 0.78;
            if (next !== covered) {
              covered = next;
              onCovered?.(next);
            }
          },
        },
      });

      tl
        // nasce: o disco sobe do pé da seção até logo abaixo do título
        .fromTo(
          sun,
          { '--cy': () => `${sun.offsetHeight + vmin() * 12}px`, '--r': () => `${vmin() * 7}px` },
          { '--cy': () => `${below()}px`, duration: 0.35, ease: 'power2.out' },
          0,
        )
        // e cresce, indo para o centro, até cobrir a seção
        .to(
          sun,
          {
            '--r': () => `${full()}px`,
            '--cy': () => `${sun.offsetHeight / 2}px`,
            duration: 0.42,
            ease: 'power2.in',
          },
          0.42,
        );

      // O resto do contato chega depois que o vermelho cobre. Timeline sem
      // invalidate, para um refresh não apagar os estados iniciais.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: () => `bottom-=${window.innerHeight * 0.34} bottom`,
            end: 'bottom bottom',
            scrub: 0.6,
          },
        })
        .fromTo(
          q('[data-sun] [data-char]'),
          { yPercent: 110, rotate: 8, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.02, duration: 0.5, ease: 'power4.out' },
          0,
        )
        .fromTo(
          q('[data-sun] [data-reveal]'),
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' },
          0.05,
        );
    }, section);

    return () => {
      ro.disconnect();
      ctx.revert();
    };
  }, [reduced, onCovered]);

  return (
    <section
      ref={ref}
      id="contact"
      className={s.contact}
      aria-labelledby="contact-title"
      data-reduced={reduced ? '' : undefined}
    >
      <div className={s.sticky} data-sticky>
        <div className={`${s.layer} ${s.paper}`} aria-hidden="true" inert>
          <Body ghost />
        </div>
        <div className={`${c.contact} ${s.layer} ${s.red}`} data-sun>
          <Body />
        </div>
      </div>
      <div className={s.track} aria-hidden="true" />
    </section>
  );
}
