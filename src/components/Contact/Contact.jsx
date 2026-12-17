import { useEffect, useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { TbArrowUp, TbArrowUpRight } from 'react-icons/tb';
import { contactLinks, profile } from '../../data/profile';
import { initReveal, initSunset } from '../../animations/reveal';
import { useAnimation } from '../../hooks/useAnimation';
import SectionHead from '../ui/SectionHead';
import styles from './Contact.module.css';

const EMAIL = profile.socials.email;
const socials = contactLinks.filter((link) => link.id !== 'email');

const clock = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

// Hora em São Paulo, para quem escreve de outro fuso.
function LocalTime({ className }) {
  const { t } = useTranslation();
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setTime(clock.format(new Date())), 15000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className={className}>
      {t('hero.location')} · {time}
    </p>
  );
}

function CopyEmail() {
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
    <button type="button" className="btn" data-copied={copied || undefined} onClick={copy}>
      <span aria-live="polite">{copied ? t('contact.copied') : t('contact.copy')}</span>
    </button>
  );
}

const initContact = (section) => {
  const a = initReveal(section);
  const b = initSunset(section);
  return () => {
    a();
    b();
  };
};

export default function Contact() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initContact);

  return (
    <section ref={ref} id="contact" className={`section ${styles.contact}`}>
      <div className="wrap">
        <SectionHead id="contact" />

        <div className={`grid ${styles.body}`}>
          <h2 className={`h2 ${styles.heading}`} data-reveal="lines">
            <span className="line-mask">
              <span>
                <Trans i18nKey="contact.h1a" />
              </span>
            </span>
            <span className="line-mask">
              <span>
                <Trans i18nKey="contact.h1b" components={{ em: <em /> }} />
              </span>
            </span>
          </h2>

          <div className={styles.note} data-reveal="fade">
            <p className="muted">{t('contact.note')}</p>
            <p className={`label label--ink ${styles.status}`}>
              <span className="status-dot" aria-hidden="true" />
              {t('contact.status')}
            </p>
          </div>

          <a className={styles.mail} href={`mailto:${EMAIL}`}>
            <span className="label">{t('contact.email')}</span>
            <span className={styles.mail__text} data-reveal="chars" aria-hidden="true">
              {[...EMAIL].map((char, i) => (
                <span key={i} className={styles.mail__char} style={{ '--i': i }} data-char>
                  {char}
                </span>
              ))}
              <TbArrowUpRight className={styles.mail__arrow} />
            </span>
            <span className="visually-hidden">{EMAIL}</span>
          </a>

          <div className={styles.copy}>
            <CopyEmail />
          </div>

          <ul
            className={styles.socials}
            aria-label={t('contact.socialsAria')}
            data-reveal="stagger"
          >
            {socials.map((link) => (
              <li key={link.id}>
                <a href={link.href} target="_blank" rel="noreferrer" className={styles.social}>
                  <span className={styles.social__name}>{t(`contact.${link.id}`)}</span>
                  <span className="label">{link.value}</span>
                  <TbArrowUpRight aria-hidden="true" className={styles.social__arrow} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* O sol do hero se põe atrás do horizonte. */}
      <div className={styles.horizon} aria-hidden="true">
        <span className={styles.sun} data-sunset />
      </div>

      <footer className={`wrap ${styles.footer}`}>
        <p className="label">
          {t('contact.footerCopy', {
            year: profile.year,
            name: `${profile.name.first} ${profile.name.last}`,
          })}
        </p>
        <LocalTime className="label" />
        <a href="#top" className={`label label--ink ${styles.top}`}>
          {t('contact.backToTop')}
          <TbArrowUp aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
