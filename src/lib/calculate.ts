import type { Tool } from '@/data/tools';
export type Values=Record<string,string>;
const num=(v:Values,k:string)=>Number(v[k]||0);
const fmt=(n:number,d=1)=>new Intl.NumberFormat('it-IT',{maximumFractionDigits:d}).format(n);
export function calculate(t:Tool,v:Values):string[] {
 const x=(k:string)=>num(v,k), style=v.stile||'';
 switch(t.id){
 case 'idratazione': {const h=x('acqua')/x('farina')*100, salt=x('farina')*x('salePct')/100, yeast=x('farina')*x('lievitoPct')/100, water=x('farina')*x('target')/100;return [`Idratazione attuale: ${fmt(h)}%`,`Acqua per il target ${fmt(x('target'))}%: ${fmt(water)} g`,`Impasto totale con le quantità inserite: ${fmt(x('farina')+x('acqua')+salt+yeast)} g`,`Dosi dalle percentuali: sale ${fmt(salt)} g · lievito ${fmt(yeast)} g`];}
 case 'peso-panetto': case 'diametro': {const density=style==='In teglia'||style==='Pizza in pala'?0.52:style==='Romana'?0.30:style==='Tonda classica'?0.34:0.35;const area=Math.PI*(x('diametro')/2)**2;const weight=area*density*(x('idratazione')?x('idratazione')/65:1);return [`Superficie: ${fmt(area,0)} cm²`,`Peso suggerito: ${fmt(weight,0)} g`,`Impasto totale: ${fmt(weight*(x('panetti')||1),0)} g`];}
 case 'teglia': {const area=x('lunghezza')*x('larghezza')/100;const per=area*x('densita');return [`Superficie: ${fmt(x('lunghezza')*x('larghezza'))} cm²`,`Impasto per teglia: ${fmt(per)} g`,`Impasto totale: ${fmt(per*x('teglie'))} g`,`Stima: ${fmt(per*x('teglie')/(1+x('idratazione')/100))} g farina`];}
 case 'lievitazione': {const hours=x('ore'), temp=v.metodo==='Frigo + ambiente'?(x('ambiente')*Math.min(hours,4)+x('frigo')*Math.max(0,hours-4))/hours:x('ambiente');const hydrationFactor=1+(x('idratazione')-65)*.005;const fresh=x('farina')*.08*Math.pow(2,(temp-20)/10)*24/hours*hydrationFactor/100;const ratio=v.lievito==='Secco attivo'?.4:v.lievito==='Istantaneo'?.33:v.lievito==='Lievito madre'?10:1;const yeast=fresh/ratio;return [`${v.lievito} indicativo: ${fmt(yeast,2)} g`,`Temperatura media modello: ${fmt(temp)} °C`,`Puntata: ${fmt(Math.max(1,hours*.35))}–${fmt(Math.max(2,hours*.55))} h`,`Appretto: ${fmt(Math.max(1,hours*.2))}–${fmt(Math.max(2,hours*.35))} h`,`Stima semplificata: osserva il volume e l’attività dell’impasto.`];}
 case 'farine': {const total=x('peso1')+x('peso2');return [`Farina totale: ${fmt(total)} g`,`Miscela: ${fmt(x('peso1')/total*100)}% farina 1 · ${fmt(x('peso2')/total*100)}% farina 2`,`W medio ponderato: ${fmt((x('peso1')*x('w1')+x('peso2')*x('w2'))/total,0)}`];}
 case 'biga': case 'poolish': {const f=x('farina')*x('percentuale')/100, water=f*(t.id==='biga'?x('idratazione'):x('idratazione'))/100, yeast=f*x('lievito')/100, finalWater=x('farina')*(t.id==='poolish'?x('idratazione'):65)/100;return [`Farina nel prefermento: ${fmt(f)} g`,`Acqua nel prefermento: ${fmt(water)} g`,`Lievito: ${fmt(yeast,2)} g`,`Farina restante: ${fmt(x('farina')-f)} g`,`Acqua da aggiungere: ${fmt(Math.max(0,finalWater-water))} g`];}
 case 'forno': {const base=style==='Napoletana'?[430,480,60,100]:style==='In teglia'?[230,280,12,20]:[280,350,6,12];const typ=v.forno||'';const adjust=typ==='Domestico'?-20:typ==='Legna'?30:0;return [`Temperatura indicativa: ${base[0]+adjust}–${base[1]+adjust} °C`,`Cottura indicativa: ${base[2]}–${base[3]} secondi`,`Regola la cottura osservando fondo e bordo del tuo forno.`];}
 case 'convertitore-lievito': {const names=['Fresco','Secco attivo','Istantaneo','Lievito madre'];const ratios=[1,.4,.33,10];const a=names.indexOf(v.origine),b=names.indexOf(v.destinazione);const result=x('quantita')*ratios[a]/ratios[b], starter=v.destinazione==='Lievito madre'?result:v.origine==='Lievito madre'?x('quantita'):0, starterFlour=starter*100/(100+x('idratazione')),starterWater=starter-starterFlour;return [`Quantità equivalente indicativa: ${fmt(result,2)} g`,`Rapporto orientativo: 1 : ${fmt(ratios[a]/ratios[b],2)}`,`Contributo del lievito madre: ${fmt(starterFlour,2)} g farina · ${fmt(starterWater,2)} g acqua (${fmt(x('idratazione'))}% idratazione).`,`I rapporti variano per prodotto e processo.`];}
 case 'condimenti': return [`Pomodoro: ${fmt(x('pomodoro')*x('pizze'))} g`,`Mozzarella: ${fmt(x('mozzarella')*x('pizze'))} g`,`Altri condimenti: ${fmt(x('altro')*x('pizze'))} g`,`Lista spesa per ${fmt(x('pizze'),0)} pizze · Ø ${fmt(x('diametro'))} cm`];
 case 'food-cost': {const cost=x('qUsata')/x('qAcquisto')*x('prezzo'), production=cost+x('extra'), food=cost/x('vendita')*100, net=x('vendita')/(1+x('iva')/100);return [`${v.nome||'Pizza'} · costo ingrediente: € ${fmt(cost,2)}`,`Costo produzione inserito: € ${fmt(production,2)}`,`Food cost: ${fmt(food)}% · margine lordo sui costi inseriti: € ${fmt(net-production,2)}`,`Prezzo obiettivo al 30% ingredienti: € ${fmt(cost/.3,2)} IVA esclusa`];}
 case 'temperatura-acqua': {const water=3*x('finale')-x('farina')-x('ambiente')-x('attrito')-x('prefermento');return [`Temperatura acqua stimata: ${fmt(water)} °C`,`Calcolo: 3 × ${fmt(x('finale'))} − ${fmt(x('farina'))} − ${fmt(x('ambiente'))} − ${fmt(x('attrito'))} − ${fmt(x('prefermento'))}`,`Metodo a tre fattori con correzione prefermento configurabile.`];}
 case 'pianificatore-orari': {
  const bakeDate = new Date(v.dataOraCena);
  if (Number.isNaN(bakeDate.getTime())) throw Error('Inserisci data e ora prevista per la cena.');
  const preheatMs = (x('preriscaldamentoMinuti') || 45) * 60000;
  const apprettoHours = x('oreAppretto') || 6;
  const frigoHours = x('oreFrigo') || 18;
  const puntataHours = x('orePuntataMassa') || 1;
  const totalHours = puntataHours + frigoHours + apprettoHours;

  const preheatTime = new Date(bakeDate.getTime() - preheatMs);
  const staglioTime = new Date(bakeDate.getTime() - apprettoHours * 3600000);
  const frigoStartTime = new Date(staglioTime.getTime() - frigoHours * 3600000);
  const doughStartTime = new Date(frigoStartTime.getTime() - puntataHours * 3600000);

  const df = (d: Date) => d.toLocaleString('it-IT', {weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'});

  return [
    `1. Inizio impasto: ${df(doughStartTime)} (chiusura a 23–24°C)`,
    `2. Riposo e messa in frigo: ${df(frigoStartTime)} (4°C per ${fmt(frigoHours)} ore)`,
    `3. Uscita frigo e staglio: ${df(staglioTime)} (appretto a TA per ${fmt(apprettoHours)} ore)`,
    `4. Accensione forno: ${df(preheatTime)} (preriscaldamento ${fmt(x('preriscaldamentoMinuti') || 45)} min)`,
    `5. Infornata: ${df(bakeDate)} · Totale fermentazione: ${fmt(totalHours)} ore`
  ];
 }
 case 'lievito-madre': {
  const flourTotal = x('farinaTotale') || 1000;
  const targetHydro = x('idratazioneTarget') || 68;
  const starterPct = x('percentualeMadre') || 15;
  const isLicoli = v.tipologiaMadre ? v.tipologiaMadre.includes('100%') : true;
  const starterFlourRatio = isLicoli ? 0.5 : 1 / 1.5;
  const starterWaterRatio = isLicoli ? 0.5 : 0.5 / 1.5;

  const starterWeight = (flourTotal * starterPct) / 100;
  const flourInStarter = starterWeight * starterFlourRatio;
  const waterInStarter = starterWeight * starterWaterRatio;

  const flourToAdd = flourTotal - flourInStarter;
  const totalWaterTarget = (flourTotal * targetHydro) / 100;
  const waterToAdd = totalWaterTarget - waterInStarter;

  const salt = (flourTotal * (x('salePct') || 2.8)) / 100;
  const oil = (flourTotal * (x('olioPct') || 0)) / 100;
  const totalDough = flourTotal + totalWaterTarget + salt + oil;

  return [
    `Lievito madre da dosare: ${fmt(starterWeight, 1)} g (${fmt(starterPct)}% su farina totale)`,
    `Farina pura da aggiungere all'impasto: ${fmt(flourToAdd, 1)} g`,
    `Acqua pura da aggiungere all'impasto: ${fmt(Math.max(0, waterToAdd), 1)} g`,
    `Contributo del prefermento: ${fmt(flourInStarter, 1)} g farina · ${fmt(waterInStarter, 1)} g acqua`,
    `Sale: ${fmt(salt, 1)} g · Olio: ${fmt(oil, 1)} g · Impasto totale: ${fmt(totalDough, 0)} g (${fmt(targetHydro)}% idratazione)`
  ];
 }
 case 'maturazione': {const date=new Date(v.cottura);if(Number.isNaN(date.getTime()))throw Error('Inserisci data e ora di cottura.');const sub=(h:number)=>new Date(date.getTime()-h*3600000).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'});return [`Impasto: ${sub(x('ambiente')+x('panetti')+x('massa'))}`,`Formatura panetti: ${sub(x('ambiente')+x('panetti'))}`,`Inizio appretto: ${sub(x('panetti'))}`,`Cottura prevista: ${date.toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})}`];}
 case 'feste': {const pizzas=Math.ceil(x('ospiti')*x('perPersona')), dough=pizzas*x('panetto'), flour=dough/(1+x('idratazione')/100+x('sale')/100);return [`Pizze da preparare: ${pizzas}`,`Impasto totale: ${fmt(dough)} g`,`Farina indicativa: ${fmt(flour)} g`,`Acqua indicativa: ${fmt(flour*x('idratazione')/100)} g · sale ${fmt(flour*x('sale')/100)} g`];}
 default: throw Error('Calcolo non disponibile.');
 }
}
