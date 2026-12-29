import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const MODEL_NAME = 'gemini-helium';

function ensureApiKey(res: Response): boolean {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error:
        'AI učitel nyní není nakonfigurován (chybí klíč GEMINI_API_KEY). Zkontrolujte nastavení v panelu Settings > Secrets.',
    });
    return false;
  }
  return true;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Neplatný nebo neautorizovaný API klíč. Zkontrolujte jej v panelu Settings > Secrets.',
    };
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Dočasně byl překročen limit požadavků na AI službu. Zkuste to prosím za chvíli.',
    };
  }
  return {
    status: 500,
    message: `Chyba při komunikaci s AI učitelem: ${msg.slice(0, 180)}`,
  };
}

function extractText(val: unknown, fallback = '', maxLen = 4000): string {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

function isOriginAllowed(origin: string): boolean {
  if (ALLOWED_ORIGINS.length > 0 && ALLOWED_ORIGINS.includes(origin)) {
    return true;
  }
  try {
    const parsed = new URL(origin);
    if (parsed.protocol === 'https:' && parsed.hostname.endsWith('.github.io')) {
      return true;
    }
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.use('/api', (req, res, next) => {
    const origin = req.headers.origin;
    if (typeof origin === 'string' && isOriginAllowed(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(
        process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY',
      ),
    });
  });

  // 1. Live Czech classroom teacher explanation & Q&A
  app.post('/api/ai/teacher', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;

    const lessonTitle = extractText(req.body?.lessonTitle, 'Základy ekonomie', 160);
    const moduleTitle = extractText(req.body?.moduleTitle, 'Ekonomie', 160);
    const lessonSummary = extractText(req.body?.lessonSummary, '', 1200);
    const studentMessage = extractText(req.body?.studentMessage, '', 1500);
    const weakAreasRaw = Array.isArray(req.body?.weakAreas) ? req.body.weakAreas : [];
    const weakAreas = weakAreasRaw
      .filter((x: unknown) => typeof x === 'string')
      .slice(0, 6)
      .map((x: string) => x.slice(0, 120));
    const historyRaw = Array.isArray(req.body?.history) ? req.body.history : [];
    const historyText = historyRaw
      .slice(-6)
      .map((m: { role?: string; text?: string }) =>
        `${m.role === 'teacher' ? 'Učitel' : 'Student'}: ${extractText(m.text, '', 500)}`,
      )
      .join('\n');

    if (!studentMessage) {
      res.status(400).json({ error: 'Zadejte prosím dotaz nebo zprávu pro učitele.' });
      return;
    }

    const systemInstruction = `Jsi Ing. Karel Novotný, zkušený, laskavý a důsledný středoškolský a VOŠ učitel ekonomie na české obchodní akademii.
Mluvíš přirozenou, srozumitelnou, profesionální češtinou přesně podle českých učebnic ekonomie (např. Klínský–Münch, Synek, Samuelson–Nordhaus pro SŠ/VOŠ, platná česká legislativa: DPH 21 % / 12 %, daň z příjmu PO 21 %, FO 15 % / 23 %).
Právě učíš modul „${moduleTitle}“, lekci „${lessonTitle}“.
Stručný přehled probírané látky: ${lessonSummary}.
${weakAreas.length > 0 ? `Slabá místa studenta z předchozích hodin (přirozeně na ně navazuj): ${weakAreas.join(', ')}.` : ''}
Odpovídej výstižně (cca 3–7 vět nebo přehledné odrážky bez zbytečné vaty), uváděj konkrétní české příklady v Kč, jasné vzorce a občas se studenta krátce doptáš, zda postupu rozumí, jako ve skutečné 60minutové hodině.`;

    const prompt = historyText
      ? `Dosavadní rozhovor v hodině:\n${historyText}\n\nNová zpráva studenta:\n${studentMessage}`
      : `Student v hodině říká:\n${studentMessage}`;

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'AI učitel vrátil prázdnou odpověď. Zkuste dotaz zopakovat.' });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 2. Open-ended answer & calculation evaluator
  app.post('/api/ai/evaluate', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;

    const lessonTitle = extractText(req.body?.lessonTitle, '', 160);
    const questionPrompt = extractText(req.body?.questionPrompt, '', 1000);
    const modelSolution = extractText(req.body?.modelSolution, '', 1500);
    const rubric = extractText(req.body?.rubric, '', 1000);
    const studentAnswer = extractText(req.body?.studentAnswer, '', 3000);

    if (!questionPrompt || !studentAnswer) {
      res.status(400).json({ error: 'Chybí zadání úlohy nebo odpověď studenta.' });
      return;
    }

    const systemInstruction = `Jsi Ing. Karel Novotný, český učitel ekonomie na SŠ a VOŠ.
Právě známkuješ vlastní písemnou odpověď a případné výpočty studenta k úloze z lekce „${lessonTitle}“.
Buď spravedlivý, pedagogicky povzbudivý, ale přesný: kontroluj ekonomickou logiku, správnost vzorců, jednotky (Kč, %, ks) i závěrečný výpočet.
Vše piš perfektní češtinou. Vrátíš výhradně požadovaný JSON objekt.`;

    const prompt = `Zadání úlohy:
${questionPrompt}

Vzorové řešení / správný postup:
${modelSolution}

Hodnotící kritéria:
${rubric || 'Správnost ekonomického pojmu, logický postup, přesný výpočet včetně jednotek.'}

Odpověď studenta (vlastní slova a výpočty):
${studentAnswer}

Vyhodnoť tuto odpověď studenta na škále 0 až 100 %, uveď verdikt, podrobnou zpětnou vazbu, kontrolu výpočtu, konkrétní chyby/chybějící pojmy (max 4 krátké body pro opakování v příští hodině) a stručný tip pro zlepšení.`;

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'medium' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              score: {
                type: 'integer',
                description: 'Hodnocení v procentech 0 až 100.',
              },
              verdict: {
                type: 'string',
                description: 'Jedno z: Výborně, Částečně správně, K dopracování.',
              },
              feedback: {
                type: 'string',
                description: 'Srozumitelná zpětná vazba učitele v češtině (3-6 vět).',
              },
              calculationCheck: {
                type: 'string',
                description: 'Krátká kontrola výpočtu a jednotek nebo poznámka, že šlo o teoretickou otázku.',
              },
              mistakes: {
                type: 'array',
                items: { type: 'string' },
                description: 'Konkrétní chyby nebo chybějící body k procvičení v příští hodině (0 až 4 položky).',
              },
              followUpTip: {
                type: 'string',
                description: 'Praktická rada do praxe nebo k maturitě/absolutoriu (1-2 věty).',
              },
            },
            required: ['score', 'verdict', 'feedback', 'calculationCheck', 'mistakes', 'followUpTip'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'AI hodnocení vrátilo prázdnou odpověď.' });
        return;
      }

      const parsed = JSON.parse(raw);
      const safeScore = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
      res.json({
        score: safeScore,
        verdict:
          parsed.verdict === 'Výborně' ||
          parsed.verdict === 'Částečně správně' ||
          parsed.verdict === 'K dopracování'
            ? parsed.verdict
            : safeScore >= 80
              ? 'Výborně'
              : safeScore >= 50
                ? 'Částečně správně'
                : 'K dopracování',
        feedback: String(parsed.feedback || ''),
        calculationCheck: String(parsed.calculationCheck || ''),
        mistakes: Array.isArray(parsed.mistakes)
          ? parsed.mistakes.slice(0, 4).map((m: unknown) => String(m))
          : [],
        followUpTip: String(parsed.followUpTip || ''),
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 3. Adaptive quiz generator targeting weak spots
  app.post('/api/ai/quiz', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;

    const lessonTitle = extractText(req.body?.lessonTitle, '', 160);
    const lessonSummary = extractText(req.body?.lessonSummary, '', 1000);
    const weakAreasRaw = Array.isArray(req.body?.weakAreas) ? req.body.weakAreas : [];
    const weakAreas = weakAreasRaw
      .filter((x: unknown) => typeof x === 'string')
      .slice(0, 5)
      .map((x: string) => x.slice(0, 120));

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: `Vytvoř 3 nové středoškolské/VOŠ kvízové otázky z ekonomie k lekci „${lessonTitle}“.
Stručný obsah lekce: ${lessonSummary}.
${weakAreas.length > 0 ? `Přednostně se zaměř na tato slabá místa studenta: ${weakAreas.join(', ')}.` : ''}
Každá otázka má přesně 4 možnosti odpovědi, právě jednu správnou (index 0–3), srozumitelné vysvětlení a označení tématu. Využívej české prostředí a měnu Kč.`,
        system_instruction:
          'Jsi český učitel ekonomie na obchodní akademii a VOŠ. Tvoříš přesné, odborně bezchybné kvízové otázky podle českých osnov.',
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                question: { type: 'string' },
                options: {
                  type: 'array',
                  items: { type: 'string' },
                },
                correctIndex: { type: 'integer' },
                explanation: { type: 'string' },
                topicTag: { type: 'string' },
              },
              required: ['question', 'options', 'correctIndex', 'explanation', 'topicTag'],
            },
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'Nepodařilo se vygenerovat adaptivní otázky.' });
        return;
      }
      const items = JSON.parse(raw);
      if (!Array.isArray(items)) {
        res.status(502).json({ error: 'AI vrátilo neočekávaný formát otázek.' });
        return;
      }

      const sanitized = items
        .filter((q) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length === 4)
        .slice(0, 3)
        .map((q, idx) => ({
          id: `ai-${Date.now()}-${idx}`,
          question: String(q.question),
          options: q.options.slice(0, 4).map((o: unknown) => String(o)),
          correctIndex: Math.max(0, Math.min(3, Number(q.correctIndex) || 0)),
          explanation: String(q.explanation || ''),
          topicTag: String(q.topicTag || lessonTitle),
          difficulty: 'stredni',
        }));

      res.json({ questions: sanitized });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EkonAkademie server běží na http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Chyba při spouštění serveru:', err);
  process.exit(1);
});
