import type {Tool} from '@/data/tools';

export type Values = Record<string, string>;

const num = (v: Values, k: string) => {
  const n = Number(v[k]);
  return Number.isFinite(n) ? n : 0;
};

const numOr = (v: Values, k: string, fallback: number) => {
  const raw = v[k];
  if (raw === undefined || raw === null || raw.trim() === '') return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
};

const fmt = (n: number, d = 1) =>
  new Intl.NumberFormat('it-IT', {maximumFractionDigits: d}).format(n);

export function calculate(t: Tool, v: Values): string[] {
  const x = (k: string) => num(v, k);
  const style = v.stile || '';

  switch (t.id) {
    case 'idratazione': {
      const flour = Math.max(1, x('farina'));
      const h = (x('acqua') / flour) * 100;
      const salt = (flour * x('salePct')) / 100;
      const yeast = (flour * x('lievitoPct')) / 100;
      const oil = (flour * x('olioPct')) / 100;
      const water = (flour * x('target')) / 100;
      const total = flour + x('acqua') + salt + yeast + oil;
      const lines = [
        `Idratazione attuale: ${fmt(h)}%`,
        `Acqua per il target ${fmt(x('target'))}%: ${fmt(water)} g`,
        `Impasto totale con le quantità inserite: ${fmt(total)} g`,
        oil > 0
          ? `Dosi dalle percentuali: sale ${fmt(salt)} g · lievito ${fmt(yeast)} g · olio ${fmt(oil)} g`
          : `Dosi dalle percentuali: sale ${fmt(salt)} g · lievito ${fmt(yeast)} g`,
      ];
      return lines;
    }

    case 'peso-panetto':
    case 'diametro': {
      const density =
        style === 'In teglia' || style === 'Pizza in pala'
          ? 0.52
          : style === 'Romana'
          ? 0.3
          : style === 'Tonda classica'
          ? 0.34
          : 0.35;
      const area = Math.PI * (x('diametro') / 2) ** 2;
      const weight = area * density * (x('idratazione') ? x('idratazione') / 65 : 1);
      return [
        `Superficie: ${fmt(area, 0)} cm²`,
        `Peso suggerito: ${fmt(weight, 0)} g`,
        `Impasto totale: ${fmt(weight * (x('panetti') || 1), 0)} g`,
      ];
    }

    case 'teglia': {
      const areaCm2 = x('lunghezza') * x('larghezza');
      const rawDensity = x('densita');
      // Normalize legacy g/dm² values (e.g. 550) to g/cm² (0.55)
      const density = rawDensity > 5 ? rawDensity / 1000 : rawDensity;
      const per = areaCm2 * density;
      const trays = Math.max(1, x('teglie'));
      const total = per * trays;
      const hyd = x('idratazione');
      const flour = total / (1 + hyd / 100 + 0.025);
      const water = (flour * hyd) / 100;
      const salt = flour * 0.025;
      return [
        `Impasto totale: ${fmt(total, 0)} g (${fmt(per, 0)} g per teglia)`,
        `Superficie teglia: ${fmt(areaCm2, 0)} cm² (densità ${fmt(density, 2)} g/cm²)`,
        `Farina stimata (100%): ${fmt(flour, 0)} g · Acqua (${fmt(hyd)}%): ${fmt(water, 0)} g`,
        `Sale consigliato (2,5%): ${fmt(salt, 1)} g · Olio (2%): ${fmt(flour * 0.02, 1)} g`,
      ];
    }

    case 'lievitazione': {
      const flour = Math.max(1, x('farina'));
      const hours = Math.max(0.5, x('ore'));
      const temp =
        v.metodo === 'Frigo + ambiente'
          ? (x('ambiente') * Math.min(hours, 4) + x('frigo') * Math.max(0, hours - 4)) / hours
          : x('ambiente');
      const hydrationFactor = 1 + (x('idratazione') - 65) * 0.005;
      // Biological Q10 curve: higher temperature requires LESS yeast
      const fresh = ((flour * 0.08 * Math.pow(2, (20 - temp) / 10) * 24) / hours) * hydrationFactor / 100;
      const ratio =
        v.lievito === 'Secco attivo'
          ? 0.4
          : v.lievito === 'Istantaneo'
          ? 0.33
          : v.lievito === 'Lievito madre'
          ? 0.01
          : 1;
      const yeast = v.lievito === 'Lievito madre' ? flour * 0.15 * Math.pow(2, (20 - temp) / 15) * (24 / hours) : fresh * ratio;
      return [
        `${v.lievito} indicativo: ${fmt(yeast, 2)} g`,
        `Temperatura media modello: ${fmt(temp)} °C`,
        `Puntata: ${fmt(Math.max(1, hours * 0.35))}–${fmt(Math.max(2, hours * 0.55))} h`,
        `Appretto: ${fmt(Math.max(1, hours * 0.2))}–${fmt(Math.max(2, hours * 0.35))} h`,
        `Stima orientativa: verifica sempre il raddoppio reale dell’impasto.`,
      ];
    }

    case 'farine': {
      const p1 = Math.max(0, x('peso1'));
      const p2 = Math.max(0, x('peso2'));
      const total = p1 + p2;
      if (total <= 0) throw Error('Inserisci il peso di almeno una farina.');
      const weightedW = (p1 * x('w1') + p2 * x('w2')) / total;
      const prot1 = numOr(v, 'prot1', 0);
      const prot2 = numOr(v, 'prot2', 0);
      const lines = [
        `Farina totale: ${fmt(total, 0)} g`,
        `Miscela: ${fmt((p1 / total) * 100)}% farina 1 · ${fmt((p2 / total) * 100)}% farina 2`,
        `W medio ponderato: ${fmt(weightedW, 0)}`,
      ];
      if (prot1 > 0 || prot2 > 0) {
        const weightedProt = (p1 * prot1 + p2 * prot2) / total;
        lines.push(`Proteine medie stimate: ${fmt(weightedProt, 1)}%`);
      }
      return lines;
    }

    case 'biga': {
      const totalFlour = Math.max(1, x('farina'));
      const f = (totalFlour * x('percentuale')) / 100;
      const water = (f * x('idratazione')) / 100;
      const yeast = (f * x('lievito')) / 100;
      const finalHydration = numOr(v, 'idratazioneFinale', 68);
      const finalWater = (totalFlour * finalHydration) / 100;
      const salt = totalFlour * 0.025;
      return [
        `Farina in biga: ${fmt(f, 0)} g · Acqua in biga (${fmt(x('idratazione'))}%): ${fmt(water, 0)} g`,
        `Lievito per biga: ${fmt(yeast, 2)} g (${fmt(x('ore'))} h a ${fmt(x('temperatura'))}°C)`,
        `Rinfresco — Farina restante: ${fmt(Math.max(0, totalFlour - f), 0)} g`,
        `Rinfresco — Acqua da aggiungere: ${fmt(Math.max(0, finalWater - water), 0)} g (target ${fmt(finalHydration)}%)`,
        `Sale (2,5%): ${fmt(salt, 1)} g · Impasto totale: ${fmt(totalFlour + finalWater + salt + yeast, 0)} g`,
      ];
    }

    case 'poolish': {
      const totalFlour = Math.max(1, x('farina'));
      const f = (totalFlour * x('percentuale')) / 100;
      // Poolish is strictly 100% hydration (1:1 flour and water)
      const water = f;
      const yeast = (f * x('lievito')) / 100;
      const finalHydration = x('idratazione');
      const finalWater = (totalFlour * finalHydration) / 100;
      const salt = totalFlour * 0.025;
      return [
        `Farina nel poolish: ${fmt(f, 0)} g · Acqua nel poolish (100%): ${fmt(water, 0)} g`,
        `Lievito nel poolish: ${fmt(yeast, 2)} g (${fmt(x('ore'))} h a ${fmt(x('temperatura'))}°C)`,
        `Rinfresco — Farina restante: ${fmt(Math.max(0, totalFlour - f), 0)} g`,
        `Rinfresco — Acqua da aggiungere: ${fmt(Math.max(0, finalWater - water), 0)} g (target ${fmt(finalHydration)}%)`,
        `Sale (2,5%): ${fmt(salt, 1)} g · Impasto totale: ${fmt(totalFlour + finalWater + salt + yeast, 0)} g`,
      ];
    }

    case 'forno': {
      const typ = v.forno || 'Domestico';
      const plane = v.piano || 'Pietra';
      const thickness = Math.max(1, x('spessore') || 5);
      let minT = 250;
      let maxT = 280;
      let minTime = 6;
      let maxTime = 8;
      let unit: 'secondi' | 'minuti' = 'minuti';

      if (style === 'Napoletana') {
        if (typ === 'Domestico') {
          minT = 250;
          maxT = 280;
          minTime = plane === 'Acciaio' ? 3.5 : 5;
          maxTime = plane === 'Acciaio' ? 5 : 7;
          unit = 'minuti';
        } else if (typ === 'Gas' || typ === 'Elettrico professionale') {
          minT = 400;
          maxT = 450;
          minTime = 80;
          maxTime = 120;
          unit = 'secondi';
        } else {
          minT = 430;
          maxT = 485;
          minTime = 60;
          maxTime = 90;
          unit = 'secondi';
        }
      } else if (style === 'In teglia') {
        minT = typ === 'Domestico' ? 250 : 260;
        maxT = typ === 'Domestico' ? 280 : 300;
        const extra = thickness > 12 ? 2 : 0;
        minTime = 10 + extra;
        maxTime = 15 + extra;
        unit = 'minuti';
      } else {
        // Romana / Tonda classica
        if (typ === 'Domestico') {
          minT = 250;
          maxT = 280;
          minTime = plane === 'Acciaio' ? 4 : 6;
          maxTime = plane === 'Acciaio' ? 6 : 8;
        } else {
          minT = 300;
          maxT = 350;
          minTime = 3;
          maxTime = 5;
        }
        unit = 'minuti';
      }

      const tip =
        typ === 'Domestico' && style === 'Napoletana'
          ? 'Preriscalda 45 min al massimo e attiva il grill negli ultimi 2 minuti vicino alla resistenza.'
          : style === 'In teglia'
          ? 'Cuoci 8–10 minuti a contatto con il fondo, poi sposta a metà altezza per asciugare.'
          : 'Regola la distribuzione cielo/platea osservando fondo e cornicione.';

      return [
        `Temperatura indicativa: ${minT}–${maxT} °C`,
        `Tempo di cottura: ${fmt(minTime)}–${fmt(maxTime)} ${unit} (piano: ${plane})`,
        tip,
      ];
    }

    case 'convertitore-lievito': {
      const names = ['Fresco', 'Secco attivo', 'Istantaneo', 'Lievito madre'];
      const ratios = [1, 0.4, 0.33, 10];
      const a = names.indexOf(v.origine);
      const b = names.indexOf(v.destinazione);
      if (a === -1 || b === -1) throw Error('Seleziona un tipo di lievito valido.');
      const result = (x('quantita') * ratios[a]) / ratios[b];
      const starter =
        v.destinazione === 'Lievito madre'
          ? result
          : v.origine === 'Lievito madre'
          ? x('quantita')
          : 0;
      const starterHyd = Math.max(0, x('idratazione'));
      const starterFlour = (starter * 100) / (100 + starterHyd);
      const starterWater = starter - starterFlour;
      return [
        `Quantità equivalente indicativa: ${fmt(result, 2)} g`,
        `Rapporto orientativo: 1 : ${fmt(ratios[a] / ratios[b], 2)}`,
        `Contributo del lievito madre: ${fmt(starterFlour, 2)} g farina · ${fmt(starterWater, 2)} g acqua (${fmt(starterHyd)}% idratazione).`,
        `I rapporti variano per prodotto e processo.`,
      ];
    }

    case 'condimenti':
      return [
        `Pomodoro: ${fmt(x('pomodoro') * x('pizze'))} g`,
        `Mozzarella: ${fmt(x('mozzarella') * x('pizze'))} g`,
        `Altri condimenti: ${fmt(x('altro') * x('pizze'))} g`,
        `Lista spesa per ${fmt(x('pizze'), 0)} pizze · Ø ${fmt(x('diametro'))} cm`,
      ];

    case 'food-cost': {
      const qAcq = Math.max(0.01, x('qAcquisto'));
      const salePrice = Math.max(0.01, x('vendita'));
      const cost = (x('qUsata') / qAcq) * x('prezzo');
      const production = cost + x('extra');
      const net = salePrice / (1 + x('iva') / 100);
      const foodPct = (cost / net) * 100;
      const totalIncidencePct = (production / net) * 100;
      return [
        `${v.nome || 'Pizza'} · costo materia prima: € ${fmt(cost, 2)}`,
        `Costo produzione totale: € ${fmt(production, 2)} (incidenza netta ${fmt(totalIncidencePct)}%)`,
        `Food cost su netto IVA: ${fmt(foodPct)}% · margine lordo: € ${fmt(net - production, 2)}`,
        `Prezzo consigliato al 25% food cost: € ${fmt(cost / 0.25, 2)} IVA esclusa`,
      ];
    }

    case 'temperatura-acqua': {
      const water = 3 * x('finale') - x('farina') - x('ambiente') - x('attrito') - x('prefermento');
      const lines = [
        `Temperatura acqua stimata: ${fmt(water)} °C`,
        `Calcolo: 3 × ${fmt(x('finale'))} − ${fmt(x('farina'))} − ${fmt(x('ambiente'))} − ${fmt(x('attrito'))} − ${fmt(x('prefermento'))}`,
      ];
      if (water < 4) {
        lines.push(`Attenzione estate: temperatura < 4°C. Usa acqua da frigo (4°C) sostituendo il 15–25% con ghiaccio tritato.`);
      } else {
        lines.push(`Metodo a tre fattori con correzione prefermento configurabile.`);
      }
      return lines;
    }

    case 'pianificatore-orari': {
      const bakeDate = new Date(v.dataOraCena);
      if (Number.isNaN(bakeDate.getTime())) throw Error('Inserisci data e ora prevista per la cena.');
      const preheatMins = numOr(v, 'preriscaldamentoMinuti', 45);
      const preheatMs = preheatMins * 60000;
      const apprettoHours = numOr(v, 'oreAppretto', 6);
      const frigoHours = numOr(v, 'oreFrigo', 18);
      const puntataHours = numOr(v, 'orePuntataMassa', 1);
      const totalHours = puntataHours + frigoHours + apprettoHours;

      const preheatTime = new Date(bakeDate.getTime() - preheatMs);
      const staglioTime = new Date(bakeDate.getTime() - apprettoHours * 3600000);
      const frigoStartTime = new Date(staglioTime.getTime() - frigoHours * 3600000);
      const doughStartTime = new Date(frigoStartTime.getTime() - puntataHours * 3600000);

      const df = (d: Date) =>
        d.toLocaleString('it-IT', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        });

      return [
        `1. Inizio impasto: ${df(doughStartTime)} (chiusura a 23–24°C)`,
        frigoHours > 0
          ? `2. Messa in frigo: ${df(frigoStartTime)} (4°C per ${fmt(frigoHours)} ore)`
          : `2. Puntata diretta: nessuna sosta in frigo (${fmt(puntataHours)} ore a T.A.)`,
        `3. ${frigoHours > 0 ? 'Uscita frigo e staglio' : 'Staglio panetti'}: ${df(staglioTime)} (appretto a TA per ${fmt(apprettoHours)} ore)`,
        `4. Accensione forno: ${df(preheatTime)} (preriscaldamento ${fmt(preheatMins, 0)} min)`,
        `5. Infornata: ${df(bakeDate)} · Totale fermentazione: ${fmt(totalHours)} ore`,
      ];
    }

    case 'lievito-madre': {
      const flourTotal = numOr(v, 'farinaTotale', 1000);
      const targetHydro = numOr(v, 'idratazioneTarget', 68);
      const starterPct = numOr(v, 'percentualeMadre', 15);
      const isLicoli = v.tipologiaMadre ? v.tipologiaMadre.includes('100%') : true;
      const starterFlourRatio = isLicoli ? 0.5 : 1 / 1.5;
      const starterWaterRatio = isLicoli ? 0.5 : 0.5 / 1.5;

      const starterWeight = (flourTotal * starterPct) / 100;
      const flourInStarter = starterWeight * starterFlourRatio;
      const waterInStarter = starterWeight * starterWaterRatio;

      const flourToAdd = flourTotal - flourInStarter;
      const totalWaterTarget = (flourTotal * targetHydro) / 100;
      const waterToAdd = totalWaterTarget - waterInStarter;

      const saltPct = numOr(v, 'salePct', 2.8);
      const oilPct = numOr(v, 'olioPct', 0);
      const salt = (flourTotal * saltPct) / 100;
      const oil = (flourTotal * oilPct) / 100;
      const totalDough = flourTotal + totalWaterTarget + salt + oil;

      return [
        `Lievito madre da dosare: ${fmt(starterWeight, 1)} g (${fmt(starterPct)}% su farina totale)`,
        `Farina pura da aggiungere all'impasto: ${fmt(flourToAdd, 1)} g`,
        `Acqua pura da aggiungere all'impasto: ${fmt(Math.max(0, waterToAdd), 1)} g`,
        `Contributo del prefermento: ${fmt(flourInStarter, 1)} g farina · ${fmt(waterInStarter, 1)} g acqua`,
        `Sale: ${fmt(salt, 1)} g · Olio: ${fmt(oil, 1)} g · Impasto totale: ${fmt(totalDough, 0)} g (${fmt(targetHydro)}% idratazione)`,
      ];
    }

    case 'maturazione': {
      const date = new Date(v.cottura);
      if (Number.isNaN(date.getTime())) throw Error('Inserisci data e ora di cottura.');
      const sub = (h: number) =>
        new Date(date.getTime() - h * 3600000).toLocaleString('it-IT', {
          dateStyle: 'short',
          timeStyle: 'short',
        });
      return [
        `Impasto: ${sub(x('ambiente') + x('panetti') + x('massa'))}`,
        `Formatura panetti: ${sub(x('ambiente') + x('panetti'))}`,
        `Inizio appretto: ${sub(x('panetti'))}`,
        `Cottura prevista: ${date.toLocaleString('it-IT', {dateStyle: 'short', timeStyle: 'short'})}`,
      ];
    }

    case 'feste': {
      const pizzas = Math.ceil(x('ospiti') * x('perPersona'));
      const dough = pizzas * x('panetto');
      const flour = dough / (1 + x('idratazione') / 100 + x('sale') / 100);
      return [
        `Pizze da preparare: ${pizzas}`,
        `Impasto totale: ${fmt(dough)} g`,
        `Farina indicativa: ${fmt(flour)} g`,
        `Acqua indicativa: ${fmt((flour * x('idratazione')) / 100)} g · sale ${fmt((flour * x('sale')) / 100)} g`,
      ];
    }

    default:
      throw Error('Calcolo non disponibile.');
  }
}
