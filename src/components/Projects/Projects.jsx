import { useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { TbArrowUpRight } from 'react-icons/tb';
import { projects } from '../../data/projects';
import { initReveal } from '../../animations/reveal';
import { useAnimation } from '../../hooks/useAnimation';
import MarketingShelf from '../Marketing/MarketingShelf';
import ResponsiveImage from '../ui/ResponsiveImage';
import SectionHead from '../ui/SectionHead';
import styles from './Projects.module.css';

// Um projeto como página de livro de arte: imagem grande numa moldura de
// papel e a ficha técnica ao lado. Os projetos alternam de lado.
function Work({ project, flip }) {
  const { t } = useTranslation();
  const title = project.title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <article className={`grid ${styles.work}`} data-flip={flip || undefined} id={project.id}>
      <a
        href={project.links.url}
        target="_blank"
        rel="noreferrer"
        className={styles.media}
        tabIndex={-1}
        aria-hidden="true"
      >
        <span className={styles.frame} data-reveal="image">
          <ResponsiveImage
            image={project.image}
            alt=""
            className={styles.img}
            sizes="(max-width: 900px) 100vw, 62vw"
          />
        </span>
        <span className={styles.hover}>
          {t('projects.visit')}
          <TbArrowUpRight />
        </span>
      </a>

      <div className={styles.info} data-reveal="stagger">
        <span className={styles.num}>{project.number}</span>
        <h3 className={styles.title}>
          {title}
          <span className="label jp" lang="ja">
            {project.jp}
          </span>
        </h3>
        <p className={styles.desc}>{t(`projects.list.${project.id}.description`)}</p>
        <dl className={styles.spec}>
          <div>
            <dt className="label">{t('projects.spec.type')}</dt>
            <dd>{t(`projects.list.${project.id}.category`)}</dd>
          </div>
          <div>
            <dt className="label">{t('projects.spec.stack')}</dt>
            <dd aria-label={t('projects.techsAria')}>{project.techs.join(' / ')}</dd>
          </div>
          <div>
            <dt className="label">{t('projects.spec.year')}</dt>
            <dd>{project.year}</dd>
          </div>
        </dl>
        <a
          href={project.links.url}
          target="_blank"
          rel="noreferrer"
          className="link link--up"
          aria-label={`${t('projects.visit')}: ${title}`}
        >
          {t('projects.visit')}
          <TbArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initReveal);

  return (
    <section ref={ref} id="projects" className="section">
      <div className="wrap">
        <SectionHead id="projects" />

        <div className={`grid ${styles.head}`}>
          <h2 className="h2" data-reveal="lines">
            <span className="line-mask">
              <span>
                <Trans i18nKey="projects.h1a" />{' '}
                <Trans i18nKey="projects.h1b" components={{ em: <em /> }} />
              </span>
            </span>
          </h2>
          <p className="muted" data-reveal="fade">
            {t('projects.intro')}
          </p>
        </div>

        {projects.map((project, i) => (
          <Work key={project.id} project={project} flip={i % 2 === 1} />
        ))}

        <MarketingShelf />
      </div>
    </section>
  );
}
