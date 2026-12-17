import { useLayoutEffect, useRef, useState } from 'react';
import { TbArrowRight } from 'react-icons/tb';
import { useTranslation } from 'react-i18next';
import { gsap } from '../../lib/gsap';
import { ensoImage } from '../../data/images';
import { profile } from '../../data/profile';
import ResponsiveImage from '../../components/ui/ResponsiveImage';
import FallingPetals from '../../components/Decorative/FallingPetals';
import RevealFolder from '../../components/RevealFolder/RevealFolder';
// Os estilos do hero e da cena vêm dos módulos do site, só lidos: a
// composição, a tipografia e as medidas do anel ficam idênticas. O módulo da
// POC só acrescenta o que o motion precisa.
import hero from '../../components/Hero/Hero.module.css';
import ct from '../../components/CircleTransition/CircleTransition.module.css';
import s from './HeroCine.module.css';
import { Chars } from './split';
import { BIRDS, PETALS, holeMask, pieceStyle } from './enso';
import { DEPTH, DUR, EASE, STAGGER } from './tokens';
import { hasFinePointer, isReducedMotion } from './env';
import { INTRO_REVEAL_EVENT, isIntroPlaying } from '../../utils/intro';

const REVEAL_OPEN_AT = 0.7;
const SCENE_SIZES = '(max-width: 860px) 90vw, 56vw';
const BASE_MASK = holeMask([...BIRDS, ...PETALS]);

function Piece({ b, kind, i }) {
  const st = pieceStyle(b);
  return (
    <span className={s.piece} style={st.window} data-piece={kind} data-i={i}>
      <span className={s.piece__img} style={st.image}>
        <ResponsiveImage image={ensoImage} alt="" sizes={SCENE_SIZES} loading="eager" />
      </span>
    </span>
  );
}

export default function HeroCine({ onNavUpdate, onNavLeave }) {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [folderOpen, setFolderOpen] = useState(false);
  const reduced = isReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const section = sectionRef.current;
    const q = gsap.utils.selector(section);
    const [scene] = q(`.${ct.scene}`);
    const [circle] = q(`.${ct.circle}`);
    const [circleWrap] = q(`.${ct.circleWrap}`);
    const [reveal] = q(`.${ct.reveal}`);
    const [brush] = q('[data-brush]');
    const [portrait] = q('[data-portrait]');
    const portraitImgs = q(`.${ct.portrait__img}`);
    const [cover] = q(`.${ct.cover}`);

    let waitIntro = null;
    const ctx = gsap.context(() => {
      // ---------- 1. Entrada: o ensō é pintado, a foto abre, o nome sobe ----------
      const intro = gsap.timeline({ defaults: { ease: EASE.settle }, delay: 0.2 });
      // Na primeira visita a tela de abertura cobre a página: a entrada
      // espera a cortina abrir, como no site.
      if (isIntroPlaying()) {
        intro.pause(0);
        waitIntro = () => intro.play();
        window.addEventListener(INTRO_REVEAL_EVENT, waitIntro, { once: true });
      }

      intro
        // O pincel gira a partir do topo do anel, no sentido do traço: a árvore
        // e o anel aparecem como tinta espalhando, e os galhos da esquerda,
        // que o pincel alcança por último, florescem no fim.
        .fromTo(
          brush,
          { '--sweep': '-40deg' },
          {
            '--sweep': '400deg',
            duration: DUR.cine + 0.2,
            ease: EASE.brush,
            onComplete: () => brush.setAttribute('data-painted', ''),
          },
          0,
        )
        // A foto se abre num círculo de dentro do anel; a cabeça é a última
        // parte a aparecer, quando passa da borda por entre as flores.
        .fromTo(
          portrait,
          { clipPath: 'circle(0% at 50% 56%)' },
          { clipPath: 'circle(78% at 50% 50%)', duration: DUR.cine, ease: 'expo.inOut' },
          0.55,
        )
        .fromTo(portraitImgs, { scale: 1.14 }, { scale: 1, duration: 2.4 }, 0.55)
        // Nome: letra a letra, por trás da máscara da linha. "Inagaki" entra
        // depois, com o itálico vermelho assentando como assinatura.
        .fromTo(
          q('[data-name="first"] [data-char]'),
          { yPercent: 118, rotate: 5 },
          { yPercent: 0, rotate: 0, duration: DUR.reveal + 0.2, stagger: STAGGER.char },
          0.45,
        )
        .fromTo(
          q('[data-name="last"] [data-char]'),
          { yPercent: 118, rotate: 7, skewX: -6 },
          { yPercent: 0, rotate: 0, skewX: 0, duration: DUR.reveal + 0.3, stagger: STAGGER.char },
          0.72,
        )
        .fromTo(
          q('[data-kicker]'),
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: DUR.reveal },
          0.35,
        )
        // Kana: um a um, como quem escreve devagar.
        .fromTo(
          q('[data-kana] [data-char]'),
          { autoAlpha: 0, y: 6 },
          { autoAlpha: 1, y: 0, duration: DUR.ui, stagger: 0.05, ease: 'power2.out' },
          1.25,
        )
        // Texto de apoio e botões: blocos curtos, de cima para baixo.
        .fromTo(
          q('[data-lead] > *'),
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: DUR.reveal, stagger: STAGGER.block },
          1.35,
        )
        .fromTo(
          q('[data-cta] > *'),
          { autoAlpha: 0, y: 16, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: DUR.ui + 0.1, stagger: 0.1, ease: EASE.hanko },
          1.6,
        )
        .fromTo(
          q('[data-meta]'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: DUR.ui, ease: 'power1.out' },
          1.85,
        )
        // O texto vertical cai caractere por caractere, no sentido da leitura.
        .fromTo(
          q('[data-vertical] [data-char]'),
          { autoAlpha: 0, yPercent: -60 },
          { autoAlpha: 1, yPercent: 0, duration: DUR.ui, stagger: 0.06, ease: 'power3.out' },
          1.5,
        )
        .fromTo(
          q('[data-hint]'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: DUR.ui, ease: 'power1.out' },
          2.1,
        );

      // ---------- 2. Vento: pássaros e pétalas soltas, depois que o pincel passa ----------
      q('[data-piece="bird"]').forEach((bird, i) => {
        gsap.from(bird, {
          x: -14,
          y: 10,
          duration: 2.2,
          ease: 'power3.out',
          delay: 1.3 + i * 0.12,
        });
        gsap.to(bird, {
          y: i % 2 ? 5 : -6,
          rotate: i % 2 ? -3 : 3,
          duration: 3.2 + i * 0.7,
          ease: EASE.wind,
          repeat: -1,
          yoyo: true,
          delay: 2 + i * 0.4,
        });
        gsap.to(bird, {
          x: i === 1 ? 6 : -5,
          duration: 4.6 + i * 0.9,
          ease: EASE.wind,
          repeat: -1,
          yoyo: true,
          delay: 2.2,
        });
        // Bater de asas: três batidas rápidas e uma pausa longa, diferente
        // para cada pássaro, para o bando não bater em uníssono.
        gsap
          .timeline({ repeat: -1, repeatDelay: 2.8 + i * 1.3, delay: 2.6 + i * 0.9 })
          .to(bird, { scaleY: 0.72, duration: 0.14, ease: 'sine.inOut', yoyo: true, repeat: 5 });
      });

      q('[data-piece="petal"]').forEach((petal, i) => {
        gsap.to(petal, {
          rotate: i % 2 ? -14 : 12,
          x: i % 2 ? -3 : 3,
          y: 2,
          duration: 2.6 + i * 0.55,
          ease: EASE.wind,
          repeat: -1,
          yoyo: true,
          delay: 1.4 + i * 0.3,
        });
      });

      // ---------- 3. Profundidade do cursor (só mouse; texto fica parado) ----------
      if (hasFinePointer()) {
        const layers = [
          { el: scene, depth: -DEPTH.scene, ratioY: 0.7 },
          { el: portraitImgs, depth: DEPTH.portrait, ratioY: 0.6 },
          { el: q('[data-birds]'), depth: -DEPTH.birds, ratioY: 0.6 },
        ].map((l) => ({
          ...l,
          x: gsap.quickTo(l.el, 'x', { duration: 1.2, ease: 'power3.out' }),
          y: gsap.quickTo(l.el, 'y', { duration: 1.2, ease: 'power3.out' }),
        }));
        const move = (e) => {
          const mx = (e.clientX / window.innerWidth) * 2 - 1;
          const my = (e.clientY / window.innerHeight) * 2 - 1;
          for (const l of layers) {
            l.x(mx * l.depth);
            l.y(my * l.depth * l.ratioY);
          }
        };
        window.addEventListener('pointermove', move, { passive: true });
        return () => window.removeEventListener('pointermove', move);
      }
      return undefined;
    }, section);

    // ---------- 4. Saída no scroll: o texto volta pelas máscaras, o disco cresce ----------
    const mm = gsap.matchMedia(section);
    mm.add('all', () => {
      const coverScale = () => {
        const r = circleWrap.getBoundingClientRect();
        const size = Math.min(circle.offsetWidth, circle.offsetHeight);
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const d = Math.max(
          Math.hypot(cx, cy),
          Math.hypot(w - cx, cy),
          Math.hypot(cx, h - cy),
          Math.hypot(w - cx, h - cy),
        );
        return Math.max((d * 1.06) / (size / 2), 2.4);
      };

      let open = false;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Mesma regra do site: a navbar some enquanto o disco cresce e
            // volta ao normal fora do hero (um refresh também chama onUpdate).
            if (self.isActive) onNavUpdate?.(self.progress);
            else onNavLeave?.();
            const next = self.progress >= REVEAL_OPEN_AT;
            if (next !== open) {
              open = next;
              setFolderOpen(next);
            }
          },
          onLeave: () => onNavLeave?.(),
          onLeaveBack: () => onNavLeave?.(),
        },
      });

      tl.set(cover, { pointerEvents: 'none' }, 0.3)
        // O nome sai pelo mesmo caminho por onde entrou: para cima, pela máscara.
        .to(
          q('[data-exit-line]'),
          { yPercent: -125, duration: 0.24, stagger: 0.04, ease: EASE.exit },
          0.04,
        )
        .to(
          q('[data-exit-fade]'),
          { y: -28, autoAlpha: 0, duration: 0.2, stagger: 0.02, ease: EASE.exit },
          0.06,
        )
        .to(circle, { opacity: 1, duration: 0.08 }, 0.03)
        .to(
          q('[data-circle-fade]'),
          {
            opacity: 0,
            scale: 1.06,
            duration: 0.22,
            stagger: { each: 0.05, from: 'end' },
            ease: 'power1.in',
          },
          0.14,
        )
        .to(circle, { scale: coverScale, duration: 0.5, ease: 'power2.inOut' }, 0.1)
        .set(reveal, { autoAlpha: 1, pointerEvents: 'auto' }, 0.6)
        // O título do capítulo sobe letra a letra, como o nome subiu.
        .fromTo(
          q('[data-chapter] [data-char]'),
          { yPercent: 118 },
          { yPercent: 0, duration: 0.14, stagger: 0.008, ease: 'power3.out' },
          0.61,
        )
        .fromTo(
          [...q('[data-chapter-fade]'), ...q('[data-folder] > * > *')],
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.03, ease: 'power3.out' },
          0.66,
        );
    });

    return () => {
      if (waitIntro) window.removeEventListener(INTRO_REVEAL_EVENT, waitIntro);
      ctx.revert();
      mm.revert();
    };
  }, [reduced, onNavUpdate, onNavLeave]);

  return (
    <section
      ref={sectionRef}
      className={`${hero.hero} ${s.hero}`}
      aria-label={t('hero.coverAria')}
      data-reduced={reduced ? '' : undefined}
    >
      <div className={`${ct.stage} ${s.stage}`}>
        <div className={`${ct.cover} ${reduced ? s.static : ''}`}>
          {reduced ? null : <FallingPetals />}

          <p className={`eyebrow ${hero.kicker}`} data-kicker data-exit-fade>
            <span className="jp" lang="ja">
              {profile.roleJp}
            </span>
            {t('hero.kicker', { year: profile.year })}
          </p>

          <h1 className={hero.name}>
            <span className={hero.line}>
              <span className={`${hero.first} ${s.word}`} data-name="first" data-exit-line>
                <Chars text={profile.name.first} charClass={s.char} />
              </span>
            </span>
            <span className={hero.line}>
              <span className={`${hero.last} ${s.word}`} data-name="last" data-exit-line>
                <Chars text={profile.name.last} charClass={s.char} />
              </span>
            </span>
          </h1>
          <p className={`jp ${hero.kana}`} lang="ja" aria-hidden="true" data-kana data-exit-fade>
            {Array.from(`${profile.kana.first}・${profile.kana.last}`).map((c, i) => (
              <span key={i} className={s.kanaChar} data-char>
                {c}
              </span>
            ))}
          </p>

          <div className={hero.lead} data-lead data-exit-fade>
            <p className={hero.role}>{t('hero.role')}</p>
            <p className={hero.intro}>{t('hero.intro')}</p>
          </div>

          <div className={hero.action} data-exit-fade>
            <div className={hero.cta} data-cta>
              <a href="#projects" className="btn btn--solid">
                <span className="btn__fill" />
                {t('hero.viewWork')}
                <TbArrowRight aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn--outline">
                <span className="btn__fill" />
                {t('hero.contact')}
              </a>
            </div>
            <p className={hero.meta} data-meta>
              <span className={hero.dot} aria-hidden="true" />
              {t('hero.available')}
              <span aria-hidden="true">·</span>
              {t('hero.location')}
            </p>
          </div>

          <p
            className={`jp ${hero.vertical}`}
            lang="ja"
            aria-hidden="true"
            data-vertical
            data-exit-fade
          >
            {Array.from('私はアマンダです').map((c, i) => (
              <span key={i} className={s.vChar} data-char>
                {c}
              </span>
            ))}
          </p>

          <div className={hero.scrollHint} data-hint data-exit-fade>
            <span className="eyebrow">{t('hero.scroll')}</span>
            <span className={hero.scrollHint__line} aria-hidden="true" />
          </div>
        </div>

        <div className={ct.scene} aria-hidden="true">
          <span className={ct.scene__tree} data-circle-fade>
            <span className={s.brush} data-brush>
              <span className={s.base} style={BASE_MASK}>
                <ResponsiveImage
                  image={ensoImage}
                  alt=""
                  className={ct.scene__treeImg}
                  sizes={SCENE_SIZES}
                  loading="eager"
                />
              </span>
              {PETALS.map((b, i) => (
                <Piece key={`p${i}`} b={b} kind="petal" i={i} />
              ))}
              <span className={s.birds} data-birds>
                {BIRDS.map((b, i) => (
                  <Piece key={`b${i}`} b={b} kind="bird" i={i} />
                ))}
              </span>
            </span>
          </span>
          <div className={ct.circleWrap}>
            <div className={ct.circle} />
            <div className={ct.portrait} data-circle-fade>
              <div className={s.portraitReveal} data-portrait>
                <div className={ct.portrait__clip}>
                  <ResponsiveImage
                    image={profile.portrait}
                    alt=""
                    className={ct.portrait__img}
                    sizes="(max-width: 860px) 60vw, 420px"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                <div className={ct.portrait__pop}>
                  <ResponsiveImage
                    image={profile.portrait}
                    alt=""
                    className={ct.portrait__img}
                    sizes="(max-width: 860px) 60vw, 420px"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {reduced ? null : (
          <div className={ct.reveal}>
            <div className={ct.reveal__inner}>
              <div className={ct.reveal__head}>
                <p className={`eyebrow ${ct.reveal__label}`} data-chapter-fade>
                  <span className="jp" lang="ja">
                    第二章
                  </span>
                  {t('reveal.label')}
                </p>
                <h2 className={ct.reveal__title} data-chapter>
                  <span className={s.mask}>
                    <Chars text={t('reveal.title')} charClass={s.char} />
                  </span>
                  <em className={s.mask}>
                    <Chars text={`${t('reveal.titleEm')}.`} charClass={s.char} />
                  </em>
                </h2>
              </div>
              <div className={s.contents} data-folder>
                <RevealFolder open={folderOpen} onOpenChange={setFolderOpen} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
