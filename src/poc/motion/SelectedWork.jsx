import { useLayoutEffect, useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { TbArrowUpRight } from 'react-icons/tb';
import { gsap } from '../../lib/gsap';
import { projects } from '../../data/projects';
import { marketingBrands } from '../../data/marketing';
import ResponsiveImage from '../../components/ui/ResponsiveImage';
import s from './SelectedWork.module.css';
import { DESKTOP_QUERY, MOBILE_QUERY, isReducedMotion } from './env';
import { DUR, EASE } from './tokens';

const pick = (field, lang) => field?.[lang] ?? field?.pt;

function useItems() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? 'pt';
  const dev = projects.map((p) => ({
    id: p.id,
    kind: 'dev',
    title: p.title,
    jp: p.jp,
    year: p.year,
    meta: t(`projects.list.${p.id}.category`),
    href: p.links.url,
    image: p.image,
    alt: t('projects.imageAlt', { title: p.title }),
  }));
  const marketing = marketingBrands.map((b) => {
    const piece = b.pieces.find((p) => p.slides?.length) ?? b.pieces[0];
    return {
      id: b.id,
      kind: 'marketing',
      title: b.title,
      jp: b.jp,
      year: b.year,
      meta: pick(b.role, lang),
      href: '/#projects',
      tone: b.tone,
      image: { src: piece.slides?.[0]?.image ?? piece.cover, width: 1080, height: 1350 },
      alt: piece.slides?.[0]?.alt ? pick(piece.slides[0].alt, lang) : b.title,
    };
  });
  return [...dev, ...marketing];
}

export default function SelectedWork() {
  const { t } = useTranslation();
  const items = useItems();
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const reduced = isReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const section = sectionRef.current;
    const q = gsap.utils.selector(section);
    const [sheet] = q('[data-sheet]');
    const [pin] = q('[data-pin]');
    const [track] = q('[data-track]');
    const cards = q('[data-card]');
    const mm = gsap.matchMedia(section);

    // A folha de papel sobe por cima do capítulo vermelho com a borda de cima
    // curva e se aplaina ao encostar no topo (vale para os dois tamanhos).
    mm.add('all', () => {
      gsap.fromTo(
        sheet,
        { '--curve': '18vh' },
        {
          '--curve': '0vh',
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: true },
        },
      );
    });

    // ---------- Desktop: trilho horizontal preso ----------
    mm.add(DESKTOP_QUERY, () => {
      const first = cards[0];
      const firstMedia = first.querySelector('[data-media]');
      const distance = () => track.scrollWidth - window.innerWidth;
      const zoom = () => window.innerHeight * 0.9;

      // Abertura: o primeiro projeto começa ocupando a tela e recua até o
      // lugar dele na fila, como uma foto que volta para a mesa.
      // Medido por offset (sem transform), para um refresh no meio da cena
      // não ler a imagem já ampliada. O pin ocupa a tela inteira, então o
      // offset dentro dele é a posição na viewport durante a abertura.
      const zoomFrom = () => {
        const w = firstMedia.offsetWidth;
        const h = firstMedia.offsetHeight;
        // o trilho é o offsetParent do card (tem will-change: transform)
        const cx = track.offsetLeft + first.offsetLeft + w / 2;
        const cy = track.offsetTop + first.offsetTop + h / 2;
        return {
          scale: Math.max(window.innerWidth / w, window.innerHeight / h),
          x: window.innerWidth / 2 - cx,
          y: window.innerHeight / 2 - cy,
        };
      };

      gsap.set(first, { zIndex: 2 });
      const opening = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${zoom()}`,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
      opening.fromTo(
        firstMedia,
        { scale: () => zoomFrom().scale, x: () => zoomFrom().x, y: () => zoomFrom().y },
        { scale: 1, x: 0, y: 0, ease: 'power2.inOut', duration: 1 },
        0,
      );

      // Cabeçalho e legenda chegam no fim do recuo. Ficam numa timeline sem
      // invalidateOnRefresh: um refresh não pode apagar os estados iniciais.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: () => `top+=${zoom() * 0.45} top`,
            end: () => `+=${zoom() * 0.55}`,
            scrub: 0.5,
          },
        })
        .fromTo(
          q('[data-head] [data-line]'),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
          0,
        )
        .fromTo(
          [...q('[data-chrome]'), ...first.querySelectorAll('[data-caption] > *')],
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' },
          0.25,
        );

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${zoom() + distance()}`,
          pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: () => `top+=${zoom()} top`,
          end: () => `+=${distance()}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(q('[data-progress]'), { scaleX: self.progress });
            const i = Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)));
            setActive((prev) => (prev === i ? prev : i));
          },
        },
      });

      // Cada projeto seguinte se abre por uma janela que cresce do centro, e a
      // imagem dentro dela anda um pouco mais devagar que o trilho.
      cards.slice(1).forEach((card) => {
        const media = card.querySelector('[data-media]');
        const img = card.querySelector('[data-img]');
        gsap.fromTo(
          media,
          { clipPath: 'inset(14% 18% 14% 18%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: slide,
              start: 'left 98%',
              end: 'left 45%',
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          img,
          { xPercent: -2.5, scale: 1.06 },
          {
            xPercent: 2.5,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: slide,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          card.querySelectorAll('[data-caption] > *'),
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.06,
            duration: DUR.ui,
            ease: EASE.settle,
            scrollTrigger: {
              trigger: card,
              containerAnimation: slide,
              start: 'left 70%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });
    });

    // ---------- Celular: lista vertical, sem scroll lateral ----------
    mm.add(MOBILE_QUERY, () => {
      gsap.fromTo(
        q('[data-head] [data-line]'),
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: DUR.reveal,
          stagger: 0.1,
          ease: EASE.settle,
          scrollTrigger: { trigger: section, start: 'top 60%' },
        },
      );
      cards.forEach((card) => {
        const media = card.querySelector('[data-media]');
        const img = card.querySelector('[data-img]');
        gsap.fromTo(
          media,
          { clipPath: 'inset(10% 10% 10% 10%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 92%', end: 'top 45%', scrub: 0.4 },
          },
        );
        gsap.fromTo(
          img,
          { scale: 1.16 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
          },
        );
      });
    });

    return () => mm.revert();
  }, [reduced]);

  const total = String(items.length).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="work"
      className={s.work}
      aria-labelledby="work-title"
      data-reduced={reduced ? '' : undefined}
    >
      <div className={s.sheet} data-sheet>
        <div className={s.pin} data-pin>
          <header className={s.head} data-head>
            <p className={`eyebrow ${s.eyebrow}`} data-chrome>
              <span className="jp" lang="ja">
                作品
              </span>
              {t('projects.eyebrow')}
            </p>
            <h2 id="work-title" className={s.title}>
              <span className={s.line}>
                <span data-line>{t('projects.h1a')}</span>
              </span>
              <span className={s.line}>
                <span data-line>
                  <Trans i18nKey="projects.h1b" components={{ em: <em /> }} />
                </span>
              </span>
            </h2>
            <div className={s.counter} data-chrome aria-hidden="true">
              <span className={s.counter__now}>
                <span className={s.counter__reel} style={{ '--i': active }}>
                  {items.map((_, i) => (
                    <span key={i}>{String(i + 1).padStart(2, '0')}</span>
                  ))}
                </span>
              </span>
              <span className={s.counter__sep}>/</span>
              <span>{total}</span>
              <span className={s.progress}>
                <span className={s.progress__bar} data-progress />
              </span>
            </div>
          </header>

          <ol className={s.track} data-track>
            {items.map((item, i) => (
              <li
                key={item.id}
                className={`${s.card} ${item.kind === 'marketing' ? s.card_tall : ''}`}
                data-card
                style={
                  item.tone ? { '--tone-bg': item.tone.bg, '--tone-fg': item.tone.fg } : undefined
                }
              >
                <a
                  className={s.link}
                  href={item.href}
                  {...(item.kind === 'dev' ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className={s.media} data-media>
                    <span className={s.img} data-img>
                      <ResponsiveImage
                        image={item.image}
                        alt={item.alt}
                        sizes="(max-width: 860px) 92vw, 60vw"
                        loading={i < 2 ? 'eager' : 'lazy'}
                      />
                    </span>
                    <span className={s.view} aria-hidden="true">
                      <TbArrowUpRight />
                    </span>
                  </span>
                  <span className={s.caption} data-caption>
                    <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={s.name}>
                      {item.title}
                      <span className={`jp ${s.jp}`} lang="ja">
                        {item.jp}
                      </span>
                    </span>
                    <span className={s.meta}>
                      {item.meta} · {item.year}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
