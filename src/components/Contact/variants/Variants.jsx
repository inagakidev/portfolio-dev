import { useState } from 'react';
import {
  TbArrowUpRight,
  TbCopy,
  TbCheck,
  TbMail,
  TbBrandLinkedin,
  TbBrandGithub,
  TbBrandInstagram,
} from 'react-icons/tb';
import { contactLinks, profile } from '../../../data/profile';
import s from './Variants.module.css';

const ICONS = {
  email: TbMail,
  linkedin: TbBrandLinkedin,
  github: TbBrandGithub,
  instagram: TbBrandInstagram,
};
const LABEL = { email: 'E-mail', linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram' };
const KANJI = { email: '手紙', linkedin: '縁', github: '草', instagram: '写真' };
const socials = contactLinks.filter((l) => l.id !== 'email');
const email = profile.socials.email;

function CopyButton({ className }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        navigator.clipboard?.writeText(email);
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
    >
      {done ? <TbCheck aria-hidden="true" /> : <TbCopy aria-hidden="true" />}
      {done ? 'Copiado!' : 'Copiar e-mail'}
    </button>
  );
}

export function Postcard() {
  return (
    <div className={s.postcard}>
      <div className={s.postcard__msg}>
        <p className={s.hand}>
          Oi! Se você tem um projeto em mente, quer trocar uma ideia sobre desenvolvimento ou só
          quer dizer oi, me escreve.
        </p>
        <p className={`${s.hand} ${s.sign}`}>— Amanda</p>
      </div>
      <div className={s.postcard__addr}>
        <div className={s.stamp} aria-hidden="true">
          <span className="jp">愛</span>
          <small>2026</small>
        </div>
        <div className={s.postmark} aria-hidden="true">
          Brasil · 東京
        </div>
        <ul className={s.addr}>
          {contactLinks.map((l) => (
            <li key={l.id}>
              <span className={s.addr__label}>{LABEL[l.id]}</span>
              <a href={l.href} target={l.id === 'email' ? undefined : '_blank'} rel="noreferrer">
                {l.value}
              </a>
            </li>
          ))}
        </ul>
        <CopyButton className={s.copyInk} />
      </div>
    </div>
  );
}

export function BigEmail() {
  return (
    <div className={s.big}>
      <p className={s.status}>
        <span className={s.dot} /> Aberta a novas conversas
      </p>
      <a className={s.big__mail} href={`mailto:${email}`}>
        {email}
        <TbArrowUpRight aria-hidden="true" />
      </a>
      <div className={s.big__row}>
        <CopyButton className={s.copyRed} />
        <ul className={s.pills}>
          {socials.map((l) => {
            const Icon = ICONS[l.id];
            return (
              <li key={l.id}>
                <a href={l.href} target="_blank" rel="noreferrer" className={s.pill}>
                  <Icon aria-hidden="true" /> {LABEL[l.id]}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function Ema() {
  return (
    <div className={s.ema}>
      <span className={s.rope} aria-hidden="true" />
      <ul className={s.ema__list}>
        {contactLinks.map((l, i) => (
          <li key={l.id} style={{ '--i': i, '--drop': i % 2 ? '16px' : '0px' }}>
            <a
              href={l.href}
              target={l.id === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className={s.plaque}
            >
              <span className={s.plaque__kanji} lang="ja">
                {KANJI[l.id]}
              </span>
              <span className={s.plaque__label}>{LABEL[l.id]}</span>
              <span className={s.plaque__value}>{l.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
