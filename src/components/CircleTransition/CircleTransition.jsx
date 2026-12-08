import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { initHeroAnimation } from '../../animations/heroAnimation';
import { ensoImage } from '../../data/images';
import { profile } from '../../data/profile';
import ResponsiveImage from '../ui/ResponsiveImage';
import RevealFolder from '../RevealFolder/RevealFolder';
import styles from './CircleTransition.module.css';

export default function CircleTransition({ sectionRef, nav, children }) {
  const { t } = useTranslation();
  const coverRef = useRef(null);
  const sceneRef = useRef(null);
  const circleWrapRef = useRef(null);
  const circleRef = useRef(null);
  const revealRef = useRef(null);
  const [folderOpen, setFolderOpen] = useState(false);

  useEffect(() => {
    const ctx = initHeroAnimation({
      section: sectionRef.current,
      cover: coverRef.current,
      scene: sceneRef.current,
      circle: circleRef.current,
      circleWrap: circleWrapRef.current,
      reveal: revealRef.current,
      nav,
      onRevealChange: setFolderOpen,
    });
    return ctx;
  }, [sectionRef, nav]);

  return (
    <div className={styles.stage}>
      <div ref={coverRef} className={styles.cover}>
        {children}
      </div>

      {/* A cena: árvore com o ensō e a foto dentro do anel. No scroll, o anel se enche
          de vermelho e o disco cresce até cobrir a tela, abrindo o capítulo seguinte. */}
      <div ref={sceneRef} className={styles.scene} aria-hidden="true">
        <span className={styles.scene__tree} data-scene-in data-circle-fade>
          <ResponsiveImage
            image={ensoImage}
            alt=""
            className={styles.scene__treeImg}
            sizes="(max-width: 860px) 90vw, 56vw"
            loading="eager"
          />
        </span>
        <div ref={circleWrapRef} className={styles.circleWrap}>
          <div ref={circleRef} className={styles.circle} />
          {profile.portrait ? (
            <div className={styles.portrait} data-scene-in data-circle-fade>
              {/* Duas cópias: uma recortada no círculo e outra só com a metade de
                  cima, para a cabeça sair do anel por entre as flores. */}
              <div className={styles.portrait__clip}>
                <ResponsiveImage
                  image={profile.portrait}
                  alt=""
                  className={styles.portrait__img}
                  sizes="(max-width: 860px) 60vw, 420px"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className={styles.portrait__pop}>
                <ResponsiveImage
                  image={profile.portrait}
                  alt=""
                  className={styles.portrait__img}
                  sizes="(max-width: 860px) 60vw, 420px"
                  loading="eager"
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div ref={revealRef} className={styles.reveal}>
        <span className={styles.reveal__ring} data-reveal-el />
        <div className={styles.reveal__inner}>
          <div className={styles.reveal__head}>
            <p className={`eyebrow ${styles.reveal__label}`} data-reveal-el>
              <span className="jp" lang="ja">
                第二章
              </span>
              {t('reveal.label')}
            </p>
            <h2 className={styles.reveal__title} data-reveal-el>
              {t('reveal.title')}
              <em>{t('reveal.titleEm')}.</em>
            </h2>
          </div>
          <RevealFolder open={folderOpen} onOpenChange={setFolderOpen} />
        </div>
      </div>
    </div>
  );
}
