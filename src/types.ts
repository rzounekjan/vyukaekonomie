export type ViewId =
  | 'dashboard'
  | 'classroom'
  | 'curriculum'
  | 'company'
  | 'leaderboard'
  | 'profile';

export type ThemeMode = 'light' | 'dark';

export type StudyPlanMode = '6m' | '12m';

export type DiagramType =
  | 'supply-demand'
  | 'break-even'
  | 'business-cycle'
  | 'balance-sheet'
  | 'gdp-components'
  | 'compound-interest'
  | 'none';

export interface TheorySection {
  heading: string;
  content: string;
  keyFormula?: string;
  czechExample?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
  difficulty: 'zakladni' | 'stredni' | 'narocna';
}

export interface OpenTask {
  id: string;
  prompt: string;
  hint: string;
  modelSolution: string;
  rubric: string;
  topicTag: string;
}

export interface Lesson {
  id: string;
  order: number;
  moduleId: string;
  title: string;
  subtitle: string;
  textbookRef: string;
  estimatedMinutes: number;
  plan6mDayRange: string;
  plan12mDayRange: string;
  summary: string;
  teacherOpening: string;
  diagramType: DiagramType;
  sections: TheorySection[];
  quizQuestions: QuizQuestion[];
  openTask: OpenTask;
}

export interface CurriculumModule {
  id: string;
  order: number;
  title: string;
  description: string;
  month6m: string;
  month12m: string;
  lessons: Lesson[];
}

export interface AIEvaluation {
  score: number;
  verdict: 'Výborně' | 'Částečně správně' | 'K dopracování';
  feedback: string;
  calculationCheck: string;
  mistakes: string[];
  followUpTip: string;
}

export interface ChatMessage {
  id: string;
  role: 'teacher' | 'student';
  text: string;
  timestamp: string;
}

export interface LessonAttempt {
  id: string;
  lessonId: string;
  lessonTitle: string;
  date: string;
  durationSeconds: number;
  quizCorrect: number;
  quizTotal: number;
  openTaskScore: number | null;
  overallPercent: number;
  grade: 1 | 2 | 3 | 4 | 5;
  mastered: boolean;
  xpEarned: number;
  coinsEarned: number;
  weakTopics: string[];
  aiFeedbackSummary?: string;
}

export interface LessonProgress {
  lessonId: string;
  attempts: number;
  bestScore: number;
  lastScore: number;
  lastGrade: 1 | 2 | 3 | 4 | 5 | null;
  mastered: boolean;
  lastStudiedAt: string;
  weakTopics: string[];
}

export interface ActiveLessonSession {
  lessonId: string;
  phase: 'intro' | 'theory' | 'quiz' | 'open' | 'summary';
  remainingSeconds: number;
  isRunning: boolean;
  startedAt: string;
  elapsedSeconds: number;
  theoryStepIndex: number;
  quizIndex: number;
  quizAnswers: Record<string, number>;
  customQuestions: QuizQuestion[];
  openAnswerText: string;
  openEvaluation: AIEvaluation | null;
  chatMessages: ChatMessage[];
  lastAttempt?: LessonAttempt;
  reviewAcknowledged: boolean;
}

export type LegalForm = 'OSVČ' | 's.r.o.' | 'a.s.';

export interface QuarterRecord {
  quarter: number;
  revenue: number;
  variableCosts: number;
  fixedCosts: number;
  wageCosts: number;
  marketingCosts: number;
  interestPaid: number;
  investmentReturn: number;
  taxPaid: number;
  netProfit: number;
  cashAfter: number;
  equityAfter: number;
  unitsSold: number;
  unitPrice: number;
  eventTitle: string;
  eventDescription: string;
}

export interface CompanyDecision {
  unitPrice: number;
  productionVolume: number;
  employees: number;
  avgGrossWage: number;
  marketingBudget: number;
  loanChange: number;
  bondsAllocation: number;
  stocksAllocation: number;
}

export interface VirtualCompany {
  name: string;
  legalForm: LegalForm;
  industry: string;
  quarter: number;
  cash: number;
  fixedAssets: number;
  inventory: number;
  loanDebt: number;
  bondsValue: number;
  stocksValue: number;
  baseRateCnb: number;
  inflationRate: number;
  marketDemandIndex: number;
  reputation: number;
  lastDecision: CompanyDecision;
  history: QuarterRecord[];
}

export interface DailyChallenge {
  id: string;
  date: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  rewardXp: number;
  rewardCoins: number;
  claimed: boolean;
  type: 'quiz' | 'study_minutes' | 'company_quarter' | 'open_task';
}

export interface StudentProfile {
  name: string;
  schoolClass: string;
  planMode: StudyPlanMode;
  targetExam: 'Maturita z ekonomie' | 'Absolutorium VOŠ' | 'Přijímací zkoušky na VŠE';
  bakalariUrl: string;
  bakalariNote: string;
}

export interface AppState {
  profile: StudentProfile;
  theme: ThemeMode;
  xp: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string;
  totalStudySeconds: number;
  totalQuizCorrect: number;
  totalQuizAnswered: number;
  totalOpenEvaluated: number;
  unlockedLessonIds: string[];
  lessonProgress: Record<string, LessonProgress>;
  sessionHistory: LessonAttempt[];
  pendingWeakTopics: string[];
  badges: string[];
  dailyChallenges: DailyChallenge[];
  dailyDate: string;
  dailyQuizAnswered: number;
  dailyStudySeconds: number;
  dailyOpenEvaluated: number;
  dailyQuarterClosed: number;
  company: VirtualCompany;
  activeSession: ActiveLessonSession | null;
}
