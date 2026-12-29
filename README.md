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

> **Poznámka k AI funkcím:** Bez připojeného backendu běží na GitHub Pages automaticky lokální režim z učebnice (odpovědi ze sekcí lekce, kontrola výpočtů podle vzoru a opakovací otázky z vestavěné banky). Pro **skutečnou živou Gemini AI přímo na vašem GitHub Pages webu** postupujte podle 3 kroků níže.

## Plný provoz včetně živého AI učitele (zdarma)

### Propojení GitHub Pages se živou Gemini AI (Render, 3 kroky)
1. Na [Render.com](https://render.com) vytvořte bezplatný účet, klikněte na **New → Blueprint** a vyberte tento GitHub repozitář (použije připravený `render.yaml`).
2. V Renderu doplňte proměnnou prostředí `GEMINI_API_KEY` (zdarma z [Google AI Studio](https://aistudio.google.com/apikey); nikdy ji nedávejte do GitHubu) a zkopírujte vygenerovanou URL serveru (např. `https://ekonakademie.onrender.com`).
3. Na GitHubu otevřete **Settings → Secrets and variables → Actions → Variables**, přidejte proměnnou `VITE_API_BASE_URL` s tou URL adresou a znovu spusťte workflow **Nasazení na GitHub Pages**. Server už má povolené CORS pro všechny `*.github.io` adresy.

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
