// Transforma a lista de dias da API de contribuições do GitHub
// ({ date: 'AAAA-MM-DD', count, level }) no calendário em semanas,
// como o GitHub desenha: colunas = semanas (domingo a sábado).

export const GITHUB_API = 'https://github-contributions-api.jogruber.de/v4';

// Datas da API não têm fuso: tratamos tudo em UTC para o dia não "pular".
export function parseDay(date) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function normalize(payload) {
  const days = (payload?.contributions ?? [])
    .filter((day) => day && typeof day.date === 'string')
    .map((day) => ({
      date: day.date,
      count: Number(day.count) || 0,
      level: Math.max(0, Math.min(4, Number(day.level) || 0)),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const sum = days.reduce((acc, day) => acc + day.count, 0);
  const total = Number(payload?.total?.lastYear);
  return { days, total: Number.isFinite(total) ? total : sum };
}

// Agrupa em semanas de 7 posições; dias que faltam no começo/fim viram null.
export function toWeeks(days) {
  const weeks = [];
  let week = null;
  for (const day of days) {
    const weekday = parseDay(day.date).getUTCDay();
    if (!week || weekday === 0) {
      week = Array(7).fill(null);
      weeks.push(week);
    }
    week[weekday] = day;
  }
  return weeks;
}

// Rótulo de mês na primeira semana em que o mês muda. Um rótulo que ficaria
// colado no seguinte (menos de 3 semanas) é descartado, como no GitHub.
export function monthLabels(weeks, locale = 'en') {
  const format = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
  const labels = [];
  let last = null;
  weeks.forEach((week, index) => {
    const first = week.find(Boolean);
    if (!first) return;
    const date = parseDay(first.date);
    const month = date.getUTCMonth();
    if (month !== last) {
      labels.push({ index, label: format.format(date).replace('.', '') });
      last = month;
    }
  });
  return labels.filter((label, i) => !labels[i + 1] || labels[i + 1].index - label.index >= 3);
}

// Segunda, quarta e sexta, como o GitHub mostra ao lado do calendário.
export function weekdayLabels(locale = 'en') {
  const format = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
  // 2024-01-07 foi um domingo.
  return [1, 3, 5].map((weekday) => ({
    weekday,
    label: format.format(new Date(Date.UTC(2024, 0, 7 + weekday))).replace('.', ''),
  }));
}

// Sequências de dias seguidos com contribuição. A atual termina no último
// dia da lista; se hoje ainda está zerado, conta até ontem (o dia não acabou).
export function streaks(days) {
  let longest = 0;
  let run = 0;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i -= 1;
  for (; i >= 0 && days[i].count > 0; i -= 1) current += 1;
  return { longest, current };
}
