import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { useTranslation, Trans } from 'react-i18next';
import { TbArrowUpRight } from 'react-icons/tb';
import { projects } from '../../data/projects';
import { initProjectAnimations } from '../../animations/projectAnimations';
import { useAnimation } from '../../hooks/useAnimation';
import { ScrollTrigger } from '../../lib/gsap';
import MarketingDrawer from '../Marketing/MarketingDrawer';
import SakuraBlossom from '../Decorative/SakuraBlossom';
import ResponsiveImage from '../ui/ResponsiveImage';
import SectionHead from '../ui/SectionHead';
import styles from './Projects.module.css';

function ProjectItem({ project, index }) {
  const { t } = useTranslation();
  const words = project.title.split(' ');
  const flip = index % 2 === 1;

  return (
    <article
      className={`${styles.project} ${flip ? styles['project--flip'] : ''}`}
      data-project
      id={project.id}
    >
      <header className={styles.project__head}>
        <p className={`eyebrow ${styles.project__eyebrow}`} data-anim="num">
          {t('projects.projectLabel', { num: project.number })}
          <span className={styles.project__year}>({project.year})</span>
        </p>
        <div className={styles.project__titlewrap}>
          <h3 className={styles.project__title} data-anim="title">
            {words.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </h3>
        </div>
        <span className={`jp ${styles.project__jp}`} data-anim="num" aria-hidden="true">
          {project.jp}
        </span>
        <span className={styles.project__num} data-anim="num" aria-hidden="true">
          {project.number}
        </span>
      </header>

      <div className={styles.project__body}>
        <div className={styles.project__media} data-anim="image">
          {project.links.url && (
            <a
              href={project.links.url}
              target="_blank"
              rel="noreferrer"
              className={styles.project__preview}
              tabIndex={-1}
              aria-hidden="true"
              data-cursor
            >
              <span className={styles.project__badge}>
                {t('projects.visit')}
                <TbArrowUpRight />
              </span>
            </a>
          )}
          {project.image && (
            <ResponsiveImage
              image={project.image}
              alt={t('projects.imageAlt', { title: project.title })}
              className={styles.project__img}
              sizes="(max-width: 960px) 100vw, 50vw"
            />
          )}
          <div className={styles.shoji} aria-hidden="true">
            <div
              className={`${styles.shoji__panel} ${styles['shoji__panel--left']}`}
              data-anim="shoji-panel"
            />
            <div
              className={`${styles.shoji__panel} ${styles['shoji__panel--right']}`}
              data-anim="shoji-panel"
            />
          </div>
        </div>

        <div className={styles.project__meta} data-anim="text">
          <p className={styles.project__category}>{t(`projects.list.${project.id}.category`)}</p>
          <p className={styles.project__desc}>{t(`projects.list.${project.id}.description`)}</p>
          <ul className={styles.project__techs} aria-label={t('projects.techsAria')}>
            {project.techs.map((tech) => (
              <li key={tech} className={styles.project__tech}>
                {tech}
              </li>
            ))}
          </ul>
          <div className={styles.project__links}>
            {project.links.url ? (
              <a
                href={project.links.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn--solid"
                data-cursor
              >
                <span className="btn__fill" />
                {t('projects.visit')}
                <span aria-hidden="true">
                  <TbArrowUpRight />
                </span>
              </a>
            ) : null}
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn--outline"
              >
                <span className="btn__fill" />
                {t('projects.github')}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

const TAB_HASHES = { '#projects-dev': 'dev', '#projects-marketing': 'marketing' };
const TABS = [
  { id: 'dev', jp: '開発' },
  { id: 'marketing', jp: 'マーケティング' },
];

// Os links do índice (#projects-dev, #projects-marketing) escolhem a aba e
// rolam até a seção.
function useTabFromHash(sectionRef) {
  const [tab, setTab] = useState(() => TAB_HASHES[window.location.hash] ?? 'dev');

  useEffect(() => {
    const sync = () => {
      const next = TAB_HASHES[window.location.hash];
      if (!next) return;
      setTab(next);
      // Rola depois do refresh do ScrollTrigger que a troca de aba dispara:
      // o refresh restaura a posição e cortaria uma rolagem já em andamento.
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        ),
      );
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [sectionRef]);

  return [tab, setTab];
}

// Fita vermelha no topo da aba ativa. Ao trocar de aba ela estica: a borda
// que vai na frente corre rápido e a de trás vem devagar, e então assenta.
function TabRibbon({ tab }) {
  const ref = useRef(null);
  const [box, setBox] = useState(null);

  useLayoutEffect(() => {
    // a lista de abas é o pai da fita (o ref do pai ainda não existe aqui)
    const list = ref.current?.parentElement;
    if (!list) return undefined;
    const place = () => {
      const active = list.querySelector('[role="tab"][data-state="active"]');
      if (!active) return;
      const left = active.offsetLeft;
      const right = list.clientWidth - left - active.offsetWidth;
      setBox((prev) => ({
        left,
        right,
        dir: prev && left !== prev.left ? (left > prev.left ? 'right' : 'left') : prev?.dir,
      }));
    };
    place();
    // remede quando a lista ou qualquer aba muda de tamanho (fonte carregando, idioma)
    const ro = new ResizeObserver(place);
    ro.observe(list);
    list.querySelectorAll('[role="tab"]').forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [tab]);

  return (
    <span
      ref={ref}
      className={styles.ribbon}
      data-dir={box?.dir}
      style={box ? { left: box.left, right: box.right } : { opacity: 0 }}
      aria-hidden="true"
    />
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initProjectAnimations);
  const [tab, setTab] = useTabFromHash(ref);

  // A aba escondida muda a altura da página: os gatilhos de scroll precisam
  // recalcular as posições.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [tab]);

  return (
    <section ref={ref} id="projects" className={`section ${styles.projects}`}>
      <SakuraBlossom size={120} className={styles.sakura} />

      <div className="section__inner">
        <SectionHead id="projects" />

        <h2 className={`section-heading ${styles.heading}`}>
          <span data-anim="heading">
            <Trans i18nKey="projects.h1a" />
          </span>
          <span data-anim="heading">
            <Trans i18nKey="projects.h1b" components={{ em: <em /> }} />
          </span>
        </h2>

        <div className={styles.intro} data-anim="heading">
          <p>{t('projects.intro')}</p>
        </div>

        <Tabs.Root value={tab} onValueChange={setTab}>
          <Tabs.List className={styles.tabs} aria-label={t('projects.tabsAria')}>
            <TabRibbon tab={tab} />
            {TABS.map(({ id, jp }) => (
              <Tabs.Trigger key={id} value={id} className={styles.tab} data-tab={id}>
                <span className="jp" lang="ja" aria-hidden="true">
                  {jp}
                </span>
                {t(`projects.tabs.${id}`)}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* forceMount: a aba de dev guarda o estado das animações de scroll. */}
          <Tabs.Content value="dev" forceMount className={styles.panel} data-panel="dev">
            <div className={styles.list}>
              {projects.map((project, i) => (
                <ProjectItem key={project.id} project={project} index={i} />
              ))}
            </div>
          </Tabs.Content>

          <Tabs.Content value="marketing" className={styles.panel} data-panel="marketing">
            <MarketingDrawer />
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  );
}
