import { useState } from 'react';
import { BookOpen, CheckCircle2, Lock, Play } from 'lucide-react';
import { AppState, Lesson, StudyPlanMode } from '../types';
import { ALL_LESSONS, CURRICULUM_MODULES } from '../data/curriculum';
import { getGradeLabel } from '../utils/storage';

interface CurriculumViewProps {
  state: AppState;
  onStartLesson: (lessonId: string) => void;
  onChangePlanMode: (mode: StudyPlanMode) => void;
}

export function CurriculumView({
  state,
  onStartLesson,
  onChangePlanMode,
}: CurriculumViewProps) {
  const [previewLesson, setPreviewLesson] = useState<Lesson | null>(null);
  const masteredCount = Object.values(state.lessonProgress).filter((p) => p.mastered).length;
  const planMode = state.profile.planMode;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            Osnovy a studijní plán (OA / VOŠ)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Chronologická řada podle českých učebnic ekonomie. Další lekce se odemyká po zvládnutí předešlé (≥ 80 %).
          </p>
        </div>

        {/* 6m vs 12m Segmented Toggle */}
        <div className="flex w-full sm:w-auto sm:inline-flex items-center p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 shrink-0">
          <button
            onClick={() => onChangePlanMode('6m')}
            className={`flex-1 sm:flex-none px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              planMode === '6m'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            6 měsíců<span className="hidden sm:inline"> (intenzivní)</span>
          </button>
          <button
            onClick={() => onChangePlanMode('12m')}
            className={`flex-1 sm:flex-none px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              planMode === '12m'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            12 měsíců<span className="hidden sm:inline"> (komplexní)</span>
          </button>
        </div>
      </div>

      {/* Readiness strip */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5 min-w-0">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Připravenost na zkoušku ({state.profile.targetExam})
          </div>
          <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 font-mono tabular-nums break-words">
            {masteredCount} / {ALL_LESSONS.length} lekcí zvládnuto ·{' '}
            {planMode === '6m' ? '180 h (60 min denně / 6 měsíců)' : '360 h (60 min denně / 12 měsíců)'}
          </div>
        </div>
        <div className="w-full sm:w-56 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-sky-600 dark:bg-sky-500 rounded-full"
            style={{ width: `${Math.round((masteredCount / ALL_LESSONS.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* Modules list */}
      <div className="space-y-5">
        {CURRICULUM_MODULES.map((mod) => (
          <section
            key={mod.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
          >
            <div className="px-4 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-baseline justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Modul {mod.order} · {planMode === '6m' ? mod.month6m : mod.month12m}
                </div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {mod.title}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
                {mod.description}
              </p>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {mod.lessons.map((lesson) => {
                const progress = state.lessonProgress[lesson.id];
                const isUnlocked = state.unlockedLessonIds.includes(lesson.id);
                const isMastered = Boolean(progress?.mastered);

                return (
                  <div
                    key={lesson.id}
                    className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono tabular-nums">
                          {planMode === '6m' ? lesson.plan6mDayRange : lesson.plan12mDayRange}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{lesson.textbookRef}</span>
                        {isMastered && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Zvládnuto ({progress?.bestScore} %)
                            </span>
                          </>
                        )}
                        {!isMastered && progress?.lastGrade && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-700 dark:text-amber-400 font-medium">
                              Naposledy známka {progress.lastGrade} ({getGradeLabel(progress.lastGrade)})
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {lesson.order}. {lesson.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {lesson.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        onClick={() => setPreviewLesson(lesson)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Teorie</span>
                      </button>

                      {isUnlocked ? (
                        <button
                          onClick={() => onStartLesson(lesson.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>{isMastered ? 'Procvičit' : 'Učit (60 min)'}</span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Uzamčeno</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Theory Preview Modal */}
      {previewLesson && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Náhled teorie: ${previewLesson.title}`}
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{previewLesson.textbookRef}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
                  {previewLesson.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewLesson(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Zavřít
              </button>
            </div>

            <div className="space-y-4">
              {previewLesson.sections.map((sec, i) => (
                <div key={sec.heading} className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {i + 1}. {sec.heading}
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{sec.content}</p>
                  {sec.keyFormula && (
                    <div className="font-mono text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-sky-300">
                      {sec.keyFormula}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
