'use client';

import {useState} from 'react';
import Link from 'next/link';
import {AlertCircle, CheckCircle2, ArrowRight, Sparkles} from 'lucide-react';

interface TroubleCase {
  id: string;
  badge: string;
  badgeClass: string;
  question: string;
  symptom: string;
  diagnosis: string;
  solution: string;
  targetTool: string;
  toolLabel: string;
}

const troubleCases: TroubleCase[] = [
  {
    id: 'cornicione-pallido',
    badge: 'Cottura & Zuccheri',
    badgeClass: 'is-accent',
    question: 'Cornicione gommoso o pallido',
    symptom: 'La pizza cuoce a lungo, il cornicione non si colora e al morso risulta elastico come gomma.',
    diagnosis: 'I lieviti hanno consumato tutti gli zuccheri semplici durante una fermentazione troppo lunga o calda, oppure il forno non raggiunge i 430°C necessari per innescare la reazione di Maillard in meno di 90 secondi.',
    solution: 'Riduci il tempo di appretto a temperatura ambiente oppure allunga la maturazione a 4°C. Se cuoci in forno elettrico domestico a 250°C, aggiungi l’1% di malto diastasico o miele per reintegrare gli zuccheri riduttori.',
    targetTool: '/calcolo-lievito-pizza',
    toolLabel: 'Ricalcola lievito e ore',
  },
  {
    id: 'impasto-ritira',
    badge: 'Reologia & Maglia',
    badgeClass: 'is-secondary',
    question: 'L’impasto si ritira o si strappa in stesura',
    symptom: 'Quando provi ad allargare il disco sul banco, la pasta torna indietro a molla oppure si fora al centro.',
    diagnosis: 'Il rapporto P/L della farina è troppo alto (farina eccessivamente tenace) oppure l’appretto è stato troppo breve: la maglia glutinica è ancora contratta e non ha avuto il tempo di rilassarsi.',
    solution: 'Fai riposare i panetti a temperatura ambiente per almeno 3 o 4 ore dopo lo staglio prima di stendere. Se il problema persiste, alza l’idratazione di 3 o 4 punti percentuali per distendere le catene proteiche.',
    targetTool: '/calcolo-idratazione-impasto-pizza',
    toolLabel: 'Bilancia idratazione e W',
  },
  {
    id: 'fondo-bagnato',
    badge: 'Idratazione & Teglia',
    badgeClass: 'is-tertiary',
    question: 'Fondo bagnato e crudo in teglia',
    symptom: 'La pizza in teglia o al piatto appare dorata sopra, ma sotto la pasta resta umida, molliccia e gommosa.',
    diagnosis: 'La teglia non conduce calore a sufficienza (mancata bruciatura del ferro blu) oppure hai infornato con mozzarella ricca di siero acquoso fin dal primo minuto di cottura.',
    solution: 'Inforna la teglia direttamente sul fondo del forno per i primi 8 / 10 minuti a 280°C con solo pomodoro. Aggiungi la mozzarella ben asciugata solo negli ultimi 3 minuti passando la teglia sul ripiano alto.',
    targetTool: '/calcolo-impasto-pizza-in-teglia',
    toolLabel: 'Calcola impasto per teglia',
  },
  {
    id: 'mollica-densa',
    badge: 'Fermentazione & Alveoli',
    badgeClass: 'is-accent',
    question: 'Alveoli fitti e mollica compatta',
    symptom: 'Il cornicione non si apre, la pizza risulta pesante e non si formano le bolle d’aria tipiche della pizza contemporanea.',
    diagnosis: 'L’incordatura non è stata chiusa correttamente (maglia glutinica debole incapace di trattenere il gas) oppure hai usato una farina debole sopra il 70% di idratazione senza pieghe di rinforzo.',
    solution: 'Usa una farina di forza tra W 280 e W 320. Effettua tre serie di pieghe a tre sul banco a intervalli di 20 minuti prima della puntata e chiudi la massa a 23 o 24°C precisi.',
    targetTool: '/calcolo-biga-pizza',
    toolLabel: 'Scegli la biga per la spinta',
  },
];

export function DoughTroubleshooter() {
  const [activeId, setActiveId] = useState(troubleCases[0].id);
  const activeCase = troubleCases.find((c) => c.id === activeId) || troubleCases[0];

  return (
    <div className="troubleshooter-panel">
      <div className="section-masthead" style={{borderTop: 'none', paddingTop: 0}}>
        <div>
          <h2>Diagnostica rapida dell’impasto</h2>
          <p className="section-desc">
            Seleziona l’anomalia riscontrata per analizzare la causa biochimica e applicare la formula di correzione immediata.
          </p>
        </div>
        <div className="ledger-label">4 controlli diagnostici</div>
      </div>

      <div className="troubleshooter-workbench">
        {/* Left Side: Interactive selector tabs */}
        <div className="troubleshooter-selector-stack" role="tablist" aria-label="Seleziona problema impasto" aria-orientation="vertical">
          {troubleCases.map((item, idx) => {
            const isSelected = item.id === activeId;
            return (
              <button
                type="button"
                key={item.id}
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`trouble-panel-${item.id}`}
                id={`trouble-tab-${item.id}`}
                className={`troubleshooter-tab-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => {
                  let nextIdx: number | null = null;
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIdx = (idx + 1) % troubleCases.length;
                  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') nextIdx = (idx - 1 + troubleCases.length) % troubleCases.length;
                  else if (e.key === 'Home') nextIdx = 0;
                  else if (e.key === 'End') nextIdx = troubleCases.length - 1;
                  if (nextIdx !== null) {
                    e.preventDefault();
                    const next = troubleCases[nextIdx];
                    setActiveId(next.id);
                    document.getElementById(`trouble-tab-${next.id}`)?.focus();
                  }
                }}
              >
                <div className="troubleshooter-tab-badge-row">
                  <span className={`tool-category-tag ${item.badgeClass}`}>{item.badge}</span>
                  {isSelected && <Sparkles size={14} aria-hidden="true" className="active-sparkle" />}
                </div>
                <div className="troubleshooter-tab-title">{item.question}</div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Detailed Diagnostic Card */}
        <div
          className="troubleshooter-detail-card"
          id={`trouble-panel-${activeCase.id}`}
          role="tabpanel"
          aria-labelledby={`trouble-tab-${activeCase.id}`}
        >
          <div className="detail-header">
            <span className={`tool-category-tag ${activeCase.badgeClass}`}>{activeCase.badge}</span>
            <span className="detail-status">Risoluzione guidata</span>
          </div>

          <h3 className="detail-title">{activeCase.question}</h3>

          <div className="diagnostic-block symptom-block">
            <div className="diagnostic-block-title">
              <AlertCircle size={15} aria-hidden="true" />
              <span>Sintomo osservato</span>
            </div>
            <p className="diagnostic-text">{activeCase.symptom}</p>
          </div>

          <div className="diagnostic-block cause-block">
            <div className="diagnostic-block-title">
              <AlertCircle size={15} aria-hidden="true" />
              <span>Causa biochimica o termica</span>
            </div>
            <p className="diagnostic-text">{activeCase.diagnosis}</p>
          </div>

          <div className="diagnostic-block fix-block">
            <div className="diagnostic-block-title">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>La correzione pratica</span>
            </div>
            <p className="diagnostic-text">{activeCase.solution}</p>
          </div>

          <div className="detail-action-footer">
            <Link href={activeCase.targetTool} className="btn btn-secondary btn-small">
              <span>{activeCase.toolLabel}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/glossario" className="detail-glossary-link">
              Consulta le definizioni nel glossario
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
