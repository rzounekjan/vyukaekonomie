import { useState } from 'react';
import { DiagramType } from '../types';
import { formatCzk } from '../utils/storage';

interface EconomicsDiagramProps {
  type: DiagramType;
}

export function EconomicsDiagram({ type }: EconomicsDiagramProps) {
  // Supply & Demand state
  const [demandShift, setDemandShift] = useState(0);
  const [supplyShift, setSupplyShift] = useState(0);

  // Break-even state
  const [fixedCost, setFixedCost] = useState(120000);
  const [unitPrice, setUnitPrice] = useState(600);
  const [unitVarCost, setUnitVarCost] = useState(300);

  // Compound interest state
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(15);

  if (type === 'none') return null;

  if (type === 'supply-demand') {
    const eqQ = Math.max(10, Math.min(90, 50 + (demandShift - supplyShift) * 0.5));
    const eqP = Math.max(15, Math.min(85, 50 + (demandShift + supplyShift) * 0.5));
    const cx = 48 + (eqQ / 100) * 260;
    const cy = 200 - (eqP / 100) * 165;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Interaktivní graf: Poptávka (D) a nabídka (S)
          </h4>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            Rovnováha E: P* = {Math.round(eqP * 2)} Kč · Q* = {Math.round(eqQ * 2)} ks
          </span>
        </div>

        <svg
          viewBox="0 0 360 230"
          className="w-full max-w-full overflow-hidden h-52 select-none"
          role="img"
          aria-label="Graf rovnováhy poptávky a nabídky"
        >
          {/* Grid lines */}
          {[40, 80, 120, 160].map((y) => (
            <line
              key={y}
              x1="44"
              y1={y}
              x2="330"
              y2={y}
              className="stroke-slate-200 dark:stroke-slate-800"
              strokeWidth="1"
            />
          ))}
          {/* Axes */}
          <line x1="44" y1="22" x2="44" y2="200" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="44" y1="200" x2="330" y2="200" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="12" y="34" className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono">
            Cena
          </text>
          <text x="275" y="220" className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono">
            Množství Q
          </text>

          {/* Dashed equilibrium guides */}
          <line
            x1="44"
            y1={cy}
            x2={cx}
            y2={cy}
            className="stroke-slate-400 dark:stroke-slate-500"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2="200"
            className="stroke-slate-400 dark:stroke-slate-500"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Original subtle D and S */}
          <line
            x1="65"
            y1="45"
            x2="295"
            y2="188"
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="65"
            y1="188"
            x2="295"
            y2="45"
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Active Demand D */}
          <line
            x1={65 + demandShift * 1.1}
            y1={45 - demandShift * 0.4}
            x2={295 + demandShift * 1.1}
            y2={188 - demandShift * 0.4}
            stroke="#0284c7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <text
            x={Math.min(318, 298 + demandShift * 1.1)}
            y={Math.min(196, 185 - demandShift * 0.4)}
            className="fill-sky-600 dark:fill-sky-400 text-[12px] font-mono font-semibold"
          >
            D
          </text>

          {/* Active Supply S */}
          <line
            x1={65 - supplyShift * 1.1}
            y1={188 - supplyShift * 0.4}
            x2={295 - supplyShift * 1.1}
            y2={45 - supplyShift * 0.4}
            stroke="#059669"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <text
            x={Math.min(318, Math.max(48, 298 - supplyShift * 1.1))}
            y={Math.max(30, 48 - supplyShift * 0.4)}
            className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-mono font-semibold"
          >
            S
          </text>

          {/* Equilibrium point */}
          <circle cx={cx} cy={cy} r="5.5" className="fill-slate-900 dark:fill-white stroke-white dark:stroke-slate-900" strokeWidth="2" />
          <text
            x={cx > 300 ? cx - 9 : cx + 9}
            y={cy - 8}
            textAnchor={cx > 300 ? 'end' : 'start'}
            className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-semibold"
          >
            E
          </text>
        </svg>

        <div className="grid sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="block">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">Posun poptávky (D)</span>
              <span className="font-mono tabular-nums text-sky-600 dark:text-sky-400">
                {demandShift > 0 ? `+${demandShift}` : demandShift} %
              </span>
            </div>
            <input
              type="range"
              min={-30}
              max={30}
              value={demandShift}
              onChange={(e) => setDemandShift(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">Posun nákladů / nabídky (S)</span>
              <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                {supplyShift > 0 ? `+${supplyShift}` : supplyShift} %
              </span>
            </div>
            <input
              type="range"
              min={-30}
              max={30}
              value={supplyShift}
              onChange={(e) => setSupplyShift(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>
        </div>
      </div>
    );
  }

  if (type === 'break-even') {
    const contribution = Math.max(50, unitPrice - unitVarCost);
    const bepUnits = Math.round(fixedCost / contribution);
    const maxQ = Math.max(bepUnits * 2, 200);
    const maxMoney = Math.max(maxQ * unitPrice, fixedCost * 2);
    const xOf = (q: number) => 48 + (q / maxQ) * 275;
    const yOf = (m: number) => 195 - (m / maxMoney) * 165;
    const bepX = xOf(bepUnits);
    const bepY = yOf(bepUnits * unitPrice);

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Interaktivní analýza bodu zvratu (BEP)
          </h4>
          <span className="font-mono text-xs tabular-nums text-sky-700 dark:text-sky-400">
            BEP = {bepUnits.toLocaleString('cs-CZ')} ks · Tržby {formatCzk(bepUnits * unitPrice)}
          </span>
        </div>

        <svg viewBox="0 0 360 225" className="w-full max-w-full overflow-hidden h-52 select-none" role="img" aria-label="Graf bodu zvratu">
          <line x1="48" y1="22" x2="48" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="48" y1="195" x2="328" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          {/* Fixed Cost line */}
          <line
            x1="48"
            y1={yOf(fixedCost)}
            x2="323"
            y2={yOf(fixedCost)}
            stroke="#d97706"
            strokeWidth="1.75"
            strokeDasharray="5 4"
          />
          <text x="54" y={yOf(fixedCost) - 5} className="fill-amber-600 dark:fill-amber-400 text-[10px] font-mono">
            Fixní náklady (FC)
          </text>
          {/* Total Costs TC */}
          <line
            x1="48"
            y1={yOf(fixedCost)}
            x2="323"
            y2={yOf(fixedCost + maxQ * unitVarCost)}
            stroke="#dc2626"
            strokeWidth="2.5"
          />
          <text x="320" y={Math.max(24, yOf(fixedCost + maxQ * unitVarCost) - 6)} textAnchor="end" className="fill-red-600 dark:fill-red-400 text-[10px] font-mono">
            Náklady TC
          </text>
          {/* Total Revenue TR */}
          <line x1="48" y1="195" x2="323" y2={yOf(maxQ * unitPrice)} stroke="#059669" strokeWidth="2.5" />
          <text x="320" y={Math.max(24, yOf(maxQ * unitPrice) + 12)} textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-mono">
            Výnosy TR
          </text>
          {/* Break-even point */}
          <line x1={bepX} y1={bepY} x2={bepX} y2="195" className="stroke-slate-400 dark:stroke-slate-500" strokeDasharray="3 3" />
          <circle cx={bepX} cy={bepY} r="5.5" className="fill-sky-600 stroke-white dark:stroke-slate-900" strokeWidth="2" />
          <text
            x={bepX > 220 ? bepX - 8 : bepX + 6}
            y={Math.max(20, bepY - 8)}
            textAnchor={bepX > 220 ? 'end' : 'start'}
            className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono font-semibold"
          >
            BEP ({bepUnits} ks)
          </text>
        </svg>

        <div className="grid sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="block">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600 dark:text-slate-400">Fixní náklady</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatCzk(fixedCost)}</span>
            </div>
            <input
              type="range"
              min={40000}
              max={300000}
              step={10000}
              value={fixedCost}
              onChange={(e) => setFixedCost(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600 dark:text-slate-400">Prodejní cena</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{unitPrice} Kč</span>
            </div>
            <input
              type="range"
              min={Math.max(400, unitVarCost + 100)}
              max={1500}
              step={50}
              value={unitPrice}
              onChange={(e) => setUnitPrice(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600 dark:text-slate-400">Var. náklad / ks</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{unitVarCost} Kč</span>
            </div>
            <input
              type="range"
              min={100}
              max={Math.min(900, unitPrice - 100)}
              step={25}
              value={unitVarCost}
              onChange={(e) => setUnitVarCost(Number(e.target.value))}
              className="w-full accent-red-600"
            />
          </label>
        </div>
      </div>
    );
  }

  if (type === 'compound-interest') {
    const simpleFinal = Math.round(principal * (1 + (rate / 100) * years));
    const compoundFinal = Math.round(principal * Math.pow(1 + rate / 100, years));
    const maxVal = Math.max(compoundFinal, principal * 1.2);
    const pointsCompound = Array.from({ length: years + 1 }, (_, i) => {
      const val = principal * Math.pow(1 + rate / 100, i);
      const x = 44 + (i / years) * 282;
      const y = 192 - (val / maxVal) * 160;
      return `${x},${y}`;
    }).join(' ');
    const pointsSimple = Array.from({ length: years + 1 }, (_, i) => {
      const val = principal * (1 + (rate / 100) * i);
      const x = 44 + (i / years) * 282;
      const y = 192 - (val / maxVal) * 160;
      return `${x},${y}`;
    }).join(' ');

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Srovnání: Složené vs. jednoduché úročení
          </h4>
          <span className="font-mono text-xs tabular-nums text-emerald-700 dark:text-emerald-400">
            Rozdíl: +{formatCzk(compoundFinal - simpleFinal)}
          </span>
        </div>

        <svg viewBox="0 0 360 220" className="w-full max-w-full overflow-hidden h-48 select-none" role="img" aria-label="Graf složeného úročení">
          <line x1="44" y1="22" x2="44" y2="192" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="44" y1="192" x2="328" y2="192" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <polyline fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" points={pointsSimple} />
          <polyline fill="none" stroke="#0284c7" strokeWidth="2.5" points={pointsCompound} />
          <text x="48" y="210" className="fill-slate-500 text-[10px] font-mono">0 let</text>
          <text x="325" y="210" textAnchor="end" className="fill-slate-500 text-[10px] font-mono">{years} let</text>
        </svg>

        <div className="grid sm:grid-cols-3 gap-4 mt-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <label className="block">
            <div className="flex justify-between mb-1">
              <span className="text-slate-600 dark:text-slate-400">Počáteční vklad</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatCzk(principal)}</span>
            </div>
            <input type="range" min={20000} max={500000} step={10000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full accent-sky-600" />
          </label>
          <label className="block">
            <div className="flex justify-between mb-1">
              <span className="text-slate-600 dark:text-slate-400">Roční úrok</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{rate} % p.a.</span>
            </div>
            <input type="range" min={2} max={14} step={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-sky-600" />
          </label>
          <label className="block">
            <div className="flex justify-between mb-1">
              <span className="text-slate-600 dark:text-slate-400">Doba investice</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{years} let</span>
            </div>
            <input type="range" min={3} max={35} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-sky-600" />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-3 text-xs font-mono tabular-nums">
          <div className="text-slate-600 dark:text-slate-400">
            Jednoduché: <strong className="text-slate-900 dark:text-slate-100">{formatCzk(simpleFinal)}</strong>
          </div>
          <div className="text-right text-sky-700 dark:text-sky-400">
            Složené: <strong>{formatCzk(compoundFinal)}</strong>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'balance-sheet') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Schéma rozvahy (Aktiva = Pasiva)
        </h4>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div className="min-w-0 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="bg-slate-100 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-slate-100 flex justify-between gap-2">
              <span className="min-w-0">Aktiva (majetek)</span>
              <span className="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums">1 300 000 Kč</span>
            </div>
            <div className="p-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex justify-between gap-2"><span className="min-w-0">Dlouhodobý majetek (stroje, budovy)</span><span className="shrink-0 whitespace-nowrap font-mono tabular-nums">650 000</span></div>
              <div className="flex justify-between gap-2"><span className="min-w-0">Zásoby materiálu a zboží</span><span className="shrink-0 whitespace-nowrap font-mono tabular-nums">200 000</span></div>
              <div className="flex justify-between gap-2"><span className="min-w-0">Pohledávky za odběrateli</span><span className="shrink-0 whitespace-nowrap font-mono tabular-nums">100 000</span></div>
              <div className="flex justify-between gap-2"><span className="min-w-0">Peníze na bankovním účtu</span><span className="shrink-0 whitespace-nowrap font-mono tabular-nums">350 000</span></div>
            </div>
          </div>
          <div className="min-w-0 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="bg-slate-100 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-slate-100 flex justify-between gap-2">
              <span className="min-w-0">Pasiva (zdroje)</span>
              <span className="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums">1 300 000 Kč</span>
            </div>
            <div className="p-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex justify-between gap-2"><span className="min-w-0">Základní kapitál a zisk (VK)</span><span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-emerald-700 dark:text-emerald-400">750 000</span></div>
              <div className="flex justify-between gap-2"><span className="min-w-0">Dlouhodobý bankovní úvěr (CK)</span><span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-amber-700 dark:text-amber-400">400 000</span></div>
              <div className="flex justify-between gap-2"><span className="min-w-0">Závazky k dodavatelům (CK)</span><span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-amber-700 dark:text-amber-400">150 000</span></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'gdp-components') {
    const items = [
      { label: 'Spotřeba domácností (C)', pct: 52, color: 'bg-sky-600' },
      { label: 'Investice firem (I)', pct: 24, color: 'bg-emerald-600' },
      { label: 'Vládní výdaje (G)', pct: 19, color: 'bg-amber-600' },
      { label: 'Čistý export (X − M)', pct: 5, color: 'bg-slate-600' },
    ];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Orientační složení HDP výdajovou metodou (C + I + G + NX)
        </h4>
        <div className="flex h-6 w-full overflow-hidden rounded-lg mb-4">
          {items.map((item) => (
            <div key={item.label} className={item.color} style={{ width: `${item.pct}%` }} title={`${item.label}: ${item.pct} %`} />
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
          {items.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-2 text-slate-700 dark:text-slate-300">
              <span className="min-w-0 flex items-center gap-2">
                <span className={`inline-block w-2.5 h-2.5 rounded-sm shrink-0 ${item.color}`} />
                <span className="min-w-0">{item.label}</span>
              </span>
              <span className="shrink-0 whitespace-nowrap font-mono tabular-nums font-medium">{item.pct} %</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // business-cycle
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
        Fáze hospodářského cyklu a nástroje ČNB
      </h4>
      <svg viewBox="0 0 360 150" className="w-full max-w-full overflow-hidden h-36 select-none" role="img" aria-label="Hospodářský cyklus">
        <line x1="25" y1="120" x2="340" y2="35" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="5 5" />
        <path
          d="M 25 110 C 70 110, 95 30, 145 30 C 195 30, 215 115, 260 110 C 300 105, 315 45, 340 30"
          fill="none"
          stroke="#0284c7"
          strokeWidth="2.5"
        />
        <text x="122" y="20" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono">Vrchol (brzdit inflaci)</text>
        <text x="40" y="95" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">Expanze</text>
        <text x="200" y="80" className="fill-red-600 dark:fill-red-400 text-[10px] font-mono">Recese</text>
        <text x="335" y="130" textAnchor="end" className="fill-amber-700 dark:fill-amber-400 text-[10px] font-mono">Dno (snížit sazby)</text>
      </svg>
    </div>
  );
}
