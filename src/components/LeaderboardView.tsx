import { Award, CheckCircle2, Trophy } from 'lucide-react';
import { AppState } from '../types';
import { BADGE_DEFS, buildLeaderboard, getLevelInfo } from '../utils/storage';

interface LeaderboardViewProps {
  state: AppState;
  onClaimChallenge: (challengeId: string) => void;
}

export function LeaderboardView({ state, onClaimChallenge }: LeaderboardViewProps) {
  const leaderboard = buildLeaderboard(state);
  const level = getLevelInfo(state.xp);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Žebříček, výzvy a odznaky
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Sledujte svůj postup, sbírejte XP a Ekonomické koruny (EK). Žebříček běží plně lokálně bez externího serveru (srovnání se simulovanými spolužáky).
        </p>
      </div>

      {/* Level Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Aktuální úroveň studenta
          </div>
          <div className="text-xl font-bold text-slate-900 dark:text-slate-50">
            Úroveň {level.level} · {level.title}
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Celkem {state.xp.toLocaleString('cs-CZ')} XP · Peněženka: {state.coins.toLocaleString('cs-CZ')} EK
          </div>
        </div>
        <div className="w-full sm:w-64 space-y-1.5">
          <div className="flex justify-between text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
            <span>Do úrovně {level.level + 1}</span>
            <span>{level.currentXp} / {level.nextLevelXp} XP</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-sky-600 dark:bg-sky-500 rounded-full"
              style={{ width: `${level.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Leaderboard Table */}
        <section className="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Třídní žebříček (lokální srovnání)
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <th className="pb-2 font-medium w-10 whitespace-nowrap">#</th>
                  <th className="pb-2 font-medium">Student</th>
                  <th className="pb-2 font-medium text-right whitespace-nowrap px-2">Lekce</th>
                  <th className="pb-2 font-medium text-right hidden sm:table-cell whitespace-nowrap px-2">Průměr</th>
                  <th className="pb-2 font-medium text-right whitespace-nowrap pl-2">Body (XP)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {leaderboard.map((entry, idx) => (
                  <tr
                    key={entry.id}
                    className={
                      entry.isCurrentUser ? 'bg-sky-50/70 dark:bg-sky-950/30 font-semibold' : ''
                    }
                  >
                    <td className="py-3 pr-2 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {idx + 1}.
                    </td>
                    <td className="py-3 pr-2">
                      <div className="text-slate-900 dark:text-slate-100">
                        {entry.name} {entry.isCurrentUser && '(Vy)'}
                      </div>
                      <div className="text-xs font-normal text-slate-500 dark:text-slate-400">
                        {entry.schoolClass}
                        {!entry.isCurrentUser && ' · simulovaný spolužák'}
                      </div>
                    </td>
                    <td className="py-3 px-2 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {entry.masteredLessons}
                    </td>
                    <td className="py-3 px-2 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 hidden sm:table-cell whitespace-nowrap">
                      {entry.avgGrade > 0 ? entry.avgGrade.toFixed(2) : '—'}
                    </td>
                    <td className="py-3 pl-2 text-right font-mono tabular-nums text-sky-700 dark:text-sky-400 whitespace-nowrap">
                      {entry.xp.toLocaleString('cs-CZ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Daily Challenges & Badges */}
        <div className="lg:col-span-5 min-w-0 space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Dnešní výzvy
            </h2>
            {state.dailyChallenges.map((ch) => {
              const done = ch.progress >= ch.target;
              return (
                <div
                  key={ch.id}
                  className="pb-3.5 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0"
                >
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-900 dark:text-slate-100">{ch.title}</span>
                    <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      {Math.min(ch.progress, ch.target)}/{ch.target}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{ch.description}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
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
                        className="px-3 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium cursor-pointer"
                      >
                        Vybrat odměnu
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 dark:text-slate-500">Nesplněno</span>
                    )}
                  </div>
                </div>
              );
            })}
          </section>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Odznaky ({state.badges.length}/{BADGE_DEFS.length})
              </h2>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {BADGE_DEFS.map((b) => {
                const earned = state.badges.includes(b.id);
                return (
                  <div key={b.id} className={`py-2.5 flex items-center justify-between gap-3 ${earned ? '' : 'opacity-55'}`}>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {b.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{b.description}</div>
                    </div>
                    <span
                      className={`text-xs font-mono shrink-0 whitespace-nowrap ${
                        earned ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {earned ? 'Získáno' : b.conditionLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
