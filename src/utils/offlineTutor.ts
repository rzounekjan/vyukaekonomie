import { ALL_LESSONS } from '../data/curriculum';
import { AIEvaluation, Lesson, QuizQuestion } from '../types';

const CZECH_STOPWORDS = new Set([
  'nebo',
  'jsou',
  'neni',
  'ktery',
  'ktera',
  'ktere',
  'kterym',
  'tento',
  'tato',
  'toto',
  'tyto',
  'podle',
  'proto',
  'protoze',
  'jako',
  'jsme',
  'jste',
  'bude',
  'budou',
  'byla',
  'bylo',
  'byli',
  'take',
  'vsech',
  'vsechny',
  'mezi',
  'pred',
  'dalsi',
  'napr',
  'jeho',
  'jejich',
  'muze',
  'maji',
  'tedy',
  'kdyz',
  'pokud',
  'pouze',
  'krome',
  'takze',
  'jenz',
  'jaky',
  'jaka',
  'jake',
  'reseni',
  'spravne',
  'vypocet',
  'vypoctu',
  'ukol',
  'otazka',
]);

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9.,%\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractKeywords(text: string): string[] {
  const words = normalizeText(text).split(/\s+/);
  const unique = new Set<string>();
  for (const w of words) {
    const clean = w.replace(/^[.,%-]+|[.,%-]+$/g, '');
    if (clean.length >= 5 && !/^\d/.test(clean) && !CZECH_STOPWORDS.has(clean)) {
      unique.add(clean);
    }
  }
  return Array.from(unique);
}

function extractNumbers(text: string): { raw: string; value: number }[] {
  // Matches Czech formatted numbers like "180 000", "12,5", "1 250,50", "21"
  const regex = /\d{1,3}(?:[\s\u00a0]\d{3})+(?:[.,]\d+)?|\d+(?:[.,]\d+)?/g;
  const seen = new Set<number>();
  const results: { raw: string; value: number }[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const raw = match[0].trim();
    const cleaned = raw.replace(/[\s\u00a0]/g, '').replace(',', '.');
    const value = Number(cleaned);
    if (Number.isFinite(value) && !seen.has(value)) {
      seen.add(value);
      results.push({ raw, value });
    }
  }
  return results;
}

function hasAnyKeyword(norm: string, patterns: string[]): boolean {
  return patterns.some((p) => norm.includes(p));
}

export function generateLocalTeacherReply(
  lesson: Lesson,
  studentMessage: string,
  weakAreas: string[],
): string {
  const norm = normalizeText(studentMessage);
  const header = 'Lokální výklad z učebnice (na statickém webu neběží serverová Gemini AI):\n\n';

  // 1. Real-life example intent
  if (hasAnyKeyword(norm, ['priklad', 'zivot', 'prax', 'ukaz', 'konkretn'])) {
    const examples = lesson.sections
      .filter((s) => Boolean(s.czechExample))
      .map((s) => `• ${s.heading}: ${s.czechExample}`);
    if (examples.length > 0) {
      const formulas = lesson.sections
        .filter((s) => Boolean(s.keyFormula))
        .map((s) => `Vzorec: ${s.keyFormula}`);
      return (
        header +
        examples.join('\n\n') +
        (formulas.length > 0 ? `\n\n${formulas[0]}` : '') +
        '\n\nZkuste si teď k příkladu spustit kvíz nebo se zeptat na konkrétní pojem z této lekce.'
      );
    }
  }

  // 2. Formula / calculation intent
  if (hasAnyKeyword(norm, ['vzorec', 'vypocet', 'spocit', 'rovnice', 'matemat', 'jak se pocita'])) {
    const formulas = lesson.sections
      .filter((s) => Boolean(s.keyFormula))
      .map((s) => `• ${s.heading}: ${s.keyFormula}`);
    const parts: string[] = [];
    if (formulas.length > 0) {
      parts.push(`Klíčové vzorce k lekci „${lesson.title}“:\n${formulas.join('\n')}`);
    } else {
      parts.push(`Tato lekce je převážně pojmová. Zde je její hlavní pravidlo:\n${lesson.summary}`);
    }
    if (lesson.openTask.hint) {
      parts.push(`Nápověda k výpočtu v této hodině: ${lesson.openTask.hint}`);
    }
    return header + parts.join('\n\n');
  }

  // 3. Exam / common mistakes intent
  if (hasAnyKeyword(norm, ['maturit', 'chyb', 'zkous', 'absolutor', 'pozor', 'nejcast'])) {
    const tips = lesson.quizQuestions
      .slice(0, 3)
      .map((q) => `• ${q.topicTag}: ${q.explanation}`);
    const weakNote =
      weakAreas.length > 0
        ? `\n\nVaše slabší oblasti z minulých hodin: ${weakAreas.join(', ')}. Zaměřte se na ně v kvízu.`
        : '';
    return (
      header +
      `Na co si dát pozor u zkoušky z tématu „${lesson.title}“:\n\n` +
      tips.join('\n') +
      weakNote
    );
  }

  // 4. Summary / simplify intent
  if (hasAnyKeyword(norm, ['shrn', 'jednodus', 'zopak', 'nechap', 'nerozum', 'zaklad'])) {
    const headings = lesson.sections.map((s, i) => `${i + 1}. ${s.heading}`).join('\n');
    return (
      header +
      `${lesson.summary}\n\nHlavní části lekce:\n${headings}\n\nNapište název některé části nebo „příklad“, „vzorec“ či „chyby u maturity“.`
    );
  }

  // 5. Match best theory section by overlapping keywords
  const queryWords = extractKeywords(studentMessage);
  let bestSection = null as Lesson['sections'][number] | null;
  let bestScore = 0;
  for (const sec of lesson.sections) {
    const haystack = normalizeText(
      `${sec.heading} ${sec.content} ${sec.keyFormula || ''} ${sec.czechExample || ''}`,
    );
    let score = 0;
    for (const w of queryWords) {
      const stem = w.slice(0, Math.min(5, w.length));
      if (haystack.includes(stem)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestSection = sec;
    }
  }

  if (bestSection && bestScore > 0) {
    return (
      header +
      `${bestSection.heading}:\n${bestSection.content}` +
      (bestSection.keyFormula ? `\n\nVzorec: ${bestSection.keyFormula}` : '') +
      (bestSection.czechExample ? `\n\nPříklad z praxe: ${bestSection.czechExample}` : '')
    );
  }

  // 6. Helpful fallback listing available lesson topics
  const topicsList = lesson.sections.map((s) => `• ${s.heading}`).join('\n');
  return (
    header +
    `K tomuto dotazu nemám na statickém webu živou AI odpověď, ale v této lekci můžete rychle vyvolat:\n${topicsList}\n\nZkuste napsat například „příklad z běžného života“, „vzorec“, „nejčastější chyby u maturity“ nebo název konkrétní části výše.`
  );
}

export function evaluateLocalOpenAnswer(lesson: Lesson, studentAnswer: string): AIEvaluation {
  const model = lesson.openTask.modelSolution;
  const rubric = lesson.openTask.rubric;
  const studentNorm = normalizeText(studentAnswer);

  const modelNums = extractNumbers(model);
  const studentNums = extractNumbers(studentAnswer);
  const matchedNums = modelNums.filter((mn) =>
    studentNums.some((sn) => Math.abs(sn.value - mn.value) <= Math.max(0.01, Math.abs(mn.value) * 0.01)),
  );
  const missingNums = modelNums.filter(
    (mn) =>
      !studentNums.some(
        (sn) => Math.abs(sn.value - mn.value) <= Math.max(0.01, Math.abs(mn.value) * 0.01),
      ),
  );

  const keywords = extractKeywords(`${model} ${rubric}`).slice(0, 12);
  const matchedKeywords = keywords.filter((kw) => studentNorm.includes(kw.slice(0, 5)));
  const missingKeywords = keywords.filter((kw) => !studentNorm.includes(kw.slice(0, 5)));

  const hasUnit = /kč|kc|%|ks|mld|mil|let|měs|mes|bod/i.test(studentAnswer);
  const expectsUnit = /kč|%|ks|mld|mil/i.test(model);

  let score = 0;
  if (modelNums.length > 0) {
    const numRatio = matchedNums.length / modelNums.length;
    const kwRatio = keywords.length > 0 ? matchedKeywords.length / keywords.length : 0.5;
    const unitBonus = expectsUnit ? (hasUnit ? 10 : 0) : 10;
    const lengthBonus = studentAnswer.trim().length >= 35 ? 10 : Math.round((studentAnswer.trim().length / 35) * 10);
    score = Math.round(numRatio * 50 + kwRatio * 30 + unitBonus + lengthBonus);
  } else {
    const kwRatio = keywords.length > 0 ? matchedKeywords.length / keywords.length : 0.5;
    const lengthBonus = studentAnswer.trim().length >= 60 ? 25 : Math.round((studentAnswer.trim().length / 60) * 25);
    score = Math.round(kwRatio * 75 + lengthBonus);
  }

  score = Math.max(0, Math.min(100, score));
  const verdict: AIEvaluation['verdict'] =
    score >= 80 ? 'Výborně' : score >= 50 ? 'Částečně správně' : 'K dopracování';

  const mistakes: string[] = [];
  if (missingNums.length > 0) {
    mistakes.push(
      `Ve výpočtu nebyly nalezeny hodnoty ze vzoru: ${missingNums
        .slice(0, 3)
        .map((n) => n.raw)
        .join(', ')}.`,
    );
  }
  if (expectsUnit && !hasUnit) {
    mistakes.push('Doplňte prosím jednotky výsledku (např. Kč, %, ks).');
  }
  if (missingKeywords.length > 0 && mistakes.length < 4) {
    mistakes.push(
      `Zkontrolujte odborné pojmy z osnov: ${missingKeywords.slice(0, 3).join(', ')}.`,
    );
  }

  const calculationCheck =
    modelNums.length > 0
      ? `Shoda číselných hodnot se vzorem: ${matchedNums.length} z ${modelNums.length}` +
        (expectsUnit ? (hasUnit ? ' · jednotky uvedeny.' : ' · chybí jednotky.') : '.')
      : 'Úloha je převážně teoretická — porovnejte klíčové pojmy a logiku zdůvodnění se vzorem níže.';

  return {
    score,
    verdict,
    feedback:
      `Lokální porovnání (statický web bez serverové Gemini AI). Vzorové řešení pro vaši vlastní kontrolu:\n\n${model}`,
    calculationCheck,
    mistakes: mistakes.slice(0, 4),
    followUpTip: `${lesson.openTask.hint} (Pro podrobné slovní hodnocení přes Gemini AI spusťte verzi s Node.js serverem.)`,
  };
}

export function pickLocalAdaptiveQuestions(
  lesson: Lesson,
  existingIds: Set<string>,
  weakAreas: string[],
): QuizQuestion[] {
  const normWeak = weakAreas.map(normalizeText);
  const candidates: { q: QuizQuestion; priority: number }[] = [];

  for (const otherLesson of ALL_LESSONS) {
    if (otherLesson.id === lesson.id) continue;
    for (const q of otherLesson.quizQuestions) {
      if (existingIds.has(q.id)) continue;
      const qNorm = normalizeText(`${q.topicTag} ${q.question}`);
      let priority = 0;
      if (otherLesson.moduleId === lesson.moduleId) priority += 3;
      if (normWeak.some((w) => w && qNorm.includes(w.slice(0, Math.min(5, w.length))))) {
        priority += 5;
      }
      if (Math.abs(otherLesson.order - lesson.order) <= 2) priority += 1;
      candidates.push({ q, priority });
    }
  }

  candidates.sort((a, b) => b.priority - a.priority);
  return candidates.slice(0, 3).map(({ q }, idx) => ({
    ...q,
    id: `local-${Date.now()}-${idx}`,
  }));
}
