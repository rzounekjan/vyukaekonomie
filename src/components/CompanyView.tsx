import { useState } from 'react';
import { ArrowUpRight, TrendingDown, TrendingUp } from 'lucide-react';
import { CompanyDecision, LegalForm, QuarterRecord, VirtualCompany } from '../types';
import { ASSETS } from '../data/assets';
import { formatCzk } from '../utils/storage';

interface CompanyViewProps {
  company: VirtualCompany;
  onExecuteQuarter: (decision: CompanyDecision) => QuarterRecord;
  onUpdateCompanyMeta: (meta: { name: string; legalForm: LegalForm; industry: string }) => void;
}

export function CompanyView({
  company,
  onExecuteQuarter,
  onUpdateCompanyMeta,
}: CompanyViewProps) {
  const [decision, setDecision] = useState<CompanyDecision>(company.lastDecision);
  const [editingMeta, setEditingMeta] = useState(false);
  const [nameInput, setNameInput] = useState(company.name);
  const [legalInput, setLegalInput] = useState<LegalForm>(company.legalForm);
  const [industryInput, setIndustryInput] = useState(company.industry);
  const [lastResult, setLastResult] = useState<QuarterRecord | null>(
    company.history[company.history.length - 1] || null,
  );

  const inventoryValue = company.inventory * 1150;
  const totalAssets =
    company.cash + company.fixedAssets + inventoryValue + company.bondsValue + company.stocksValue;
  const equity = totalAssets - company.loanDebt;
  const debtRatio = totalAssets > 0 ? Math.round((company.loanDebt / totalAssets) * 100) : 0;

  const estimatedWageCost = Math.round(decision.employees * decision.avgGrossWage * 1.338);
  const maxProduction = decision.employees * 65;

  const handleCloseQuarter = () => {
    const record = onExecuteQuarter(decision);
    setLastResult(record);
    setDecision((prev) => ({
      ...prev,
      loanChange: 0,
    }));
  };

  const handleSaveMeta = () => {
    onUpdateCompanyMeta({
      name: nameInput.trim() || company.name,
      legalForm: legalInput,
      industry: industryInput.trim() || company.industry,
    });
    setEditingMeta(false);
  };

  // Build SVG profit/revenue bars
  const history = company.history.slice(-8);
  const maxRev = Math.max(100000, ...history.map((h) => Math.max(h.revenue, Math.abs(h.netProfit))));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="relative h-44 sm:h-52 bg-gradient-to-br from-slate-700 to-slate-900">
          <img
            src={ASSETS.companyOffice}
            alt="Moderní kancelář virtuální firmy s výhledem na Prahu"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-4 sm:p-6 flex flex-col justify-end">
            <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                <div className="text-xs text-slate-300">
                  {company.legalForm} · {company.industry} · Čtvrtletí Q{company.quarter}
                </div>
                <h1 className="text-xl sm:text-3xl font-bold text-white mt-0.5 break-words">
                  {company.name}
                </h1>
              </div>
              <button
                onClick={() => setEditingMeta((e) => !e)}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                {editingMeta ? 'Zavřít úpravy' : 'Upravit údaje firmy'}
              </button>
            </div>
          </div>
        </div>

        {editingMeta && (
          <div className="p-5 border-t border-slate-200 dark:border-slate-800 grid sm:grid-cols-4 gap-3 items-end">
            <label className="block text-xs">
              <span className="text-slate-600 dark:text-slate-400">Název společnosti</span>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="block text-xs">
              <span className="text-slate-600 dark:text-slate-400">Právní forma</span>
              <select
                value={legalInput}
                onChange={(e) => setLegalInput(e.target.value as LegalForm)}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="OSVČ">OSVČ (živnostník)</option>
                <option value="s.r.o.">s.r.o.</option>
                <option value="a.s.">a.s.</option>
              </select>
            </label>
            <label className="block text-xs">
              <span className="text-slate-600 dark:text-slate-400">Obor podnikání</span>
              <input
                type="text"
                value={industryInput}
                onChange={(e) => setIndustryInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </label>
            <button
              onClick={handleSaveMeta}
              className="py-2 px-4 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
            >
              Uložit změny
            </button>
          </div>
        )}
      </section>

      {/* Macro & Balance KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Hotovost</div>
          <div className={`text-base sm:text-xl font-bold font-mono tabular-nums mt-0.5 break-words ${company.cash < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-slate-100'}`}>
            {formatCzk(company.cash)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Sklad: {company.inventory} ks
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Vlastní kapitál</div>
          <div className="text-base sm:text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5 break-words">
            {formatCzk(equity)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono tabular-nums break-words">
            Aktiva: {formatCzk(totalAssets)}
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Dluhopisy a akcie</div>
          <div className="text-base sm:text-xl font-bold font-mono tabular-nums text-sky-700 dark:text-sky-400 mt-0.5 break-words">
            {formatCzk(company.bondsValue + company.stocksValue)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono tabular-nums break-words">
            Úvěry: {formatCzk(company.loanDebt)} ({debtRatio} %)
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Makroekonomika ČR</div>
          <div className="text-base sm:text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5 break-words">
            Repo {company.baseRateCnb.toFixed(2)} %
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono tabular-nums break-words">
            Inflace {company.inflationRate.toFixed(1)} % · Reputace {company.reputation} %
          </div>
        </div>
      </div>

      {/* Main Split: Decisions vs Results */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Rozhodnutí pro čtvrtletí Q{company.quarter}
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Kapacita týmu: max {maxProduction} ks
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Prodejní cena / ks</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatCzk(decision.unitPrice)}</span>
              </div>
              <input
                type="range"
                min={1800}
                max={4500}
                step={50}
                value={decision.unitPrice}
                onChange={(e) => setDecision({ ...decision, unitPrice: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Plán výroby (ks)</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{decision.productionVolume} ks</span>
              </div>
              <input
                type="range"
                min={60}
                max={Math.max(120, maxProduction)}
                step={10}
                value={Math.min(decision.productionVolume, Math.max(120, maxProduction))}
                onChange={(e) => setDecision({ ...decision, productionVolume: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Počet zaměstnanců</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{decision.employees} osob</span>
              </div>
              <input
                type="range"
                min={2}
                max={14}
                value={decision.employees}
                onChange={(e) => setDecision({ ...decision, employees: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Hrubá mzda / osoba</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatCzk(decision.avgGrossWage)}</span>
              </div>
              <input
                type="range"
                min={26000}
                max={70000}
                step={1000}
                value={decision.avgGrossWage}
                onChange={(e) => setDecision({ ...decision, avgGrossWage: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                Celkový mzdový náklad (× 1,338): {formatCzk(estimatedWageCost)}
              </span>
            </label>

            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Marketing a reklama</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatCzk(decision.marketingBudget)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={180000}
                step={5000}
                value={decision.marketingBudget}
                onChange={(e) => setDecision({ ...decision, marketingBudget: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Změna bankovního úvěru</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                  {decision.loanChange > 0 ? `+${formatCzk(decision.loanChange)}` : formatCzk(decision.loanChange)}
                </span>
              </div>
              <input
                type="range"
                min={-Math.min(200000, company.loanDebt)}
                max={400000}
                step={50000}
                value={decision.loanChange}
                onChange={(e) => setDecision({ ...decision, loanChange: Number(e.target.value) })}
                className="w-full accent-amber-600"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                Úrok úvěru: {(company.baseRateCnb + 2.5).toFixed(2)} % p.a.
              </span>
            </label>

            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Státní dluhopisy ČR</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatCzk(decision.bondsAllocation)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={600000}
                step={25000}
                value={decision.bondsAllocation}
                onChange={(e) => setDecision({ ...decision, bondsAllocation: Number(e.target.value) })}
                className="w-full accent-emerald-600"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Akcie a ETF (vyšší riziko)</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatCzk(decision.stocksAllocation)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={600000}
                step={25000}
                value={decision.stocksAllocation}
                onChange={(e) => setDecision({ ...decision, stocksAllocation: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Daň z příjmu PO se automaticky účtuje sazbou 21 %.
            </span>
            <button
              onClick={handleCloseQuarter}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Uzavřít čtvrtletí Q{company.quarter}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Latest P&L + Chart */}
        <div className="lg:col-span-5 min-w-0 space-y-6">
          {lastResult && (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Výsledovka za Q{lastResult.quarter} · {lastResult.eventTitle}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {lastResult.eventDescription}
                </p>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                <div className="py-1.5 flex justify-between gap-2">
                  <span className="min-w-0 text-slate-600 dark:text-slate-400">Tržby ({lastResult.unitsSold} ks)</span>
                  <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-emerald-700 dark:text-emerald-400">+{formatCzk(lastResult.revenue)}</span>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <span className="min-w-0 text-slate-600 dark:text-slate-400">Variabilní náklady</span>
                  <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-slate-700 dark:text-slate-300">−{formatCzk(lastResult.variableCosts)}</span>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <span className="min-w-0 text-slate-600 dark:text-slate-400">Fixní náklady a odpisy</span>
                  <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-slate-700 dark:text-slate-300">−{formatCzk(lastResult.fixedCosts)}</span>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <span className="min-w-0 text-slate-600 dark:text-slate-400">Mzdové náklady (× 1,338)</span>
                  <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-slate-700 dark:text-slate-300">−{formatCzk(lastResult.wageCosts)}</span>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <span className="min-w-0 text-slate-600 dark:text-slate-400">Marketing a úroky</span>
                  <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-slate-700 dark:text-slate-300">−{formatCzk(lastResult.marketingCosts + lastResult.interestPaid)}</span>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <span className="min-w-0 text-slate-600 dark:text-slate-400">Výnos z investic</span>
                  <span className={`shrink-0 whitespace-nowrap font-mono tabular-nums ${lastResult.investmentReturn >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                    {lastResult.investmentReturn >= 0 ? '+' : ''}{formatCzk(lastResult.investmentReturn)}
                  </span>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <span className="min-w-0 text-slate-600 dark:text-slate-400">Daň z příjmu PO (21 %)</span>
                  <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-slate-700 dark:text-slate-300">−{formatCzk(lastResult.taxPaid)}</span>
                </div>
                <div className="pt-2.5 flex justify-between gap-2 font-bold text-base">
                  <span className="min-w-0 text-slate-900 dark:text-slate-50">Čistý zisk</span>
                  <span
                    className={`shrink-0 whitespace-nowrap font-mono tabular-nums inline-flex items-center gap-1 ${
                      lastResult.netProfit >= 0
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {lastResult.netProfit >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {formatCzk(lastResult.netProfit)}
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* Revenue history chart */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Vývoj tržeb a zisku
            </h3>
            <div className="flex items-end gap-1.5 sm:gap-3 h-36 pt-2 min-w-0">
              {history.map((h) => {
                const revH = Math.max(8, Math.round((h.revenue / maxRev) * 100));
                const profH = Math.max(4, Math.round((Math.abs(h.netProfit) / maxRev) * 100));
                return (
                  <div key={h.quarter} className="flex-1 min-w-0 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 flex-1">
                      <div
                        className="w-2 sm:w-3 bg-sky-600/80 dark:bg-sky-500/80 rounded-t-sm"
                        style={{ height: `${revH}%` }}
                        title={`Tržby Q${h.quarter}: ${formatCzk(h.revenue)}`}
                      />
                      <div
                        className={`w-2 sm:w-3 rounded-t-sm ${h.netProfit >= 0 ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-red-600 dark:bg-red-500'}`}
                        style={{ height: `${profH}%` }}
                        title={`Zisk Q${h.quarter}: ${formatCzk(h.netProfit)}`}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Q{h.quarter}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-sky-600 rounded-sm inline-block" /> Tržby
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-emerald-600 rounded-sm inline-block" /> Zisk
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
