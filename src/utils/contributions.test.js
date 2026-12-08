import { describe, expect, it } from 'vitest';
import { monthLabels, normalize, toWeeks, weekdayLabels } from './contributions';

function day(date, count = 0, level = 0) {
  return { date, count, level };
}

describe('normalize', () => {
  it('ordena os dias, limita o nível e usa o total da API', () => {
    const { days, total } = normalize({
      total: { lastYear: 7 },
      contributions: [day('2025-01-02', 3, 9), day('2025-01-01', 1, -1)],
    });
    expect(days.map((d) => d.date)).toEqual(['2025-01-01', '2025-01-02']);
    expect(days.map((d) => d.level)).toEqual([0, 4]);
    expect(total).toBe(7);
  });

  it('soma os dias quando a API não manda o total', () => {
    expect(normalize({ contributions: [day('2025-01-01', 2), day('2025-01-02', 5)] }).total).toBe(
      7,
    );
  });

  it('aguenta resposta vazia', () => {
    expect(normalize(null)).toEqual({ days: [], total: 0 });
  });
});

describe('toWeeks', () => {
  it('quebra a semana no domingo e deixa vazio o que falta', () => {
    // 2025-01-01 foi uma quarta; 2025-01-05, um domingo.
    const days = ['01', '02', '03', '04', '05', '06'].map((d) => day(`2025-01-${d}`));
    const weeks = toWeeks(days);
    expect(weeks).toHaveLength(2);
    expect(weeks[0].slice(0, 3)).toEqual([null, null, null]);
    expect(weeks[0][3].date).toBe('2025-01-01');
    expect(weeks[1][0].date).toBe('2025-01-05');
    expect(weeks[1][1].date).toBe('2025-01-06');
  });
});

describe('monthLabels', () => {
  it('marca a semana em que o mês muda e descarta rótulos colados', () => {
    const days = [];
    const start = Date.UTC(2025, 0, 26); // domingo
    for (let i = 0; i < 70; i += 1) {
      days.push(day(new Date(start + i * 864e5).toISOString().slice(0, 10)));
    }
    const labels = monthLabels(toWeeks(days), 'en');
    // Jan só tem 1 semana antes de Fev: fica de fora.
    expect(labels.map((l) => l.label)).toEqual(['Feb', 'Mar']);
    expect(labels.map((l) => l.index)).toEqual([1, 5]);
  });
});

describe('weekdayLabels', () => {
  it('devolve segunda, quarta e sexta no idioma pedido', () => {
    expect(weekdayLabels('en').map((w) => w.label)).toEqual(['Mon', 'Wed', 'Fri']);
  });
});
