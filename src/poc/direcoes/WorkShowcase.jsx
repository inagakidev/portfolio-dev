import { useLayoutEffect, useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { TbArrowUpRight, TbPlus } from 'react-icons/tb';
import { gsap } from '../../lib/gsap';
import { projects } from '../../data/projects';
import { marketingBrands } from '../../data/marketing';
import ResponsiveImage from '../../components/ui/ResponsiveImage';
import SectionHead from '../../components/ui/SectionHead';
import pj from '../../components/Projects/Projects.module.css';
import WorkDialog from '../motion/WorkDialog';
import { isReducedMotion } from '../motion/env';
import { DUR, EASE } from '../motion/tokens';
import s from './WorkShowcase.module.css';

const pick = (field, lang) => field?.[lang] ?? field?.pt;

// Direção C: os projetos vêm logo depois do capítulo "Projetos selecionados"
// e sobem por cima dele como uma folha. As duas frentes ficam visíveis de
// uma vez: Desenvolvimento em blocos largos, com descrição e tecnologias à
// vista, e Marketing com as três marcas lado a lado. Todo card abre o modal
// do site, que nasce dele. Só `transform` e `opacity` no scroll.
// `sheet={false}` (direção A): seção comum, sem subir por cima do capítulo.
export default function WorkShowcase({ sheet = true }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? 'pt';
  const ref = useRef(null);
  const reduced = isReducedMotion();
  const [openItem, setOpenItem] = useState(null);
  const [piece, setPiece] = useState({ piece: 0, slide: 0 });
  const [origin, setOrigin] = useState({ x: 0, y: 0 });

  const triggerRef = useRef(null);

  const open = (item, el, trigger = el) => {
    triggerRef.current = trigger;
    const r = el.getBoundingClientRect();
    setOrigin({
      x: Math.round(r.left + r.width / 2 - window.innerWidth / 2),
      y: Math.round(r.top + r.height / 2 - window.innerHeight / 2),
    });
    const shown =
      item.kind === 'marketing' ? item.brand.pieces.findIndex((p) => p.slides?.length) : 0;
    setPiece({ piece: Math.max(0, shown), slide: 0 });
    setOpenItem(item);
  };

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const root = ref.current;
    const q = gsap.utils.selector(root);
    const ctx = gsap.context(() => {
      // A curva do topo: uma elipse acima da folha que achata (scaleY) até
      // sumir quando a folha encosta no topo.
      if (sheet)
        gsap.fromTo(
          q('[data-cap]'),
          { scaleY: 1 },
          {
            scaleY: 0,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top bottom', end: 'top top', scrub: true },
          },
        );
      gsap.fromTo(
        q('[data-line]'),
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: DUR.reveal,
          stagger: 0.1,
          ease: EASE.settle,
          scrollTrigger: { trigger: q('[data-line]')[0], start: 'top 88%' },
        },
      );
      q('[data-group]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: DUR.ui,
            ease: EASE.settle,
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        );
      });
      q('[data-dev]').forEach((card) => {
        const media = card.querySelector('[data-media]');
        const img = card.querySelector('[data-img]');
        const info = card.querySelectorAll('[data-info] > *');
        // A imagem abre por uma cortina (scaleY na capa) e desliza devagar
        // dentro da moldura enquanto o card cruza a tela.
        gsap.fromTo(
          card.querySelector('[data-veil]'),
          { scaleY: 1 },
          {
            scaleY: 0,
            duration: DUR.reveal,
            ease: EASE.brush,
            scrollTrigger: { trigger: media, start: 'top 82%' },
          },
        );
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
          },
        );
        gsap.fromTo(
          info,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: DUR.ui,
            stagger: 0.07,
            ease: EASE.settle,
            scrollTrigger: { trigger: card, start: 'top 72%' },
          },
        );
      });
      // As três marcas chegam em leque e assentam alinhadas.
      const brands = q('[data-brand]');
      if (brands.length) {
        gsap.fromTo(
          brands,
          { opacity: 0, y: 60, rotate: (i) => (i - 1) * 5 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: DUR.reveal,
            stagger: 0.1,
            ease: EASE.settle,
            scrollTrigger: { trigger: brands[0], start: 'top 86%' },
          },
        );
      }
    }, root);
    return () => ctx.revert();
  }, [reduced, sheet]);

  const dev = projects.map((p) => ({
    id: p.id,
    kind: 'dev',
    title: p.title,
    jp: p.jp,
    year: p.year,
    number: p.number,
    meta: t(`projects.list.${p.id}.category`),
    project: p,
  }));
  const brands = marketingBrands.map((b) => {
    const shown = b.pieces.find((p) => p.slides?.length) ?? b.pieces[0];
    return {
      id: b.id,
      kind: 'marketing',
      title: b.title,
      jp: b.jp,
      year: b.year,
      meta: pick(b.role, lang),
      brand: b,
      count: b.pieces.length,
      image: { src: shown.slides?.[0]?.image ?? shown.cover, width: 1080, height: 1350 },
      alt: shown.slides?.[0]?.alt ? pick(shown.slides[0].alt, lang) : b.title,
    };
  });

  return (
    <div ref={ref} className={sheet ? s.sheet : s.flat} data-reduced={reduced ? '' : undefined}>
      {sheet ? <span className={s.cap} data-cap aria-hidden="true" /> : null}
      <section id="projects" className={`section ${s.work}`} aria-labelledby="showcase-title">
        <div className="section__inner">
          <SectionHead id="projects" />
          <h2 id="showcase-title" className={`section-heading ${s.title}`}>
            <span className={s.line}>
              <span data-line>{t('projects.h1a')} </span>
            </span>
            <span className={s.line}>
              <span data-line>
                <Trans i18nKey="projects.h1b" components={{ em: <em /> }} />
              </span>
            </span>
          </h2>

          <div id="projects-dev" className={s.group} data-group>
            <span className="jp" lang="ja" aria-hidden="true">
              開発
            </span>
            <h3 className="eyebrow">{t('projects.tabs.dev')}</h3>
            <span className={s.group__count}>{String(dev.length).padStart(2, '0')}</span>
          </div>

          <ol className={s.devList}>
            {dev.map((item, i) => (
              <li key={item.id} className={s.dev} data-dev data-flip={i % 2 ? '' : undefined}>
                <button
                  type="button"
                  className={s.media}
                  data-media
                  data-cursor
                  aria-haspopup="dialog"
                  aria-label={`${item.title} · ${t('projects.marketing.openProject')}`}
                  onClick={(e) => open(item, e.currentTarget)}
                >
                  <span className={s.img} data-img>
                    <ResponsiveImage
                      image={item.project.image}
                      alt=""
                      sizes="(max-width: 860px) 92vw, 58vw"
                      loading="lazy"
                    />
                  </span>
                  <span className={s.veil} data-veil />
                  <span className={s.view} aria-hidden="true">
                    <TbPlus />
                  </span>
                </button>
                <div className={s.info} data-info>
                  <p className={s.num}>
                    {String(i + 1).padStart(2, '0')}
                    <span>{item.year}</span>
                  </p>
                  <h4 className={s.name}>
                    {item.title}
                    <span className="jp" lang="ja">
                      {item.jp}
                    </span>
                  </h4>
                  <p className={`eyebrow ${s.cat}`}>{item.meta}</p>
                  <p className={s.desc}>{t(`projects.list.${item.id}.description`)}</p>
                  <ul className={pj.project__techs} aria-label={t('projects.techsAria')}>
                    {item.project.techs.map((tech) => (
                      <li key={tech} className={pj.project__tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="btn btn--solid"
                    href={item.project.links.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="btn__fill" />
                    {t('projects.visit')}
                    <TbArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ol>

          <div id="projects-marketing" className={s.group} data-group>
            <span className="jp" lang="ja" aria-hidden="true">
              マーケティング
            </span>
            <h3 className="eyebrow">{t('projects.tabs.marketing')}</h3>
            <span className={s.group__count}>{String(brands.length).padStart(2, '0')}</span>
          </div>

          <ol className={s.brands}>
            {brands.map((item) => (
              <li
                key={item.id}
                className={s.brand}
                data-brand
                style={{ '--tone-bg': item.brand.tone.bg, '--tone-fg': item.brand.tone.fg }}
              >
                <button
                  type="button"
                  className={s.brand__btn}
                  data-cursor
                  aria-haspopup="dialog"
                  aria-label={`${item.title} · ${t('projects.marketing.openProject')}`}
                  onClick={(e) =>
                    open(item, e.currentTarget.querySelector('[data-poster]'), e.currentTarget)
                  }
                >
                  <span className={s.poster} data-poster>
                    <ResponsiveImage
                      image={item.image}
                      alt={item.alt}
                      sizes="(max-width: 860px) 70vw, 28vw"
                      loading="lazy"
                    />
                  </span>
                  <span className={s.brand__name}>
                    {item.title}
                    <span className="jp" lang="ja">
                      {item.jp}
                    </span>
                  </span>
                  <span className={`eyebrow ${s.brand__meta}`}>
                    {item.meta} · {item.year}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WorkDialog
        item={openItem}
        piece={piece}
        origin={origin}
        onPiece={setPiece}
        onClose={() => setOpenItem(null)}
        returnFocus={triggerRef}
      />
    </div>
  );
}
