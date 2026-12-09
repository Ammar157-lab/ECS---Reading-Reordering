import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import { AttemptRecord, Passage, PassageGenre } from '../types';
import { formatDuration } from '../utils/helpers';

interface ProgressViewProps {
  passages: Passage[];
  attempts: Record<number, AttemptRecord>;
  bookmarksCount: number;
  onOpenPassage: (passageId: number) => void;
  onClearProgress: () => void;
}

const GENRES: PassageGenre[] = [
  'Report',
  'Instructions',
  'Article',
  'Biography',
  'Process',
  'Notice',
];

export function ProgressView({
  passages,
  attempts,
  bookmarksCount,
  onOpenPassage,
  onClearProgress,
}: ProgressViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const stats = useMemo(() => {
    const attemptList = Object.values(attempts);
    const completedCount = attemptList.length;
    const masteredCount = attemptList.filter(
      (a) => a.correctCount === a.totalCount
    ).length;

    const totalQuestions = attemptList.reduce((acc, a) => acc + a.totalCount, 0);
    const totalCorrect = attemptList.reduce((acc, a) => acc + a.correctCount, 0);
    const avgAccuracy =
      totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const totalElapsed = attemptList.reduce(
      (acc, a) => acc + a.elapsedSeconds,
      0
    );
    const avgSeconds =
      completedCount > 0 ? Math.round(totalElapsed / completedCount) : 0;

    const sortedHistory = [...attemptList].sort(
      (a, b) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );

    return {
      completedCount,
      masteredCount,
      avgAccuracy,
      avgSeconds,
      sortedHistory,
    };
  }, [attempts]);

  const passageById = useMemo(() => {
    const map = new Map<number, Passage>();
    passages.forEach((p) => map.set(p.id, p));
    return map;
  }, [passages]);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-9">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Practice Progress & Accuracy
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your completion across all {passages.length} timed passages and revisit any sequence that needs another pass.
          </p>
        </div>

        {stats.completedCount > 0 && (
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <>
                <span className="text-xs font-medium text-rose-700">
                  Reset all saved scores?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearProgress();
                    setConfirmClear(false);
                  }}
                  className="rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-800"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset History</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* 4-Column KPI Strip */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Passages Attempted
          </p>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-slate-900">
            {stats.completedCount} / {passages.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.masteredCount} scored 100%
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Sentence Accuracy
          </p>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-slate-900">
            {stats.avgAccuracy}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Across all submitted slots
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Average Pace vs. 04:00
          </p>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-slate-900">
            {stats.completedCount > 0 ? formatDuration(stats.avgSeconds) : '--:--'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Target cap: 04:00 per passage
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Bookmarked Passages
          </p>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-slate-900">
            {bookmarksCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Saved for focused review
          </p>
        </div>
      </div>

      {/* Genre Breakdown */}
      <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display mb-4 text-base font-bold text-slate-900">
          Coverage by Text Genre
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GENRES.map((genre) => {
            const group = passages.filter((p) => p.genre === genre);
            const done = group.filter((p) => Boolean(attempts[p.id])).length;
            const pct = Math.round((done / group.length) * 100);
            return (
              <div
                key={genre}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900">{genre}</span>
                  <span className="font-mono-tabular text-slate-600">
                    {done} / {group.length} ({pct}%)
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-[#0F4C81] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Attempt History Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            Recent Submissions
          </h2>
        </div>

        {stats.sortedHistory.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              No passages submitted yet.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Complete any timed 4-minute reading in the Practice tab to record your score and review its rationale.
            </p>
            <button
              type="button"
              onClick={() => onOpenPassage(1)}
              className="mt-4 rounded-lg bg-[#0F4C81] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3A63]"
            >
              Start Passage 1
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">Passage</th>
                  <th className="px-4 py-3">Genre</th>
                  <th className="px-4 py-3">Score</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Outcome</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {stats.sortedHistory.map((record) => {
                  const p = passageById.get(record.passageId);
                  if (!p) return null;
                  const isPerfect = record.correctCount === record.totalCount;
                  return (
                    <tr key={record.passageId} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5 font-medium text-slate-900">
                        <span className="font-mono-tabular mr-2 text-xs text-slate-500">
                          #{String(p.id).padStart(2, '0')}
                        </span>
                        {p.title}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {p.genre}
                      </td>
                      <td className="font-mono-tabular px-4 py-3.5 text-xs font-semibold text-slate-900">
                        {record.correctCount} / {record.totalCount}
                      </td>
                      <td className="font-mono-tabular px-4 py-3.5 text-xs text-slate-600">
                        {formatDuration(record.elapsedSeconds)}
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        {isPerfect ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Mastered
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                            <Clock className="h-3.5 w-3.5" />
                            {record.timedOut ? 'Timed Out' : 'Needs Review'}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenPassage(p.id)}
                          className="text-xs font-semibold text-sky-800 hover:underline whitespace-nowrap"
                        >
                          Practice Again
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
