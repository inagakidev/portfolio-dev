import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';
import { useGithubContributions } from '../../hooks/useGithubContributions';
import { monthLabels, parseDay, toWeeks, weekdayLabels } from '../../utils/contributions';
import styles from './GithubContributions.module.css';

const user = profile.socials.github.split('/').filter(Boolean).pop();

// Enquanto carrega: um ano de quadradinhos vazios, para o bloco não pular.
const PLACEHOLDER = Array.from({ length: 53 }, () => Array(7).fill({ level: 0 }));

export default function GithubContributions() {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const scrollRef = useRef(null);
  const [tip, setTip] = useState(null);
  const { status, days, total } = useGithubContributions(user, ref);
  const ready = status === 'ready';
  const lang = i18n.resolvedLanguage || i18n.language;

  const weeks = useMemo(() => (ready ? toWeeks(days) : PLACEHOLDER), [ready, days]);
  const months = useMemo(() => (ready ? monthLabels(weeks, lang) : []), [ready, weeks, lang]);
  const weekdays = useMemo(() => weekdayLabels(lang), [lang]);
  const dateFormat = useMemo(
    () => new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', timeZone: 'UTC' }),
    [lang],
  );

  // No celular o calendário rola na horizontal: começa mostrando o mais recente.
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (ready && el) el.scrollLeft = el.scrollWidth;
  }, [ready]);

  function showTip(event) {
    const cell = event.target.closest('[data-date]');
    if (!cell) return setTip(null);
    const box = ref.current.getBoundingClientRect();
    const rect = cell.getBoundingClientRect();
    setTip({
      x: rect.left + rect.width / 2 - box.left,
      y: rect.top - box.top,
      text: t('about.github.cell', {
        count: Number(cell.dataset.count),
        date: dateFormat.format(parseDay(cell.dataset.date)),
      }),
    });
  }

  return (
    <section ref={ref} className={styles.github} aria-labelledby="github-title">
      <header className={styles.head}>
        <span className={styles.kanji} aria-hidden="true">
          草
        </span>
        <div>
          <p className={styles.eyebrow}>{t('about.github.eyebrow')}</p>
          <h3 id="github-title" className={styles.title}>
            {ready && t('about.github.title', { count: total })}
            {status === 'error' && t('about.github.fallbackTitle')}
            {!ready && status !== 'error' && (
              <span className={styles.titleLoading}>{t('about.github.loading')}</span>
            )}
          </h3>
        </div>
        <a className={styles.link} href={profile.socials.github} target="_blank" rel="noreferrer">
          @{user}
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 11 L11 5 M6 5 H11 V10" />
          </svg>
        </a>
      </header>

      {status === 'error' ? (
        <p className={styles.error}>{t('about.github.error')}</p>
      ) : (
        <div className={styles.card}>
          <div
            ref={scrollRef}
            className={styles.scroll}
            // Rolável no celular: precisa de foco para quem usa teclado.
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            role="img"
            aria-label={
              ready ? t('about.github.title', { count: total }) : t('about.github.loading')
            }
          >
            <div
              className={styles.calendar}
              style={{ '--weeks': weeks.length }}
              data-ready={ready || undefined}
              aria-hidden="true"
              onPointerOver={ready ? showTip : undefined}
              onPointerLeave={() => setTip(null)}
            >
              {months.map(({ index, label }) => (
                <span
                  key={`m${index}`}
                  className={styles.month}
                  style={{ gridColumn: `${index + 2} / span 3` }}
                >
                  {label}
                </span>
              ))}
              {weekdays.map(({ weekday, label }) => (
                <span
                  key={`d${weekday}`}
                  className={styles.weekday}
                  style={{ gridRow: weekday + 2 }}
                >
                  {label}
                </span>
              ))}
              {weeks.map((week, w) =>
                week.map((day, d) =>
                  day ? (
                    <span
                      key={`${w}-${d}`}
                      className={styles.cell}
                      data-level={day.level}
                      data-date={ready ? day.date : undefined}
                      data-count={ready ? day.count : undefined}
                      style={{ '--w': w, gridColumn: w + 2, gridRow: d + 2 }}
                    />
                  ) : null,
                ),
              )}
            </div>
          </div>

          <div className={styles.legend} aria-hidden="true">
            <span>{t('about.github.less')}</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <span key={level} className={styles.cell} data-level={level} />
            ))}
            <span>{t('about.github.more')}</span>
          </div>
        </div>
      )}

      {tip && (
        <span className={styles.tip} style={{ left: tip.x, top: tip.y }} role="presentation">
          {tip.text}
        </span>
      )}
    </section>
  );
}
