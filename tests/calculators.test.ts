import {describe, it, expect} from 'vitest';
import {tools} from '../src/data/tools';
import {calculate} from '../src/lib/calculate';

describe('motore dei calcolatori pizza', () => {
  it('ha un calcolo associato a ogni pagina', () => {
    expect(tools).toHaveLength(17);
    for (const tool of tools) {
      const input = Object.fromEntries(
        tool.fields.map((f) => [f.key, f.type === 'datetime-local' ? '2030-01-01T18:00' : String(f.initial ?? '1')])
      );
      expect(calculate(tool, input).length, tool.id).toBeGreaterThan(0);
    }
  });

  it('calcola l’idratazione dell’esempio del blueprint', () => {
    const tool = tools.find((t) => t.id === 'idratazione')!;
    expect(
      calculate(tool, {farina: '1000', acqua: '700', target: '70', salePct: '2.5', lievitoPct: '0.3'})
    ).toEqual([
      'Idratazione attuale: 70%',
      'Acqua per il target 70%: 700 g',
      'Impasto totale con le quantità inserite: 1728 g',
      'Dosi dalle percentuali: sale 25 g · lievito 3 g',
    ]);
  });

  it('calcola la media W ponderata', () => {
    const tool = tools.find((t) => t.id === 'farine')!;
    expect(calculate(tool, {peso1: '700', w1: '280', peso2: '300', w2: '180'})[2]).toBe('W medio ponderato: 250');
  });

  it('calcola il lievito madre con scorporo esatto', () => {
    const tool = tools.find((t) => t.id === 'lievito-madre')!;
    const res = calculate(tool, {
      farinaTotale: '1000',
      idratazioneTarget: '70',
      tipologiaMadre: 'Li.Co.Li (Idratazione 100%)',
      percentualeMadre: '20',
      salePct: '2.5',
      olioPct: '0',
    });
    expect(res[0]).toContain('200 g');
    expect(res[1]).toContain('900 g');
    expect(res[2]).toContain('600 g');
  });
});
