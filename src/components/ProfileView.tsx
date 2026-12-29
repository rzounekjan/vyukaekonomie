import { useRef, useState } from 'react';
import { Download, Moon, Sun, Trash2, Upload } from 'lucide-react';
import { AppState, StudentProfile, ThemeMode } from '../types';
import { exportGradesCsv, exportProfileJson } from '../utils/storage';

interface ProfileViewProps {
  state: AppState;
  onUpdateProfile: (profile: Partial<StudentProfile>) => void;
  onSetTheme: (theme: ThemeMode) => void;
  onImportState: (next: AppState) => void;
  onResetAll: () => void;
}

export function ProfileView({
  state,
  onUpdateProfile,
  onSetTheme,
  onImportState,
  onResetAll,
}: ProfileViewProps) {
  const [name, setName] = useState(state.profile.name);
  const [schoolClass, setSchoolClass] = useState(state.profile.schoolClass);
  const [targetExam, setTargetExam] = useState(state.profile.targetExam);
  const [bakalariUrl, setBakalariUrl] = useState(state.profile.bakalariUrl);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleSaveProfile = () => {
    onUpdateProfile({
      name: name.trim() || 'Student',
      schoolClass: schoolClass.trim() || 'OA',
      targetExam,
      bakalariUrl: bakalariUrl.trim(),
    });
    setSavedNotice('Profil a lokální nastavení byly uloženy.');
    setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as AppState;
      if (!parsed || typeof parsed !== 'object' || !parsed.profile || !parsed.company) {
        throw new Error('Soubor nemá platnou strukturu zálohy EkonAkademie.');
      }
      onImportState(parsed);
      setName(parsed.profile.name);
      setSchoolClass(parsed.profile.schoolClass);
      setTargetExam(parsed.profile.targetExam);
      setSavedNotice('Záloha profilu byla úspěšně obnovena.');
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Nepodařilo se načíst záložní soubor.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Profil, synchronizace a Bakaláři
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Všechna data jsou ukládána výhradně lokálně v paměti vašeho prohlížeče. Pro přenos mezi zařízeními použijte zálohu JSON.
        </p>
      </div>

      {/* Profile Settings */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Údaje studenta
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-xs">
            <span className="text-slate-600 dark:text-slate-400">Jméno a příjmení</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="block text-xs">
            <span className="text-slate-600 dark:text-slate-400">Třída / ročník</span>
            <input
              type="text"
              value={schoolClass}
              onChange={(e) => setSchoolClass(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </label>
        </div>

        <label className="block text-xs">
          <span className="text-slate-600 dark:text-slate-400">Cílová zkouška</span>
          <select
            value={targetExam}
            onChange={(e) => setTargetExam(e.target.value as StudentProfile['targetExam'])}
            className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
          >
            <option value="Maturita z ekonomie">Maturita z ekonomie</option>
            <option value="Absolutorium VOŠ">Absolutorium VOŠ</option>
            <option value="Přijímací zkoušky na VŠE">Přijímací zkoušky na VŠE</option>
          </select>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            onClick={handleSaveProfile}
            className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
          >
            Uložit profil
          </button>
          {savedNotice && (
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {savedNotice}
            </span>
          )}
        </div>
      </section>

      {/* Theme Mode */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Vzhled rozhraní
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Přepněte mezi světlým a tmavým režimem.
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800">
          <button
            onClick={() => onSetTheme('light')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              state.theme === 'light'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Světlý</span>
          </button>
          <button
            onClick={() => onSetTheme('dark')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              state.theme === 'dark'
                ? 'bg-slate-900 text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Tmavý</span>
          </button>
        </div>
      </section>

      {/* Bakaláři & Export */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Školní systém Bakaláři a export známek
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-words">
          Systém <strong>Bakaláři API v3</strong> je zdarma dostupný pro školy, které jej mají povolené, ale vyžaduje adresu vaší školy a přímou autorizaci (z důvodu autonomního lokálního provozu a bezpečnosti neukládáme hesla do prohlížeče). Níže si můžete uložit adresu školních Bakalářů jako záložku a kdykoli exportovat všechny získané známky do formátu <strong>CSV</strong> (otevře se v Excelu) pro učitele nebo vlastní evidenci.
        </p>

        <label className="block text-xs">
          <span className="text-slate-600 dark:text-slate-400">
            Adresa školního portálu Bakaláři (volitelné, ukládá se jen lokálně)
          </span>
          <input
            type="url"
            value={bakalariUrl}
            onChange={(e) => setBakalariUrl(e.target.value)}
            placeholder="https://vasaskola.bakalari.cz"
            className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
          />
        </label>

        <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1">
          <button
            onClick={() => exportGradesCsv(state)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Exportovat známky (CSV)</span>
          </button>
          <button
            onClick={() => exportProfileJson(state)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Stáhnout zálohu profilu (JSON)</span>
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Upload className="w-4 h-4 shrink-0" />
            <span>Obnovit ze zálohy (JSON)</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        {importError && (
          <div className="text-xs text-red-700 dark:text-red-400">{importError}</div>
        )}
      </section>

      {/* Danger zone */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Smazat lokální pokrok
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Vrátí profil, známky i virtuální firmu do výchozího stavu.
          </p>
        </div>

        {confirmReset ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setConfirmReset(false);
                onResetAll();
              }}
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
            >
              Potvrdit smazání
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              Zrušit
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-200 dark:border-red-900 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-medium cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Resetovat data</span>
          </button>
        )}
      </section>
    </div>
  );
}
