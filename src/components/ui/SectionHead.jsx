import { useTranslation } from 'react-i18next';
import { sectionsById } from '../../data/sections';

// Fio de tinta com "02 — Sobre" à esquerda e o kanji da seção à direita.
export default function SectionHead({ id }) {
  const { t } = useTranslation();
  const { number, jp } = sectionsById[id];

  return (
    <div className="section-head" data-reveal="rule">
      <p className="label label--ink">
        <span className="section-head__num">{number}</span> — {t(`${id}.eyebrow`)}
      </p>
      <span className="label jp" lang="ja" aria-hidden="true">
        {jp}
      </span>
    </div>
  );
}
