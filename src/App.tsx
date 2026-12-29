import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Building2,
  GraduationCap,
  LayoutDashboard,
  Moon,
  Sun,
  Trophy,
  User,
} from 'lucide-react';
import {
  ActiveLessonSession,
  AIEvaluation,
  AppState,
  CompanyDecision,
  LegalForm,
  Lesson,
  LessonAttempt,
  QuarterRecord,
  StudentProfile,
  StudyPlanMode,
  ThemeMode,
  ViewId,
} from './types';
import { ALL_LESSONS, getLessonById, getNextLesson } from './data/curriculum';
import {
  calculateGrade,
  createInitialState,
  formatDuration,
  getLevelInfo,
  loadState,
  saveState,
  simulateCompanyQuarter,
} from './utils/storage';
import { DashboardView } from './components/DashboardView';
import { ClassroomView } from './components/ClassroomView';
import { CurriculumView } from './components/CurriculumView';
import { CompanyView } from './components/CompanyView';
import { LeaderboardView } from './components/LeaderboardView';
import { ProfileView } from './components/ProfileView';

const NAV_ITEMS: { id: ViewId; label: string; shortLabel: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Přehled', shortLabel: 'Přehled', icon: LayoutDashboard },
  { id: 'classroom', label: 'Učebna (60 min)', shortLabel: 'Učebna', icon: GraduationCap },
  { id: 'curriculum', label: 'Osnovy a plán', shortLabel: 'Osnovy', icon: BookOpen },
  { id: 'company', label: 'Moje firma', shortLabel: 'Firma', icon: Building2 },
  { id: 'leaderboard', label: 'Žebříček a výzvy', shortLabel: 'Žebříček', icon: Trophy },
  { id: 'profile', label: 'Profil a Bakaláři', shortLabel: 'Profil', icon: User },
];

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [view, setView] = useState<ViewId>('dashboard');

  // Persist state to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const finishSessionRef = useRef<() => LessonAttempt | null>(() => null);

  const finalizeSessionState = useCallback((prev: AppState): { nextState: AppState; attempt: LessonAttempt } | null => {
    const session = prev.activeSession;
    if (!session || session.phase === 'summary') return null;

    const lesson = getLessonById(session.lessonId) || ALL_LESSONS[0];
    const allQuestions = [...lesson.quizQuestions, ...session.customQuestions];
    const quizTotal = allQuestions.length;
    const quizCorrect = allQuestions.filter((q) => session.quizAnswers[q.id] === q.correctIndex).length;
    const quizPercent = quizTotal > 0 ? Math.round((quizCorrect / quizTotal) * 100) : 0;

    const openTaskScore = session.openEvaluation ? session.openEvaluation.score : null;
    // 90% quiz weight if no open answer yet, otherwise 75% quiz + 25% AI open-ended solution
    const overallPercent =
      openTaskScore !== null ? Math.round(quizPercent * 0.7 + openTaskScore * 0.3) : quizPercent;
    const grade = calculateGrade(overallPercent);
    const mastered = overallPercent >= 80;

    // Gather weak topics from missed quiz questions + AI evaluation mistakes
    const missedTags = allQuestions
      .filter((q) => session.quizAnswers[q.id] !== q.correctIndex)
      .map((q) => q.topicTag);
    const aiMistakes = session.openEvaluation?.mistakes || [];
    const weakTopics = Array.from(new Set([...missedTags, ...aiMistakes])).slice(0, 5);

    const xpEarned = 60 + quizCorrect * 25 + (openTaskScore !== null ? Math.round(openTaskScore * 0.8) : 0) + (mastered ? 100 : 0);
    const coinsEarned = 80 + quizCorrect * 35 + (mastered ? 150 : 0);

    const attempt: LessonAttempt = {
      id: `att-${Date.now()}`,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      date: new Date().toISOString(),
      durationSeconds: Math.max(60, session.elapsedSeconds),
      quizCorrect,
      quizTotal,
      openTaskScore,
      overallPercent,
      grade,
      mastered,
      xpEarned,
      coinsEarned,
      weakTopics,
      aiFeedbackSummary: session.openEvaluation?.feedback,
    };

    const existingProgress = prev.lessonProgress[lesson.id];
    const nextUnlocked = new Set(prev.unlockedLessonIds);
    if (mastered) {
      const nextLes = getNextLesson(lesson.id);
      if (nextLes) nextUnlocked.add(nextLes.id);
    }

    const updatedProgress = {
      ...prev.lessonProgress,
      [lesson.id]: {
        lessonId: lesson.id,
        attempts: (existingProgress?.attempts || 0) + 1,
        bestScore: Math.max(existingProgress?.bestScore || 0, overallPercent),
        lastScore: overallPercent,
        lastGrade: grade,
        mastered: Boolean(existingProgress?.mastered || mastered),
        lastStudiedAt: attempt.date,
        weakTopics,
      },
    };

    const masteredCount = Object.values(updatedProgress).filter((p) => p.mastered).length;
    const nextBadges = new Set(prev.badges);
    nextBadges.add('first-lesson');
    if (grade === 1) nextBadges.add('grade-one');
    if (openTaskScore !== null) nextBadges.add('ai-solver');
    if (masteredCount >= 3) nextBadges.add('three-mastered');

    return {
      attempt,
      nextState: {
        ...prev,
        xp: prev.xp + xpEarned,
        coins: prev.coins + coinsEarned,
        unlockedLessonIds: Array.from(nextUnlocked),
        lessonProgress: updatedProgress,
        sessionHistory: [attempt, ...prev.sessionHistory].slice(0, 100),
        pendingWeakTopics: mastered ? weakTopics.slice(0, 2) : weakTopics,
        badges: Array.from(nextBadges),
        activeSession: {
          ...session,
          isRunning: false,
          phase: 'summary',
          lastAttempt: attempt,
        },
      },
    };
  }, []);

  const handleFinishSession = useCallback((): LessonAttempt => {
    let created: LessonAttempt | null = null;
    setState((prev) => {
      const res = finalizeSessionState(prev);
      if (!res) {
        created = prev.activeSession?.lastAttempt || null;
        return prev;
      }
      created = res.attempt;
      return res.nextState;
    });
    return (
      created || {
        id: 'empty',
        lessonId: ALL_LESSONS[0].id,
        lessonTitle: ALL_LESSONS[0].title,
        date: new Date().toISOString(),
        durationSeconds: 0,
        quizCorrect: 0,
        quizTotal: 0,
        openTaskScore: null,
        overallPercent: 0,
        grade: 5,
        mastered: false,
        xpEarned: 0,
        coinsEarned: 0,
        weakTopics: [],
      }
    );
  }, [finalizeSessionState]);

  finishSessionRef.current = handleFinishSession;

  // Real 60-minute countdown timer
  const isTimerRunning = Boolean(state.activeSession?.isRunning && state.activeSession?.phase !== 'summary');
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = window.setInterval(() => {
      setState((prev) => {
        if (!prev.activeSession || !prev.activeSession.isRunning || prev.activeSession.phase === 'summary') {
          return prev;
        }
        const nextRemaining = Math.max(0, prev.activeSession.remainingSeconds - 1);
        const nextElapsed = prev.activeSession.elapsedSeconds + 1;
        if (nextRemaining === 0) {
          const updatedBeforeFinish: AppState = {
            ...prev,
            totalStudySeconds: prev.totalStudySeconds + 1,
            dailyStudySeconds: prev.dailyStudySeconds + 1,
            activeSession: {
              ...prev.activeSession,
              remainingSeconds: 0,
              elapsedSeconds: nextElapsed,
              isRunning: false,
            },
          };
          const finished = finalizeSessionState(updatedBeforeFinish);
          return finished ? finished.nextState : updatedBeforeFinish;
        }
        return {
          ...prev,
          totalStudySeconds: prev.totalStudySeconds + 1,
          dailyStudySeconds: prev.dailyStudySeconds + 1,
          activeSession: {
            ...prev.activeSession,
            remainingSeconds: nextRemaining,
            elapsedSeconds: nextElapsed,
          },
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimerRunning, finalizeSessionState]);

  const nextLesson: Lesson = useMemo(() => {
    if (state.activeSession && state.activeSession.phase !== 'summary') {
      return getLessonById(state.activeSession.lessonId) || ALL_LESSONS[0];
    }
    const firstUnmastered = ALL_LESSONS.find((l) => !state.lessonProgress[l.id]?.mastered);
    return firstUnmastered || ALL_LESSONS[ALL_LESSONS.length - 1];
  }, [state.activeSession, state.lessonProgress]);

  const activeLesson: Lesson = useMemo(() => {
    if (state.activeSession) {
      return getLessonById(state.activeSession.lessonId) || nextLesson;
    }
    return nextLesson;
  }, [state.activeSession, nextLesson]);

  const startLesson = useCallback((lessonId: string) => {
    setState((prev) => {
      if (
        prev.activeSession &&
        prev.activeSession.lessonId === lessonId &&
        prev.activeSession.phase !== 'summary'
      ) {
        return {
          ...prev,
          activeSession: { ...prev.activeSession, isRunning: true },
        };
      }
      const newSession: ActiveLessonSession = {
        lessonId,
        phase: 'intro',
        remainingSeconds: 3600, // 60 minutes exact
        isRunning: true,
        startedAt: new Date().toISOString(),
        elapsedSeconds: 0,
        theoryStepIndex: 0,
        quizIndex: 0,
        quizAnswers: {},
        customQuestions: [],
        openAnswerText: '',
        openEvaluation: null,
        chatMessages: [],
        reviewAcknowledged: false,
      };
      return {
        ...prev,
        activeSession: newSession,
      };
    });
    setView('classroom');
  }, []);

  const handleUpdateSession = useCallback((updater: (prev: ActiveLessonSession) => ActiveLessonSession) => {
    setState((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: updater(prev.activeSession),
      };
    });
  }, []);

  const handleQuizAnswered = useCallback((isCorrect: boolean) => {
    setState((prev) => {
      const nextDailyQuiz = prev.dailyQuizAnswered + 1;
      return {
        ...prev,
        totalQuizAnswered: prev.totalQuizAnswered + 1,
        totalQuizCorrect: prev.totalQuizCorrect + (isCorrect ? 1 : 0),
        dailyQuizAnswered: nextDailyQuiz,
        xp: prev.xp + (isCorrect ? 15 : 5),
        dailyChallenges: prev.dailyChallenges.map((ch) =>
          ch.type === 'quiz' ? { ...ch, progress: Math.min(ch.target, ch.progress + 1) } : ch,
        ),
      };
    });
  }, []);

  const handleOpenEvaluated = useCallback((evaluation: AIEvaluation) => {
    setState((prev) => {
      const nextBadges = new Set(prev.badges);
      nextBadges.add('ai-solver');
      return {
        ...prev,
        totalOpenEvaluated: prev.totalOpenEvaluated + 1,
        dailyOpenEvaluated: prev.dailyOpenEvaluated + 1,
        xp: prev.xp + Math.round(evaluation.score * 0.5),
        badges: Array.from(nextBadges),
        dailyChallenges: prev.dailyChallenges.map((ch) =>
          ch.type === 'open_task' ? { ...ch, progress: Math.min(ch.target, ch.progress + 1) } : ch,
        ),
      };
    });
  }, []);

  const handleClaimChallenge = useCallback((challengeId: string) => {
    setState((prev) => {
      const ch = prev.dailyChallenges.find((c) => c.id === challengeId);
      if (!ch || ch.claimed || ch.progress < ch.target) return prev;
      return {
        ...prev,
        xp: prev.xp + ch.rewardXp,
        coins: prev.coins + ch.rewardCoins,
        dailyChallenges: prev.dailyChallenges.map((c) =>
          c.id === challengeId ? { ...c, claimed: true } : c,
        ),
      };
    });
  }, []);

  const handleExecuteQuarter = useCallback((decision: CompanyDecision): QuarterRecord => {
    let createdRecord: QuarterRecord | null = null;
    setState((prev) => {
      const { updated, record } = simulateCompanyQuarter(prev.company, decision);
      createdRecord = record;
      const nextBadges = new Set(prev.badges);
      if (record.netProfit > 0) nextBadges.add('profitable-ceo');
      if (decision.bondsAllocation + decision.stocksAllocation > 0) nextBadges.add('investor');

      return {
        ...prev,
        company: updated,
        xp: prev.xp + (record.netProfit > 0 ? 45 : 20),
        coins: prev.coins + (record.netProfit > 0 ? 80 : 25),
        dailyQuarterClosed: prev.dailyQuarterClosed + 1,
        badges: Array.from(nextBadges),
        dailyChallenges: prev.dailyChallenges.map((ch) =>
          ch.type === 'company_quarter' ? { ...ch, progress: Math.min(ch.target, ch.progress + 1) } : ch,
        ),
      };
    });
    return createdRecord!;
  }, []);

  const handleUpdateCompanyMeta = useCallback(
    (meta: { name: string; legalForm: LegalForm; industry: string }) => {
      setState((prev) => ({
        ...prev,
        company: {
          ...prev.company,
          ...meta,
        },
      }));
    },
    [],
  );

  const handleUpdateProfile = useCallback((patch: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...patch,
      },
    }));
  }, []);

  const handleChangePlanMode = useCallback((planMode: StudyPlanMode) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        planMode,
      },
    }));
  }, []);

  const handleSetTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const handleResetAll = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    setView('dashboard');
  }, []);

  const level = getLevelInfo(state.xp);
  const currentSessionRunning =
    state.activeSession && state.activeSession.phase !== 'summary' ? state.activeSession : null;

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30">
        <div className="h-14 px-5 flex items-center border-b border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setView('dashboard')}
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            EkonAkademie
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'classroom' && !state.activeSession) {
                    startLesson(nextLesson.id);
                    return;
                  }
                  setView(item.id);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="text-xs space-y-0.5">
            <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
              {state.profile.name}
            </div>
            <div className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              Úroveň {level.level} · {state.xp.toLocaleString('cs-CZ')} XP
            </div>
          </div>

          <button
            onClick={() => handleSetTheme(state.theme === 'dark' ? 'light' : 'dark')}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            {state.theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{state.theme === 'dark' ? 'Světlý režim' : 'Tmavý režim'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-60 flex flex-col min-h-screen min-w-0 w-full max-w-full">
        {/* Top Bar (3 zones max, <= 56px height) */}
        <header className="sticky top-0 z-20 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span
              className="lg:hidden text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              EkonAkademie
            </span>
            <span className="hidden lg:inline text-sm font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap truncate">
              {NAV_ITEMS.find((n) => n.id === view)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleSetTheme(state.theme === 'dark' ? 'light' : 'dark')}
              aria-label="Přepnout světlý nebo tmavý režim"
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer shrink-0"
            >
              {state.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                if (currentSessionRunning) {
                  setView('classroom');
                } else {
                  startLesson(nextLesson.id);
                }
              }}
              className="px-3 sm:px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer font-mono tabular-nums"
            >
              {currentSessionRunning
                ? `Hodina ${formatDuration(currentSessionRunning.remainingSeconds)}`
                : 'Učit (60 min)'}
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 w-full min-w-0 max-w-[1220px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 pb-20 lg:pb-10">
          {view === 'dashboard' && (
            <DashboardView
              state={state}
              nextLesson={nextLesson}
              onStartLesson={startLesson}
              onNavigate={setView}
              onClaimChallenge={handleClaimChallenge}
            />
          )}

          {view === 'classroom' && state.activeSession && (
            <ClassroomView
              lesson={activeLesson}
              session={state.activeSession}
              pendingWeakTopics={state.pendingWeakTopics}
              onUpdateSession={handleUpdateSession}
              onFinishSession={handleFinishSession}
              onStartNextLesson={startLesson}
              onQuizAnswered={handleQuizAnswered}
              onOpenEvaluated={handleOpenEvaluated}
            />
          )}

          {view === 'curriculum' && (
            <CurriculumView
              state={state}
              onStartLesson={startLesson}
              onChangePlanMode={handleChangePlanMode}
            />
          )}

          {view === 'company' && (
            <CompanyView
              company={state.company}
              onExecuteQuarter={handleExecuteQuarter}
              onUpdateCompanyMeta={handleUpdateCompanyMeta}
            />
          )}

          {view === 'leaderboard' && (
            <LeaderboardView
              state={state}
              onClaimChallenge={handleClaimChallenge}
            />
          )}

          {view === 'profile' && (
            <ProfileView
              state={state}
              onUpdateProfile={handleUpdateProfile}
              onSetTheme={handleSetTheme}
              onImportState={(imported) => setState(imported)}
              onResetAll={handleResetAll}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (5 compact tabs, well under 15% viewport height) */}
      <nav
        aria-label="Mobilní navigace"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 grid grid-cols-5"
      >
        {[
          NAV_ITEMS[0],
          NAV_ITEMS[1],
          NAV_ITEMS[2],
          NAV_ITEMS[3],
          NAV_ITEMS[5],
        ].map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'classroom' && !state.activeSession) {
                  startLesson(nextLesson.id);
                  return;
                }
                setView(item.id);
              }}
              className={`min-w-0 px-0.5 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
                active
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="max-w-full truncate">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
