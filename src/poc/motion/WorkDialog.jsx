import * as Dialog from '@radix-ui/react-dialog';
import { useTranslation } from 'react-i18next';
import { TbArrowUpRight } from 'react-icons/tb';
import { pieceCover } from '../../data/marketing';
import CarouselViewer from '../../components/Marketing/CarouselViewer';
import IdentityBoard from '../../components/Marketing/IdentityBoard';
import { useLocalize } from '../../components/Marketing/localize';
import ResponsiveImage from '../../components/ui/ResponsiveImage';
// Mesmo visual dos modais do site: os estilos vêm do módulo do Marketing e
// das tags de Projetos, só lidos. O módulo da POC acrescenta a abertura a
// partir do card clicado.
import mk from '../../components/Marketing/Marketing.module.css';
import pj from '../../components/Projects/Projects.module.css';
import s from './WorkDialog.module.css';

function BrandInfo({ brand, piece }) {
  const { t } = useTranslation();
  const l = useLocalize();
  return (
    <div className={mk.info}>
      <p className={mk.info__summary}>{l(brand.summary)}</p>
      <dl className={mk.info__list}>
        <dt>{t('projects.marketing.client')}</dt>
        <dd>{l(brand.client)}</dd>
        <dt>{t('projects.marketing.year')}</dt>
        <dd>{brand.year}</dd>
        <dt>{t('projects.marketing.role')}</dt>
        <dd>{l(brand.role)}</dd>
        <dt>{t('projects.marketing.tools')}</dt>
        <dd>{l(brand.tools)}</dd>
        <dt>{t('projects.marketing.format')}</dt>
        <dd>{l(piece.format)}</dd>
      </dl>
      {brand.note && <p className={mk.info__note}>{l(brand.note)}</p>}
    </div>
  );
}

function BrandBody({ brand, piece, onPiece }) {
  const { t } = useTranslation();
  const l = useLocalize();
  const current = brand.pieces[piece.piece];
  return (
    <>
      <Dialog.Description className="visually-hidden">{l(brand.summary)}</Dialog.Description>
      {brand.pieces.length > 1 && (
        <div className={mk.pieces} role="group" aria-label={t('projects.marketing.piecesAria')}>
          {brand.pieces.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={mk.piece}
              aria-pressed={piece.piece === i}
              onClick={() => onPiece({ piece: i, slide: 0 })}
            >
              <img src={pieceCover(p)} alt="" className={mk.piece__cover} />
              {l(p.title)}
            </button>
          ))}
        </div>
      )}
      <div className={mk.body}>
        <BrandInfo brand={brand} piece={current} />
        {current.type === 'identity' ? (
          <IdentityBoard piece={current} brand={brand} />
        ) : (
          <CarouselViewer key={current.id} piece={current} startAt={piece.slide} />
        )}
      </div>
    </>
  );
}

function ProjectBody({ project }) {
  const { t } = useTranslation();
  return (
    <>
      <div className={s.shot}>
        <ResponsiveImage
          image={project.image}
          alt={t('projects.imageAlt', { title: project.title })}
          sizes="(max-width: 960px) 100vw, 1000px"
        />
      </div>
      <div className={s.meta}>
        <p className={pj.project__category}>{t(`projects.list.${project.id}.category`)}</p>
        <Dialog.Description className={pj.project__desc}>
          {t(`projects.list.${project.id}.description`)}
        </Dialog.Description>
        <ul className={pj.project__techs} aria-label={t('projects.techsAria')}>
          {project.techs.map((tech) => (
            <li key={tech} className={pj.project__tech}>
              {tech}
            </li>
          ))}
        </ul>
        <div className={pj.project__links}>
          {project.links.url ? (
            <a href={project.links.url} target="_blank" rel="noreferrer" className="btn btn--solid">
              <span className="btn__fill" />
              {t('projects.visit')}
              <TbArrowUpRight aria-hidden="true" />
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
    </>
  );
}

// Um modal para os dois tipos de trabalho. `item` é o card aberto (ou null);
// `origin` é o deslocamento do centro do card até o centro da tela, para o
// modal nascer de onde foi clicado.
// `returnFocus` é quem abriu o modal: o foco volta para ele ao fechar.
export default function WorkDialog({ item, piece, origin, onPiece, onClose, returnFocus }) {
  const { t } = useTranslation();
  const open = item !== null;

  return (
    <Dialog.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={mk.overlay} />
        <Dialog.Content
          className={`${mk.dialog} ${s.dialog}`}
          style={{ '--ox': `${origin.x}px`, '--oy': `${origin.y}px` }}
          onCloseAutoFocus={(event) => {
            if (!returnFocus?.current) return;
            event.preventDefault();
            returnFocus.current.focus({ preventScroll: true });
          }}
        >
          {item ? (
            <>
              <header className={mk.dialog__head}>
                <div>
                  <p className={`eyebrow ${mk.dialog__eyebrow}`}>
                    <span className="jp" lang="ja">
                      {item.jp}
                    </span>
                    {item.kind === 'marketing' ? item.brand.file : `${item.number} · ${item.year}`}
                  </p>
                  <Dialog.Title className={mk.dialog__title}>{item.title}</Dialog.Title>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className={mk.dialog__close}
                    aria-label={t('projects.marketing.close')}
                  >
                    ✕
                  </button>
                </Dialog.Close>
              </header>
              {item.kind === 'marketing' ? (
                <BrandBody brand={item.brand} piece={piece} onPiece={onPiece} />
              ) : (
                <ProjectBody project={item.project} />
              )}
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
