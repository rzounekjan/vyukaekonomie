import { ArrowRight, Award, Building2, CheckCircle2, Clock, Flame, TrendingUp } from 'lucide-react';
import { AppState, Lesson, ViewId } from '../types';
import { ALL_LESSONS, CURRICULUM_MODULES } from '../data/curriculum';
import { ASSETS } from '../data/assets';
import { formatCzk, formatHoursMinutes, getGradeLabel, getLevelInfo } from '../utils/storage';

interface DashboardViewProps {
  state: AppState;
  nextLesson: Lesson;
  onStartLesson: (lessonId: string) => void;
  onNavigate: (view: ViewId) => void;
  onClaimChallenge: (challengeId: string) => void;
}

export function DashboardView({
  state,
  nextLesson,
  onStartLesson,
  onNavigate,
  onClaimChallenge,
}: DashboardViewProps) {
  const masteredCount = Object.values(state.lessonProgress).filter((p) => p.mastered).length;
  const totalLessons = ALL_LESSONS.length;
  const overallProgress = Math.round((masteredCount / totalLessons) * 100);
  const quizAccuracy =
    state.totalQuizAnswered > 0
      ? Math.round((state.totalQuizCorrect / state.totalQuizAnswered) * 100)
      : 0;
  const avgGrade =
    state.sessionHistory.length > 0
      ? (
          state.sessionHistory.reduce((acc, s) => acc + s.grade, 0) / state.sessionHistory.length
        ).toFixed(2)
      : '—';
  const level = getLevelInfo(state.xp);
  const latestQuarter = state.company.history[state.company.history.length - 1];

  return (
    <div className="space-y-8">
      {/* Hero Split Banner */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="min-w-0 lg:col-span-7 p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                <span>{state.profile.planMode === '6m' ? 'Intenzivní plán 6 měsíců' : 'Komplexní plán 12 měsíců'}</span>
                <span aria-hidden="true">·</span>
                <span>{state.profile.targetExam}</span>
                <span aria-hidden="true">·</span>
                <span>Úroveň {level.level} ({level.title})</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 headline-balance">
                {state.activeSession
                  ? `Rozdělaná hodina: ${nextLesson.title}`
                  : `Další krok: ${nextLesson.title}`}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {state.pendingWeakTopics.length > 0
                  ? `Ing. Karel Novotný na začátku 60minutové hodiny nejprve zopakuje chyby z témat: ${state.pendingWeakTopics.slice(0, 3).join(', ')}, poté přejdete k nové látce.`
                  : nextLesson.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onStartLesson(nextLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{state.activeSession ? 'Pokračovat v hodině' : 'Učit (60 min)'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('curriculum')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Zobrazit osnovy
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums ml-auto hidden sm:inline">
                {state.profile.planMode === '6m' ? nextLesson.plan6mDayRange : nextLesson.plan12mDayRange}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900">
            <img
              src={ASSETS.heroClassroom}
              alt="Studijní pracovní stůl s ekonomickými grafy a učebnicí"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <div className="text-xs text-slate-200">Postup celým kurzem</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono tabular-nums">{overallProgress} %</span>
                  <span className="text-xs text-slate-300">
                    {masteredCount} z {totalLessons} lekcí zvládnuto
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-column KPI strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Průměrná známka</div>
          <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
            {avgGrade}
          </div>
          <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1">
            {state.sessionHistory.length > 0
              ? `Z ${state.sessionHistory.length} hodnocených hodin`
              : 'Zatím bez známky'}
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Úspěšnost kvízů</div>
          <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
            {state.totalQuizAnswered > 0 ? `${quizAccuracy} %` : '—'}
          </div>
          <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono tabular-nums">
            {state.totalQuizCorrect} / {state.totalQuizAnswered} správně
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Celkový čas studia</div>
          <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
            {formatHoursMinutes(state.totalStudySeconds)}
          </div>
          <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span className="truncate">Série {state.streakDays} {state.streakDays === 1 ? 'den' : state.streakDays < 5 ? 'dny' : 'dní'}</span>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Body a virtuální měna</div>
          <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 break-words">
            {state.xp.toLocaleString('cs-CZ')} XP
          </div>
          <div className="text-[11px] sm:text-xs text-sky-700 dark:text-sky-400 mt-1 font-mono tabular-nums break-words">
            {state.coins.toLocaleString('cs-CZ')} EK · Úroveň {level.level}
          </div>
        </div>
      </section>

      {/* Main 2-column content */}
      <div className="grid lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Left: Module Roadmap + Recent Grades */}
        <div className="min-w-0 lg:col-span-7 space-y-5 sm:space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Chronologický postup osnovami
              </h2>
              <button
                onClick={() => onNavigate('curriculum')}
                className="text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                Všech 8 modulů
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {CURRICULUM_MODULES.map((mod) => {
                const modMastered = mod.lessons.filter((l) => state.lessonProgress[l.id]?.mastered).length;
                const modPct = Math.round((modMastered / mod.lessons.length) * 100);
                return (
                  <div key={mod.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-4">
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500 w-5 tabular-nums shrink-0">
                      0{mod.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {mod.title}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                          {modMastered}/{mod.lessons.length}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-sky-600 dark:bg-sky-500 rounded-full transition-all"
                          style={{ width: `${modPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Nedávno vyhodnocené hodiny
            </h2>
            {state.sessionHistory.length === 0 ? (
              <div className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
                Zatím jste neabsolvoval(a) žádnou hodinu. Klikněte na <strong>Učit (60 min)</strong> a Ing. Karel Novotný zahájí první výuku.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                      <th className="pb-2 font-medium">Lekce</th>
                      <th className="pb-2 font-medium text-right whitespace-nowrap">Výsledek</th>
                      <th className="pb-2 font-medium text-right whitespace-nowrap">Známka</th>
                      <th className="pb-2 font-medium text-right hidden sm:table-cell whitespace-nowrap">Doba</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {state.sessionHistory.slice(0, 5).map((item) => (
                      <tr key={item.id}>
                        <td className="py-2.5 pr-3">
                          <div className="font-medium text-slate-900 dark:text-slate-100">{item.lessonTitle}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {new Date(item.date).toLocaleDateString('cs-CZ')} · {item.mastered ? 'Zvládnuto' : 'K opakování'}
                          </div>
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {item.overallPercent} %
                        </td>
                        <td className="py-2.5 pl-2 text-right font-mono tabular-nums whitespace-nowrap">
                          <span
                            className={
                              item.grade <= 2
                                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                : item.grade === 3
                                  ? 'text-amber-700 dark:text-amber-400 font-semibold'
                                  : 'text-red-700 dark:text-red-400 font-semibold'
                            }
                          >
                            {item.grade}<span className="hidden sm:inline"> ({getGradeLabel(item.grade)})</span>
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400 hidden sm:table-cell whitespace-nowrap">
                          {Math.max(1, Math.round(item.durationSeconds / 60))} min
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        {/* Right: Daily Challenges + Virtual Company Snapshot */}
        <div className="min-w-0 lg:col-span-5 space-y-5 sm:space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Denní výzvy
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {new Date().toLocaleDateString('cs-CZ')}
              </span>
            </div>

            <div className="space-y-4">
              {state.dailyChallenges.map((ch) => {
                const done = ch.progress >= ch.target;
                return (
                  <div
                    key={ch.id}
                    className="pb-4 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {ch.title}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {ch.description}
                        </p>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
                        {Math.min(ch.progress, ch.target)}/{ch.target}
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        +{ch.rewardXp} XP · +{ch.rewardCoins} EK
                      </span>
                      {ch.claimed ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Vybráno
                        </span>
                      ) : done ? (
                        <button
                          onClick={() => onClaimChallenge(ch.id)}
                          className="px-3 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors cursor-pointer"
                        >
                          Vybrat odměnu
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                          <Clock className="w-3.5 h-3.5" />
                          Probíhá
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 min-w-0">
                <Building2 className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {state.company.name}
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono shrink-0">
                Q{state.company.quarter}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 break-words">
              {state.company.legalForm} · {state.company.industry}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 text-sm mb-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Hotovost na účtu</div>
                <div className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {formatCzk(state.company.cash)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Poslední čistý zisk</div>
                <div
                  className={`font-mono font-semibold tabular-nums flex items-center gap-1 ${
                    (latestQuarter?.netProfit ?? 0) >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  {formatCzk(latestQuarter?.netProfit ?? 0)}
                </div>
              </div>
            </div>
            <button
              onClick={() => onNavigate('company')}
              className="w-full py-2 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              Řídit firmu a investice
            </button>
          </section>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Postup na další úroveň
                </h2>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {level.currentXp} / {level.nextLevelXp} XP
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-2">
              <div
                className="h-full bg-sky-600 dark:bg-sky-500 rounded-full transition-all"
                style={{ width: `${level.progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{state.badges.length} odznaků získáno · {level.title}</span>
              <button
                onClick={() => onNavigate('leaderboard')}
                className="font-medium text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Žebříček
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
