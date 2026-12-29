# EkonAkademie

Interaktivní česká webová aplikace pro výuku ekonomie na SŠ (Obchodní akademie) a VOŠ s 60minutovou simulací učitele, chronologickými osnovami, adaptivními kvízy, vyhodnocováním vlastních výpočtů pomocí Gemini AI, simulátorem vlastní firmy a lokálním ukládáním dat (`localStorage`).

## Spuštění na GitHub Pages (statický web zdarma)

Repozitář obsahuje připravené GitHub Actions v `.github/workflows/`:

1. **`ci.yml`** – při každém pushi a pull requestu zkontroluje TypeScript (`npm run lint`) a sestaví aplikaci (`npm run build`).
2. **`deploy-pages.yml`** – při každém pushi do větve `main` (nebo `master`) automaticky sestaví statickou verzi (`npm run build:pages`) a nasadí ji na **GitHub Pages**.

### Aktivace GitHub Pages (jednorázově)
1. V repozitáři na GitHubu otevřete **Settings → Pages**.
2. V části **Build and deployment → Source** vyberte **GitHub Actions**.
3. Po spuštění workflow **Nasazení na GitHub Pages** (záložka **Actions**) bude aplikace dostupná na vaší `github.io` adrese.

> **Poznámka k AI funkcím:** Na statickém GitHub Pages běží plně lokálně celá aplikace (osnovy, teorie, interaktivní grafy, 60minutový časovač, kvízy s vysvětlením, virtuální firma, denní výzvy, žebříček, tmavý/světlý režim i export CSV/JSON). Živé endpointy Gemini AI (`/api/ai/teacher`, `/api/ai/evaluate`, `/api/ai/quiz`) vyžadují spuštěný Node.js server s proměnnou `GEMINI_API_KEY`.

## Plný provoz včetně živého AI učitele (Node.js)

### Varianta A: Cloud hosting zdarma (Render)
Repozitář obsahuje `render.yaml`. Na [Render.com](https://render.com) vyberte **New → Blueprint**, připojte tento repozitář a v prostředí nastavte tajnou proměnnou `GEMINI_API_KEY` (nikdy ji nenahrávejte do GitHubu).

### Varianta B: Docker (Cloud Run / Railway / Fly.io)
Soubor `Dockerfile` sestaví kompletní Express server i frontend:

```bash
docker build -t ekonakademie .
docker run -p 3000:3000 -e GEMINI_API_KEY="VÁŠ_KLÍČ" ekonakademie
```

### Lokální vývoj

```bash
cp .env.example .env
# doplňte GEMINI_API_KEY do .env (soubor .env je ignorován v .gitignore)
npm install
npm run dev
```

Aplikace běží na `http://localhost:3000`.
