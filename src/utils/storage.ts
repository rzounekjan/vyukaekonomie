import {
  AppState,
  CompanyDecision,
  DailyChallenge,
  LessonAttempt,
  QuarterRecord,
  VirtualCompany,
} from '../types';
import { ALL_LESSONS } from '../data/curriculum';

export const STORAGE_KEY = 'ekonakademie_state_v1';
export const THEME_KEY = 'ekonakademie_theme';

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function formatCzk(amount: number): string {
  return `${Math.round(amount).toLocaleString('cs-CZ')} Kč`;
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function formatHoursMinutes(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h === 0) return `${m} min`;
  return `${h} h ${m} min`;
}

export function calculateGrade(percent: number): 1 | 2 | 3 | 4 | 5 {
  if (percent >= 90) return 1;
  if (percent >= 78) return 2;
  if (percent >= 64) return 3;
  if (percent >= 50) return 4;
  return 5;
}

export function getGradeLabel(grade: 1 | 2 | 3 | 4 | 5): string {
  const map: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: 'Výborný',
    2: 'Chvalitebný',
    3: 'Dobrý',
    4: 'Dostatečný',
    5: 'Nedostatečný',
  };
  return map[grade];
}

export interface LevelInfo {
  level: number;
  title: string;
  currentXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

const LEVEL_TITLES = [
  'Začínající učeň',
  'Ekonomický elév',
  'Obchodní příručí',
  'Mladý účetní',
  'Juniorní analytik',
  'Daňový praktikant',
  'Finanční poradce',
  'Provozní manažer',
  'Ekonomický analytik',
  'Controller',
  'Investiční stratég',
  'Finanční ředitel (CFO)',
  'Jednatel',
  'Člen představenstva',
  'Bankovní rada',
  'Guvernér ekonomie',
];

export function getLevelInfo(xp: number): LevelInfo {
  const step = 300;
  const level = Math.max(1, Math.floor(xp / step) + 1);
  const currentXp = xp % step;
  const progressPercent = Math.min(100, Math.round((currentXp / step) * 100));
  const title = LEVEL_TITLES[Math.min(LEVEL_TITLES.length - 1, level - 1)];
  return {
    level,
    title,
    currentXp,
    nextLevelXp: step,
    progressPercent,
  };
}

export function createDailyChallenges(dateKey: string): DailyChallenge[] {
  return [
    {
      id: `dc-quiz-${dateKey}`,
      date: dateKey,
      title: 'Kvízová rozcvička',
      description: 'Odpověz správně nebo projdi alespoň 4 kvízové otázky v učebně.',
      target: 4,
      progress: 0,
      rewardXp: 80,
      rewardCoins: 150,
      claimed: false,
      type: 'quiz',
    },
    {
      id: `dc-open-${dateKey}`,
      date: dateKey,
      title: 'Vlastní výpočet s AI učitelem',
      description: 'Napiš a nech AI učitelem vyhodnotit 1 otevřenou úlohu vlastními slovy.',
      target: 1,
      progress: 0,
      rewardXp: 120,
      rewardCoins: 250,
      claimed: false,
      type: 'open_task',
    },
    {
      id: `dc-company-${dateKey}`,
      date: dateKey,
      title: 'Manažerské rozhodnutí',
      description: 'Uzavři 1 čtvrtletí ve své virtuální firmě a vyhodnoť zisk.',
      target: 1,
      progress: 0,
      rewardXp: 90,
      rewardCoins: 200,
      claimed: false,
      type: 'company_quarter',
    },
  ];
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  conditionLabel: string;
}

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'first-lesson',
    name: 'První hodina',
    description: 'Dokonči svou první vyhodnocenou výukovou hodinu.',
    conditionLabel: '1 hodina',
  },
  {
    id: 'grade-one',
    name: 'Jedničkář',
    description: 'Získej v hodině známku 1 (Výborný, ≥ 90 %).',
    conditionLabel: 'Známka 1',
  },
  {
    id: 'ai-solver',
    name: 'Argumentace a výpočet',
    description: 'Nech si AI učitelem vyhodnotit vlastní písemnou odpověď.',
    conditionLabel: '1 AI kontrola',
  },
  {
    id: 'three-mastered',
    name: 'Solidní základy',
    description: 'Zvládni alespoň 3 lekce na mistrovské úrovni (≥ 80 %).',
    conditionLabel: '3 lekce',
  },
  {
    id: 'profitable-ceo',
    name: 'Ziskový podnikatel',
    description: 'Dosáhni se svou virtuální firmou ziskového čtvrtletí.',
    conditionLabel: 'Čistý zisk > 0',
  },
  {
    id: 'investor',
    name: 'Rozvážný investor',
    description: 'Alokuj firemní rezervu do dluhopisů nebo akcií/ETF.',
    conditionLabel: 'Portfolio > 0',
  },
];

export function createInitialCompany(): VirtualCompany {
  return {
    name: 'Vltava Tech s.r.o.',
    legalForm: 's.r.o.',
    industry: 'Výroba chytrých kancelářských doplňků',
    quarter: 1,
    cash: 650000,
    fixedAssets: 420000,
    inventory: 45,
    loanDebt: 200000,
    bondsValue: 100000,
    stocksValue: 50000,
    baseRateCnb: 4.0,
    inflationRate: 2.4,
    marketDemandIndex: 1.0,
    reputation: 68,
    lastDecision: {
      unitPrice: 2900,
      productionVolume: 180,
      employees: 4,
      avgGrossWage: 38000,
      marketingBudget: 55000,
      loanChange: 0,
      bondsAllocation: 100000,
      stocksAllocation: 50000,
    },
    history: [
      {
        quarter: 0,
        revenue: 478500,
        variableCosts: 204000,
        fixedCosts: 72000,
        wageCosts: 152000,
        marketingCosts: 40000,
        interestPaid: 3250,
        investmentReturn: 2100,
        taxPaid: 1964,
        netProfit: 7386,
        cashAfter: 650000,
        equityAfter: 1020000,
        unitsSold: 165,
        unitPrice: 2900,
        eventTitle: 'Zahájení činnosti',
        eventDescription: 'Společnost vstoupila na trh se základním kapitálem a stabilní poptávkou.',
      },
    ],
  };
}

export function createInitialState(): AppState {
  const today = getTodayKey();
  const savedTheme =
    typeof window !== 'undefined' && localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  return {
    profile: {
      name: 'Jan Novák',
      schoolClass: 'OA 3.A',
      planMode: '6m',
      targetExam: 'Maturita z ekonomie',
      bakalariUrl: '',
      bakalariNote: '',
    },
    theme: savedTheme,
    xp: 120,
    coins: 450,
    streakDays: 1,
    lastActiveDate: today,
    totalStudySeconds: 0,
    totalQuizCorrect: 0,
    totalQuizAnswered: 0,
    totalOpenEvaluated: 0,
    unlockedLessonIds: [ALL_LESSONS[0].id],
    lessonProgress: {},
    sessionHistory: [],
    pendingWeakTopics: [],
    badges: [],
    dailyChallenges: createDailyChallenges(today),
    dailyDate: today,
    dailyQuizAnswered: 0,
    dailyStudySeconds: 0,
    dailyOpenEvaluated: 0,
    dailyQuarterClosed: 0,
    company: createInitialCompany(),
    activeSession: null,
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = createInitialState();
    const today = getTodayKey();
    const merged: AppState = {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      company: {
        ...base.company,
        ...(parsed.company || {}),
        lastDecision: {
          ...base.company.lastDecision,
          ...(parsed.company?.lastDecision || {}),
        },
        history: Array.isArray(parsed.company?.history)
          ? parsed.company!.history
          : base.company.history,
      },
      unlockedLessonIds:
        Array.isArray(parsed.unlockedLessonIds) && parsed.unlockedLessonIds.length > 0
          ? parsed.unlockedLessonIds
          : base.unlockedLessonIds,
      lessonProgress: parsed.lessonProgress || {},
      sessionHistory: Array.isArray(parsed.sessionHistory) ? parsed.sessionHistory : [],
      pendingWeakTopics: Array.isArray(parsed.pendingWeakTopics) ? parsed.pendingWeakTopics : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
    };

    if (merged.dailyDate !== today) {
      merged.dailyDate = today;
      merged.dailyChallenges = createDailyChallenges(today);
      merged.dailyQuizAnswered = 0;
      merged.dailyStudySeconds = 0;
      merged.dailyOpenEvaluated = 0;
      merged.dailyQuarterClosed = 0;
      // Update streak if active yesterday
      const last = new Date(merged.lastActiveDate);
      const now = new Date(today);
      const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        merged.streakDays += 1;
      } else if (diffDays > 1) {
        merged.streakDays = 1;
      }
      merged.lastActiveDate = today;
    }

    return merged;
  } catch {
    return createInitialState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(THEME_KEY, state.theme);
  } catch {
    // Ignore storage quota errors gracefully
  }
}

const MACRO_EVENTS = [
  {
    title: 'Stabilní poptávka na trhu',
    description: 'Spotřebitelská důvěra v ČR mírně roste, sazba ČNB zůstává beze změny.',
    demandMult: 1.04,
    cnbDelta: 0,
    inflDelta: 0.1,
    stockRet: 0.025,
  },
  {
    title: 'ČNB snížila 2T repo sazbu',
    description: 'Levnější úvěry podpořily investice firem i zájem zákazníků o nákupy.',
    demandMult: 1.12,
    cnbDelta: -0.25,
    inflDelta: 0.3,
    stockRet: 0.055,
  },
  {
    title: 'Mírné inflační tlaky',
    description: 'Ceny vstupů vzrostly a ČNB ponechala úrokové sazby zvýšené.',
    demandMult: 0.94,
    cnbDelta: 0.25,
    inflDelta: 0.6,
    stockRet: -0.02,
  },
  {
    title: 'Úspěšná kampaň konkurence',
    description: 'Nový hráč vstoupil na trh se slevami — rozhoduje kvalita a marketing.',
    demandMult: 0.92,
    cnbDelta: 0,
    inflDelta: -0.1,
    stockRet: 0.015,
  },
  {
    title: 'Silné exportní čtvrtletí',
    description: 'Oživení průmyslu v eurozóně zvýšilo poptávku po českých výrobcích.',
    demandMult: 1.15,
    cnbDelta: 0,
    inflDelta: 0.2,
    stockRet: 0.048,
  },
];

export function simulateCompanyQuarter(
  company: VirtualCompany,
  decision: CompanyDecision,
): { updated: VirtualCompany; record: QuarterRecord } {
  const event = MACRO_EVENTS[company.quarter % MACRO_EVENTS.length];
  const nextCnb = Math.max(1.5, Math.min(8.5, Number((company.baseRateCnb + event.cnbDelta).toFixed(2))));
  const nextInflation = Math.max(0.5, Math.min(12, Number((company.inflationRate + event.inflDelta).toFixed(1))));

  // Adjust loan and investments
  const newLoanDebt = Math.max(0, company.loanDebt + decision.loanChange);
  const cashAfterLoan = company.cash + decision.loanChange;

  // Portfolio reallocations from cash
  const deltaBonds = decision.bondsAllocation - company.bondsValue;
  const deltaStocks = decision.stocksAllocation - company.stocksValue;
  const totalOutflowToInvestments = deltaBonds + deltaStocks;
  const cashAvailable = cashAfterLoan - totalOutflowToInvestments;

  // Production capacity & demand
  const maxProductionByTeam = decision.employees * 65;
  const actualProduced = Math.min(decision.productionVolume, Math.max(50, maxProductionByTeam));
  const totalSupply = company.inventory + actualProduced;

  // Price elasticity around 2 900 Kč baseline
  const priceFactor = Math.max(0.35, Math.pow(2900 / Math.max(1000, decision.unitPrice), 1.35));
  const marketingBoost = 1 + Math.min(0.45, Math.sqrt(decision.marketingBudget / 120000) * 0.35);
  const reputationBoost = 0.85 + (company.reputation / 100) * 0.35;
  const rawDemand = Math.round(165 * priceFactor * marketingBoost * reputationBoost * event.demandMult);
  const unitsSold = Math.min(totalSupply, Math.max(10, rawDemand));
  const endingInventory = Math.max(0, totalSupply - unitsSold);

  // Financial P&L for the quarter (1/4 year)
  const revenue = unitsSold * decision.unitPrice;
  const unitVarCost = Math.round(1150 * (1 + nextInflation / 200));
  const variableCosts = actualProduced * unitVarCost;
  const fixedCosts = Math.round(68000 + company.fixedAssets * 0.025); // includes rent + depreciation
  // Czech employer wage cost = gross wage × 1.338 (per month, scaled for 1 simplified operating cycle ≈ 1 month eq. for clarity)
  const wageCosts = Math.round(decision.employees * decision.avgGrossWage * 1.338);
  const marketingCosts = decision.marketingBudget;

  // Quarterly loan interest = debt × (CNB + 2.5% margin) / 4
  const annualLoanRate = (nextCnb + 2.5) / 100;
  const interestPaid = Math.round((newLoanDebt * annualLoanRate) / 4);

  // Investment returns
  const bondReturn = Math.round(decision.bondsAllocation * ((nextCnb + 0.5) / 100 / 4));
  const stockReturn = Math.round(decision.stocksAllocation * event.stockRet);
  const investmentReturn = bondReturn + stockReturn;

  const profitBeforeTax =
    revenue - variableCosts - fixedCosts - wageCosts - marketingCosts - interestPaid + investmentReturn;
  // Czech DPPO 21 %
  const taxPaid = profitBeforeTax > 0 ? Math.round(profitBeforeTax * 0.21) : 0;
  const netProfit = profitBeforeTax - taxPaid;

  const newBondsValue = Math.max(0, decision.bondsAllocation + bondReturn);
  const newStocksValue = Math.max(0, decision.stocksAllocation + stockReturn);
  const cashOperatingDelta =
    revenue - variableCosts - fixedCosts - wageCosts - marketingCosts - interestPaid - taxPaid;
  const cashAfter = Math.round(cashAvailable + cashOperatingDelta);
  const newFixedAssets = Math.max(150000, Math.round(company.fixedAssets * 0.985));
  const equityAfter = Math.round(
    cashAfter + newFixedAssets + endingInventory * unitVarCost + newBondsValue + newStocksValue - newLoanDebt,
  );

  // Reputation moves based on fair pricing, wages & marketing
  const repDelta =
    (decision.unitPrice <= 3100 ? 2 : -2) +
    (decision.avgGrossWage >= 38000 ? 2 : -1) +
    (decision.marketingBudget >= 45000 ? 2 : 0);
  const nextReputation = Math.max(25, Math.min(100, company.reputation + repDelta));

  const record: QuarterRecord = {
    quarter: company.quarter,
    revenue,
    variableCosts,
    fixedCosts,
    wageCosts,
    marketingCosts,
    interestPaid,
    investmentReturn,
    taxPaid,
    netProfit,
    cashAfter,
    equityAfter,
    unitsSold,
    unitPrice: decision.unitPrice,
    eventTitle: event.title,
    eventDescription: event.description,
  };

  const updated: VirtualCompany = {
    ...company,
    quarter: company.quarter + 1,
    cash: cashAfter,
    fixedAssets: newFixedAssets,
    inventory: endingInventory,
    loanDebt: newLoanDebt,
    bondsValue: newBondsValue,
    stocksValue: newStocksValue,
    baseRateCnb: nextCnb,
    inflationRate: nextInflation,
    marketDemandIndex: Number(event.demandMult.toFixed(2)),
    reputation: nextReputation,
    lastDecision: decision,
    history: [...company.history.slice(-11), record],
  };

  return { updated, record };
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  schoolClass: string;
  xp: number;
  masteredLessons: number;
  avgGrade: number;
  isCurrentUser: boolean;
}

export function buildLeaderboard(state: AppState): LeaderboardEntry[] {
  const masteredCount = Object.values(state.lessonProgress).filter((p) => p.mastered).length;
  const avgGrade =
    state.sessionHistory.length > 0
      ? Number(
          (
            state.sessionHistory.reduce((acc, s) => acc + s.grade, 0) / state.sessionHistory.length
          ).toFixed(2),
        )
      : 0;

  const peers: LeaderboardEntry[] = [
    {
      id: 'peer-1',
      name: 'Klára Procházková',
      schoolClass: 'OA 4.B',
      xp: 2480,
      masteredLessons: 11,
      avgGrade: 1.25,
      isCurrentUser: false,
    },
    {
      id: 'peer-2',
      name: 'Tomáš Dvořák',
      schoolClass: 'VOŠ 2.E',
      xp: 1920,
      masteredLessons: 8,
      avgGrade: 1.5,
      isCurrentUser: false,
    },
    {
      id: 'peer-3',
      name: 'Eliška Veselá',
      schoolClass: 'OA 3.A',
      xp: 1340,
      masteredLessons: 6,
      avgGrade: 1.67,
      isCurrentUser: false,
    },
    {
      id: 'peer-4',
      name: 'Jakub Svoboda',
      schoolClass: 'OA 3.B',
      xp: 890,
      masteredLessons: 4,
      avgGrade: 2.0,
      isCurrentUser: false,
    },
    {
      id: 'peer-5',
      name: 'Tereza Kučerová',
      schoolClass: 'OA 2.A',
      xp: 410,
      masteredLessons: 2,
      avgGrade: 2.25,
      isCurrentUser: false,
    },
  ];

  const me: LeaderboardEntry = {
    id: 'current-user',
    name: state.profile.name,
    schoolClass: state.profile.schoolClass,
    xp: state.xp,
    masteredLessons: masteredCount,
    avgGrade,
    isCurrentUser: true,
  };

  return [...peers, me].sort((a, b) => b.xp - a.xp);
}

export function exportGradesCsv(state: AppState): void {
  const header = ['Datum', 'Lekce', 'Kvíz', 'Otevřená úloha AI (%)', 'Celkově (%)', 'Známka (1-5)', 'Zvládnuto', 'Doba (min)'];
  const rows = state.sessionHistory.map((h: LessonAttempt) => [
    new Date(h.date).toLocaleDateString('cs-CZ'),
    `"${h.lessonTitle.replace(/"/g, '""')}"`,
    `${h.quizCorrect}/${h.quizTotal}`,
    h.openTaskScore !== null ? String(h.openTaskScore) : '-',
    String(h.overallPercent),
    String(h.grade),
    h.mastered ? 'Ano' : 'Opakovat',
    String(Math.round(h.durationSeconds / 60)),
  ]);
  const csv = [header.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ekonakademie-znamky-${getTodayKey()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportProfileJson(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ekonakademie-zaloha-${getTodayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
