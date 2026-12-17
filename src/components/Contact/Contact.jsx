import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import {
  TbArrowUp,
  TbArrowUpRight,
  TbBrandGithub,
  TbBrandInstagram,
  TbBrandLinkedin,
  TbCheck,
  TbCopy,
} from 'react-icons/tb';
import { contactLinks, profile } from '../../data/profile';
import { initContactAnimations } from '../../animations/sectionAnimations';
import { useAnimation } from '../../hooks/useAnimation';
import { useMagnetic } from '../../hooks/useMagnetic';
import TokyoClock from '../Decorative/TokyoClock';
import SectionHead from '../ui/SectionHead';
import styles from './Contact.module.css';

const ICONS = { linkedin: TbBrandLinkedin, github: TbBrandGithub, instagram: TbBrandInstagram };
const EMAIL = profile.socials.email;
const socials = contactLinks.filter((link) => link.id !== 'email');
const MARQUEE = Array.from({ length: 6 });

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Copiar e-mail: o ícone gira para fora enquanto o check entra, a palavra
// rola de "Copiar" para "Copiado" e a largura acompanha com uma mola.
function CopyEmail() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [widths, setWidths] = useState(null);
  const timer = useRef(null);
  const copyRef = useRef(null);
  const doneRef = useRef(null);
  const label = t('contact.copy');
  const done = t('contact.copied');

  useLayoutEffect(() => {
    const measure = () =>
      setWidths({
        copy: copyRef.current.getBoundingClientRect().width,
        done: doneRef.current.getBoundingClientRect().width,
      });
    measure();
    document.fonts?.ready.then(measure);
  }, [label, done]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      type="button"
      className={styles.copy}
      data-copied={copied}
      onClick={copy}
      aria-label={label}
      data-anim="row"
      data-magnetic
    >
      <span className={styles.copy__inner} data-magnetic-inner>
        <span className={styles.copy__icons} aria-hidden="true">
          <TbCopy className={styles.copy__iconCopy} />
          <TbCheck className={styles.copy__iconDone} />
        </span>
        <span
          className={styles.copy__words}
          aria-hidden="true"
          style={widths ? { width: `${copied ? widths.done : widths.copy}px` } : undefined}
        >
          <span ref={copyRef} className={styles.copy__word}>
            {label}
          </span>
          <span ref={doneRef} className={styles.copy__word} data-done>
            {done}
          </span>
        </span>
      </span>
      <span className="visually-hidden" aria-live="polite">
        {copied ? done : ''}
      </span>
    </button>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initContactAnimations);
  useMagnetic(ref);

  return (
    <section ref={ref} id="contact" className={`section ${styles.contact}`}>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marquee__track}>
          {MARQUEE.map((_, i) => (
            <span key={i} lang="ja">
              連絡 <small>Contact</small>
            </span>
          ))}
        </div>
      </div>

      <div className={`section__inner ${styles.inner}`}>
        <SectionHead id="contact" />

        <h2 className={`section-heading ${styles.heading}`}>
          <span data-anim="heading">
            <Trans i18nKey="contact.h1a" />
          </span>
          <span data-anim="heading">
            <Trans i18nKey="contact.h1b" components={{ em: <em /> }} />
          </span>
        </h2>

        <p className={styles.note} data-anim="heading">
          {t('contact.note')}
        </p>

        <p className={styles.status} data-anim="row">
          <span className={styles.status__dot} aria-hidden="true" />
          {t('contact.status')}
        </p>

        <a className={styles.mail} href={`mailto:${EMAIL}`} data-anim="mail">
          <span className="visually-hidden">{t('contact.email')}: </span>
          <span className={styles.mail__text} aria-hidden="true">
            {[...EMAIL].map((char, i) => (
              <span key={i} className={styles.mail__char} style={{ '--i': i }} data-char>
                {char}
              </span>
            ))}
          </span>
          <span className="visually-hidden">{EMAIL}</span>
          <TbArrowUpRight className={styles.mail__arrow} aria-hidden="true" />
        </a>

        <div className={styles.actions}>
          <CopyEmail />
          <ul className={styles.socials} aria-label={t('contact.socialsAria')}>
            {socials.map((link) => {
              const Icon = ICONS[link.id];
              return (
                <li key={link.id} data-anim="row">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.pill}
                    aria-label={`${t(`contact.${link.id}`)} · ${link.value}`}
                  >
                    <Icon className={styles.pill__icon} aria-hidden="true" />
                    {t(`contact.${link.id}`)}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footer__inner}>
          <p className={styles.footer__copy}>
            {t('contact.footerCopy', {
              year: profile.year,
              name: `${profile.name.first} ${profile.name.last}`,
            })}
          </p>

          <TokyoClock className={styles.footer__note} />

          <button type="button" className={styles.backTop} onClick={scrollToTop}>
            <span className={styles.backTop__arrow} aria-hidden="true">
              <TbArrowUp />
            </span>
            <span className="eyebrow">{t('contact.backToTop')}</span>
          </button>
        </div>
      </footer>
    </section>
  );
}
