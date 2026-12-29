import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  XCircle,
} from 'lucide-react';
import {
  ActiveLessonSession,
  AIEvaluation,
  Lesson,
  LessonAttempt,
  QuizQuestion,
} from '../types';
import { getModuleById, getNextLesson } from '../data/curriculum';
import { ASSETS } from '../data/assets';
import { formatDuration, getGradeLabel } from '../utils/storage';
import { apiUrl } from '../utils/api';
import {
  evaluateLocalOpenAnswer,
  generateLocalTeacherReply,
  pickLocalAdaptiveQuestions,
} from '../utils/offlineTutor';
import { EconomicsDiagram } from './EconomicsDiagram';

class StaticHostingError extends Error {
  constructor() {
    super('STATIC_HOSTING');
    this.name = 'StaticHostingError';
  }
}

interface ClassroomViewProps {
  lesson: Lesson;
  session: ActiveLessonSession;
  pendingWeakTopics: string[];
  onUpdateSession: (updater: (prev: ActiveLessonSession) => ActiveLessonSession) => void;
  onFinishSession: () => LessonAttempt;
  onStartNextLesson: (lessonId: string) => void;
  onQuizAnswered: (isCorrect: boolean) => void;
  onOpenEvaluated: (evaluation: AIEvaluation) => void;
}

export function ClassroomView({
  lesson,
  session,
  pendingWeakTopics,
  onUpdateSession,
  onFinishSession,
  onStartNextLesson,
  onQuizAnswered,
  onOpenEvaluated,
}: ClassroomViewProps) {
  const mod = getModuleById(lesson.moduleId);
  const allQuestions: QuizQuestion[] = [...lesson.quizQuestions, ...session.customQuestions];
  const currentQuestion = allQuestions[session.quizIndex] || allQuestions[0];
  const nextLesson = getNextLesson(lesson.id);

  // Teacher Q&A state
  const [questionInput, setQuestionInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // AI Evaluator state
  const [evalLoading, setEvalLoading] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Adaptive AI quiz generation state
  const [quizGenLoading, setQuizGenLoading] = useState(false);
  const [quizGenError, setQuizGenError] = useState<string | null>(null);

  const [confirmEnd, setConfirmEnd] = useState(false);
  const [backendMode, setBackendMode] = useState<'checking' | 'live' | 'static'>('checking');

  useEffect(() => {
    const controller = new AbortController();
    fetch(apiUrl('/api/health'), { signal: controller.signal })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          setBackendMode('live');
        } else {
          setBackendMode('static');
        }
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setBackendMode('static');
      });
    return () => controller.abort();
  }, []);

  const parseApiJson = async (res: Response, fallbackError: string) => {
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json') || res.status === 404 || res.status === 405) {
      throw new StaticHostingError();
    }
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || fallbackError);
    }
    return data;
  };

  const handleAskTeacher = async () => {
    const trimmed = questionInput.trim();
    if (!trimmed || chatLoading) return;
    setChatError(null);
    const studentMsg = {
      id: `s-${Date.now()}`,
      role: 'student' as const,
      text: trimmed,
      timestamp: new Date().toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' }),
    };
    const nextHistory = [...session.chatMessages, studentMsg];
    onUpdateSession((prev) => ({
      ...prev,
      chatMessages: nextHistory,
    }));
    setQuestionInput('');
    setChatLoading(true);

    const pushTeacherReply = (reply: string) => {
      onUpdateSession((prev) => ({
        ...prev,
        chatMessages: [
          ...prev.chatMessages,
          {
            id: `t-${Date.now()}`,
            role: 'teacher',
            text: reply,
            timestamp: new Date().toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' }),
          },
        ],
      }));
    };

    if (backendMode === 'static') {
      pushTeacherReply(generateLocalTeacherReply(lesson, trimmed, pendingWeakTopics));
      setChatLoading(false);
      return;
    }

    try {
      const res = await fetch(apiUrl('/api/ai/teacher'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonTitle: lesson.title,
          moduleTitle: mod?.title || 'Ekonomie',
          lessonSummary: lesson.summary,
          studentMessage: trimmed,
          weakAreas: pendingWeakTopics,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await parseApiJson(res, 'Chyba při dotazu na učitele.');
      setBackendMode('live');
      pushTeacherReply(data.reply);
    } catch (err) {
      if (err instanceof StaticHostingError) {
        setBackendMode('static');
        pushTeacherReply(generateLocalTeacherReply(lesson, trimmed, pendingWeakTopics));
      } else {
        setChatError(err instanceof Error ? err.message : 'Nepodařilo se spojit s AI učitelem.');
      }
    } finally {
      setChatLoading(false);
    }
  };

  const handleSelectOption = (question: QuizQuestion, optionIdx: number) => {
    if (session.quizAnswers[question.id] !== undefined) return;
    const isCorrect = optionIdx === question.correctIndex;
    onUpdateSession((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [question.id]: optionIdx,
      },
    }));
    onQuizAnswered(isCorrect);
  };

  const addLocalQuestions = () => {
    const existingIds = new Set(allQuestions.map((q) => q.id));
    const localQuestions = pickLocalAdaptiveQuestions(lesson, existingIds, pendingWeakTopics);
    if (localQuestions.length > 0) {
      onUpdateSession((prev) => ({
        ...prev,
        customQuestions: [...prev.customQuestions, ...localQuestions],
        quizIndex: allQuestions.length,
      }));
    } else {
      setQuizGenError('V lokální bance učiva už nejsou žádné další nové otázky.');
    }
  };

  const handleGenerateAdaptiveQuiz = async () => {
    if (quizGenLoading) return;
    setQuizGenError(null);
    if (backendMode === 'static') {
      addLocalQuestions();
      return;
    }
    setQuizGenLoading(true);
    try {
      const res = await fetch(apiUrl('/api/ai/quiz'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonTitle: lesson.title,
          lessonSummary: lesson.summary,
          weakAreas: pendingWeakTopics,
        }),
      });
      const data = await parseApiJson(res, 'Nepodařilo se vygenerovat nové otázky.');
      setBackendMode('live');
      if (Array.isArray(data.questions) && data.questions.length > 0) {
        onUpdateSession((prev) => ({
          ...prev,
          customQuestions: [...prev.customQuestions, ...data.questions],
          quizIndex: prev.quizIndex + 1 < allQuestions.length + data.questions.length ? allQuestions.length : prev.quizIndex,
        }));
      }
    } catch (err) {
      if (err instanceof StaticHostingError) {
        setBackendMode('static');
        addLocalQuestions();
      } else {
        setQuizGenError(err instanceof Error ? err.message : 'Chyba při generování adaptivního kvízu.');
      }
    } finally {
      setQuizGenLoading(false);
    }
  };

  const handleEvaluateOpenTask = async () => {
    const trimmed = session.openAnswerText.trim();
    if (!trimmed || evalLoading) return;
    setEvalError(null);

    if (backendMode === 'static') {
      const localEval = evaluateLocalOpenAnswer(lesson, trimmed);
      onUpdateSession((prev) => ({ ...prev, openEvaluation: localEval }));
      onOpenEvaluated(localEval);
      return;
    }

    setEvalLoading(true);
    try {
      const res = await fetch(apiUrl('/api/ai/evaluate'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonTitle: lesson.title,
          questionPrompt: lesson.openTask.prompt,
          modelSolution: lesson.openTask.modelSolution,
          rubric: lesson.openTask.rubric,
          studentAnswer: trimmed,
        }),
      });
      const data = await parseApiJson(res, 'AI učitel nemohl odpověď vyhodnotit.');
      setBackendMode('live');
      onUpdateSession((prev) => ({
        ...prev,
        openEvaluation: data,
      }));
      onOpenEvaluated(data);
    } catch (err) {
      if (err instanceof StaticHostingError) {
        setBackendMode('static');
        const localEval = evaluateLocalOpenAnswer(lesson, trimmed);
        onUpdateSession((prev) => ({ ...prev, openEvaluation: localEval }));
        onOpenEvaluated(localEval);
      } else {
        setEvalError(err instanceof Error ? err.message : 'Chyba při AI hodnocení odpovědi.');
      }
    } finally {
      setEvalLoading(false);
    }
  };

  const answeredCount = allQuestions.filter((q) => session.quizAnswers[q.id] !== undefined).length;
  const correctCount = allQuestions.filter((q) => session.quizAnswers[q.id] === q.correctIndex).length;

  const phases: { id: ActiveLessonSession['phase']; label: string }[] = [
    { id: 'intro', label: '1. Zahájení' },
    { id: 'theory', label: '2. Výklad' },
    { id: 'quiz', label: `3. Kvíz (${answeredCount}/${allQuestions.length})` },
    { id: 'open', label: '4. Vlastní výpočet' },
    { id: 'summary', label: '5. Vyhodnocení' },
  ];

  const attempt = session.lastAttempt;

  return (
    <div className="space-y-6">
      {/* Lesson Control Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={ASSETS.teacherKarel}
            alt="Ing. Karel Novotný, učitel ekonomie"
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
          />
          <div className="min-w-0">
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              Ing. Karel Novotný · {mod?.title}
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 line-clamp-2 sm:truncate">
              {lesson.title}
            </h1>
          </div>
        </div>

        {/* 60-minute Timer + Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 sm:shrink-0 flex-wrap min-w-0">
          <div
            className={`font-mono text-lg font-semibold tabular-nums px-3 py-1.5 rounded-lg border ${
              session.remainingSeconds <= 300 && session.phase !== 'summary'
                ? 'border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40'
                : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800'
            }`}
            aria-label="Zbývající čas hodiny"
          >
            {formatDuration(session.remainingSeconds)}
          </div>

          {session.phase !== 'summary' && (
            <>
              <button
                onClick={() => onUpdateSession((p) => ({ ...p, isRunning: !p.isRunning }))}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {session.isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{session.isRunning ? 'Pauza' : 'Pokračovat'}</span>
              </button>

              {confirmEnd ? (
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    onClick={() => {
                      setConfirmEnd(false);
                      onFinishSession();
                    }}
                    className="px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Opravdu vyhodnotit
                  </button>
                  <button
                    onClick={() => setConfirmEnd(false)}
                    className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    Zpět
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmEnd(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Square className="w-3 h-3" />
                  <span>Ukončit a vyhodnotit</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Phase Navigation Segmented Control */}
      <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 w-full max-w-full overflow-x-auto">
        {phases.map((p) => {
          const disabled = p.id === 'summary' && !session.lastAttempt;
          const active = session.phase === p.id;
          return (
            <button
              key={p.id}
              disabled={disabled}
              onClick={() => onUpdateSession((prev) => ({ ...prev, phase: p.id }))}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                active
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* PHASE 1: INTRO & ADAPTIVE REVIEW */}
      {session.phase === 'intro' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {lesson.textbookRef} · Délka hodiny: 60 minut
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {lesson.title}
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              „{lesson.teacherOpening}“
            </p>

            {pendingWeakTopics.length > 0 && (
              <div className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Adaptivní opakování na začátku hodiny</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                  V minulých hodinách se objevily nejasnosti v těchto tématech:{' '}
                  <strong>{pendingWeakTopics.join(', ')}</strong>. Dnes se k nim při zkoušení vrátíme a pokud zvládnete lekci alespoň na 80 %, postoupíme k další kapitole.
                </p>
              </div>
            )}

            <div className="grid sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 mb-0.5">1. Výklad látky (~20 min)</div>
                <p className="text-slate-500 dark:text-slate-400">Stručná teorie z českých učebnic, vzorce, grafy a živé dotazy na AI učitele.</p>
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 mb-0.5">2. Kvíz (~25 min)</div>
                <p className="text-slate-500 dark:text-slate-400">Ověření pochopení látky + možnost vygenerovat další adaptivní otázky.</p>
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 mb-0.5">3. Vlastní výpočet (~15 min)</div>
                <p className="text-slate-500 dark:text-slate-400">Napište řešení vlastními slovy s výpočtem — zkontroluje jej AI učitel.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onUpdateSession((p) => ({ ...p, phase: 'theory', reviewAcknowledged: true }))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Přejít k výkladu látky</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Pravidla postupu učivem
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>Hodina automaticky skončí po uplynutí 60:00 nebo tlačítkem „Ukončit a vyhodnotit“.</li>
              <li>Při celkové úspěšnosti <strong>80 % a více</strong> se automaticky odemkne další lekce podle osnov.</li>
              <li>Při nižší úspěšnosti učitel poznamená slabá místa a příští hodina začne jejich procvičením.</li>
            </ul>
          </div>
        </div>
      )}

      {/* PHASE 2: THEORY + INTERACTIVE DIAGRAM + LIVE AI TEACHER Q&A */}
      {session.phase === 'theory' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-6">
              {lesson.sections.map((sec, idx) => (
                <div
                  key={sec.heading}
                  className={idx > 0 ? 'pt-6 border-t border-slate-100 dark:border-slate-800' : ''}
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">
                    {idx + 1}. {sec.heading}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {sec.content}
                  </p>
                  {sec.keyFormula && (
                    <div className="mt-3 px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 font-mono text-xs sm:text-sm text-slate-900 dark:text-sky-300 overflow-x-auto break-words [overflow-wrap:anywhere]">
                      {sec.keyFormula}
                    </div>
                  )}
                  {sec.czechExample && (
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      <strong className="text-slate-800 dark:text-slate-200">Příklad z praxe:</strong>{' '}
                      {sec.czechExample}
                    </p>
                  )}
                </div>
              ))}

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => onUpdateSession((p) => ({ ...p, phase: 'quiz' }))}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Rozumím, spustit kvíz</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {lesson.diagramType !== 'none' && <EconomicsDiagram type={lesson.diagramType} />}
          </div>

          {/* Live AI Teacher Q&A */}
          <div className="lg:col-span-5 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col max-h-[620px]">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Zeptejte se učitele v průběhu výkladu
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {backendMode === 'static'
                  ? 'Statický režim: odpovědi čerpají přímo z učebnice (pro živou Gemini AI je nutný Node.js server).'
                  : 'Ing. Karel Novotný odpovídá přes Gemini AI podle aktuální látky.'}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[220px]">
              {session.chatMessages.length === 0 ? (
                <div className="text-xs text-slate-500 dark:text-slate-400 space-y-2 py-4">
                  <p>Nechápete některý vzorec nebo pojem? Napište dotaz, jako byste se přihlásil(a) ve třídě.</p>
                  <div className="flex flex-col gap-1.5 pt-2">
                    {[
                      'Vysvětli mi to na jednoduchém příkladu z běžného života.',
                      'Jaká je nejčastější chyba u maturity z tohoto tématu?',
                    ].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => setQuestionInput(suggestion)}
                        className="text-left text-xs px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                session.chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere] ${
                      msg.role === 'student'
                        ? 'bg-sky-600 text-white ml-4 sm:ml-8'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 mr-2 sm:mr-4'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))
              )}
              {chatLoading && (
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Učitel formuluje odpověď...</span>
                </div>
              )}
              {chatError && (
                <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-3 text-xs text-red-700 dark:text-red-300">
                  {chatError}
                </div>
              )}
            </div>

            <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAskTeacher();
                  }
                }}
                placeholder="Napište dotaz učiteli..."
                className="flex-1 min-w-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                onClick={handleAskTeacher}
                disabled={chatLoading || !questionInput.trim()}
                aria-label="Odeslat dotaz učiteli"
                className="px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: QUIZ (90% INTERACTIVE TESTING) */}
      {session.phase === 'quiz' && currentQuestion && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                Otázka {session.quizIndex + 1} z {allQuestions.length} · {currentQuestion.topicTag}
              </span>
              <span className="font-mono tabular-nums">
                Správně zatím: {correctCount} / {answeredCount}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {currentQuestion.question}
            </h3>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const selected = session.quizAnswers[currentQuestion.id];
                const isAnswered = selected !== undefined;
                const isThisSelected = selected === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

                let cls =
                  'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100';
                if (isAnswered) {
                  if (isCorrect) {
                    cls =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                  } else if (isThisSelected && !isCorrect) {
                    cls = 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                  } else {
                    cls = 'border-slate-200 dark:border-slate-800 opacity-60 text-slate-600 dark:text-slate-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(currentQuestion, idx)}
                    disabled={isAnswered}
                    className={`w-full text-left px-3.5 sm:px-4 py-3 rounded-lg border text-sm transition-colors flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="min-w-0 flex-1 break-words">
                      <strong className="font-mono mr-2">{String.fromCharCode(65 + idx)}.</strong>
                      {opt}
                    </span>
                    {isAnswered && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        Správně
                      </span>
                    )}
                    {isAnswered && isThisSelected && !isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400 shrink-0">
                        <XCircle className="w-4 h-4" />
                        Chyba
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {session.quizAnswers[currentQuestion.id] !== undefined && (
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-700 dark:text-slate-200">
                <strong className="text-slate-900 dark:text-slate-50">Vysvětlení učitele:</strong>{' '}
                {currentQuestion.explanation}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  disabled={session.quizIndex === 0}
                  onClick={() =>
                    onUpdateSession((p) => ({ ...p, quizIndex: Math.max(0, p.quizIndex - 1) }))
                  }
                  className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  Předchozí
                </button>
                {session.quizIndex + 1 < allQuestions.length ? (
                  <button
                    onClick={() =>
                      onUpdateSession((p) => ({
                        ...p,
                        quizIndex: Math.min(allQuestions.length - 1, p.quizIndex + 1),
                      }))
                    }
                    className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Další otázka
                  </button>
                ) : (
                  <button
                    onClick={() => onUpdateSession((p) => ({ ...p, phase: 'open' }))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    <span>Pokračovat k vlastnímu výpočtu</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                onClick={handleGenerateAdaptiveQuiz}
                disabled={quizGenLoading}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-50"
              >
                {quizGenLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                )}
                <span>
                  {backendMode === 'static'
                    ? 'Přidat 3 opakovací otázky z učiva'
                    : 'Přidat 3 adaptivní otázky (AI)'}
                </span>
              </button>
            </div>

            {quizGenError && (
              <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-3 text-xs text-red-700 dark:text-red-300">
                {quizGenError}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 4: OPEN-ENDED SOLUTION & CALCULATION WINDOW (AI EVALUATED) */}
      {session.phase === 'open' && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>Úloha k vlastnímu řešení a výpočtu · {lesson.openTask.topicTag}</span>
              <button
                onClick={() => setShowHint((h) => !h)}
                className="text-sky-700 dark:text-sky-400 hover:underline font-medium cursor-pointer"
              >
                {showHint ? 'Skrýt nápovědu' : 'Zobrazit nápovědu'}
              </button>
            </div>

            <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
              {lesson.openTask.prompt}
            </h3>

            {showHint && (
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <strong>Nápověda:</strong> {lesson.openTask.hint}
              </div>
            )}

            <label className="block space-y-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Vaše vlastní řešení, postup a výpočty (včetně jednotek Kč, %, ks):
              </span>
              <textarea
                rows={7}
                value={session.openAnswerText}
                onChange={(e) =>
                  onUpdateSession((prev) => ({ ...prev, openAnswerText: e.target.value }))
                }
                placeholder="Napište krok za krokem svůj výpočet i slovní zdůvodnění..."
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5 text-sm text-slate-900 dark:text-slate-100 font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </label>

            {evalError && (
              <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-3.5 text-xs sm:text-sm text-red-700 dark:text-red-300">
                {evalError}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={handleEvaluateOpenTask}
                disabled={evalLoading || session.openAnswerText.trim().length < 5}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {evalLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>AI učitel kontroluje řešení...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>
                      {backendMode === 'static'
                        ? 'Porovnat se vzorovým řešením'
                        : 'Vyhodnotit přes AI učitele'}
                    </span>
                  </>
                )}
              </button>

              <button
                onClick={() => onFinishSession()}
                className="w-full sm:w-auto justify-center px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Ukončit a vyhodnotit hodinu
              </button>
            </div>

            {session.openEvaluation && (
              <div className="pt-5 border-t border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {backendMode === 'static'
                        ? 'Lokální kontrola podle vzorového řešení'
                        : 'Hodnocení Ing. Karla Novotného (AI)'}
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-slate-50 flex flex-wrap items-center gap-2 mt-0.5">
                      <span>{session.openEvaluation.verdict}</span>
                      <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                        {session.openEvaluation.score} %
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap break-words">
                  {session.openEvaluation.feedback}
                </p>

                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 break-words">
                  <strong className="text-slate-900 dark:text-slate-100">Kontrola výpočtu:</strong>{' '}
                  {session.openEvaluation.calculationCheck}
                </div>

                {session.openEvaluation.mistakes.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                      Body k zopakování v příští hodině:
                    </div>
                    <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1 break-words">
                      {session.openEvaluation.mistakes.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-xs text-slate-500 dark:text-slate-400 break-words">
                  <strong className="text-slate-700 dark:text-slate-200">Tip do praxe:</strong>{' '}
                  {session.openEvaluation.followUpTip}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => onFinishSession()}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Zobrazit celkovou známku za hodinu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 5: END-OF-LESSON EVALUATION */}
      {session.phase === 'summary' && attempt && (
        <div className="max-w-3xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="min-w-0">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Závěrečné hodnocení hodiny · {attempt.lessonTitle}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 break-words">
                {attempt.mastered
                  ? 'Výborná práce — látka je zvládnuta!'
                  : 'Doporučujeme krátké zopakování před postupem'}
              </h2>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 dark:text-slate-400">Známka</div>
              <div
                className={`text-4xl font-bold font-mono tabular-nums ${
                  attempt.grade <= 2
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : attempt.grade === 3
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-red-700 dark:text-red-400'
                }`}
              >
                {attempt.grade}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {getGradeLabel(attempt.grade)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Celková úspěšnost</div>
              <div className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {attempt.overallPercent} %
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Kvíz</div>
              <div className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {attempt.quizCorrect}/{attempt.quizTotal}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Otevřená úloha AI</div>
              <div className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {attempt.openTaskScore !== null ? `${attempt.openTaskScore} %` : '—'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Získaná odměna</div>
              <div className="text-xl font-bold font-mono tabular-nums text-sky-700 dark:text-sky-400">
                +{attempt.xpEarned} XP
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                +{attempt.coinsEarned} EK
              </div>
            </div>
          </div>

          {attempt.weakTopics.length > 0 && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-900 dark:text-amber-200">
              <strong>Témata zařazená do úvodu příští hodiny:</strong>{' '}
              {attempt.weakTopics.join(', ')}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {attempt.mastered && nextLesson ? (
              <button
                onClick={() => onStartNextLesson(nextLesson.id)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
              >
                <span className="min-w-0 break-words text-left">Další lekce: {nextLesson.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                onClick={() => onStartNextLesson(lesson.id)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Zopakovat lekci se zaměřením na chyby</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
