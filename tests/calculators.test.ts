import {describe, it, expect} from 'vitest';
import {tools} from '../src/data/tools';
import {calculate} from '../src/lib/calculate';

describe('motore dei calcolatori pizza', () => {
  it('ha un calcolo associato a ogni pagina', () => {
    expect(tools).toHaveLength(17);
    for (const tool of tools) {
      const input = Object.fromEntries(
        tool.fields.map((f) => [
          f.key,
          f.type === 'datetime-local' ? '2030-01-01T18:00' : String(f.initial ?? '1'),
        ])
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

  it('calcola correttamente la teglia 30x40 cm a 0.55 g/cm² (660 g)', () => {
    const tool = tools.find((t) => t.id === 'teglia')!;
    const res = calculate(tool, {
      lunghezza: '30',
      larghezza: '40',
      densita: '0.55',
      teglie: '1',
      idratazione: '80',
    });
    expect(res[0]).toContain('660 g');
    expect(res[1]).toContain('1200 cm²');
  });

  it('normalizza vecchi link teglia con densità 550 g/dm² a 660 g', () => {
    const tool = tools.find((t) => t.id === 'teglia')!;
    const res = calculate(tool, {
      lunghezza: '30',
      larghezza: '40',
      densita: '550',
      teglie: '1',
      idratazione: '80',
    });
    expect(res[0]).toContain('660 g');
  });

  it('riduce il lievito quando la temperatura ambiente aumenta', () => {
    const tool = tools.find((t) => t.id === 'lievitazione')!;
    const cold = calculate(tool, {
      farina: '1000',
      ore: '24',
      ambiente: '16',
      frigo: '4',
      idratazione: '65',
      lievito: 'Fresco',
      metodo: 'A temperatura ambiente',
    });
    const warm = calculate(tool, {
      farina: '1000',
      ore: '24',
      ambiente: '28',
      frigo: '4',
      idratazione: '65',
      lievito: 'Fresco',
      metodo: 'A temperatura ambiente',
    });
    const parseGrams = (s: string) => Number(s.split(':')[1].replace(',', '.').replace(/[^0-9.]/g, ''));
    expect(parseGrams(warm[0])).toBeLessThan(parseGrams(cold[0]));
  });

  it('calcola poolish al 100% di idratazione e biga con idratazione finale configurabile', () => {
    const poolish = tools.find((t) => t.id === 'poolish')!;
    const pRes = calculate(poolish, {
      farina: '1000',
      percentuale: '30',
      idratazione: '70',
      lievito: '0.1',
      ore: '12',
      temperatura: '20',
    });
    expect(pRes[0]).toContain('300 g'); // 300g flour & 300g water in poolish
    expect(pRes[3]).toContain('400 g'); // 700g target - 300g poolish = 400g water to add

    const biga = tools.find((t) => t.id === 'biga')!;
    const bRes = calculate(biga, {
      farina: '1000',
      percentuale: '50',
      idratazione: '45',
      idratazioneFinale: '75',
      lievito: '1',
      ore: '18',
      temperatura: '18',
    });
    expect(bRes[0]).toContain('500 g');
    expect(bRes[0]).toContain('225 g');
    expect(bRes[3]).toContain('525 g'); // 750 - 225 = 525 g
  });

  it('restituisce minuti per pizza in teglia e forno domestico', () => {
    const tool = tools.find((t) => t.id === 'forno')!;
    const res = calculate(tool, {stile: 'In teglia', forno: 'Domestico', spessore: '10', piano: 'Teglia'});
    expect(res[1]).toContain('minuti');
    expect(res[0]).toContain('250–280 °C');
  });

  it('rispetta oreFrigo = 0 nel pianificatore orari', () => {
    const tool = tools.find((t) => t.id === 'pianificatore-orari')!;
    const res = calculate(tool, {
      dataOraCena: '2030-01-01T20:30',
      oreFrigo: '0',
      oreAppretto: '5',
      orePuntataMassa: '3',
      preriscaldamentoMinuti: '45',
    });
    expect(res[1]).toContain('nessuna sosta in frigo');
    expect(res[4]).toContain('8 ore');
  });

  it('calcola la media W ponderata', () => {
    const tool = tools.find((t) => t.id === 'farine')!;
    expect(calculate(tool, {peso1: '700', w1: '280', peso2: '300', w2: '180'})[2]).toBe(
      'W medio ponderato: 250'
    );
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
