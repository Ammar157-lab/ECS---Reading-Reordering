import { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Clock, Search } from 'lucide-react';
import { AttemptRecord, Passage, PassageGenre } from '../types';
import { formatDuration } from '../utils/helpers';

interface PassageBankProps {
  passages: Passage[];
  attempts: Record<number, AttemptRecord>;
  bookmarks: number[];
  activePassageId: number;
  onOpenPassage: (passageId: number) => void;
  onToggleBookmark: (passageId: number) => void;
}

type StatusFilter = 'all' | 'unsolved' | 'mastered' | 'review' | 'bookmarked';
type GenreFilter = 'all' | PassageGenre;

const GENRES: GenreFilter[] = [
  'all',
  'Report',
  'Instructions',
  'Article',
  'Biography',
  'Process',
  'Notice',
];

export function PassageBank({
  passages,
  attempts,
  bookmarks,
  activePassageId,
  onOpenPassage,
  onToggleBookmark,
}: PassageBankProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [genreFilter, setGenreFilter] = useState<GenreFilter>('all');
  const [query, setQuery] = useState('');

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const counts = useMemo(() => {
    let unsolved = 0;
    let mastered = 0;
    let review = 0;
    passages.forEach((p) => {
      const a = attempts[p.id];
      if (!a) {
        unsolved += 1;
      } else if (a.correctCount === a.totalCount) {
        mastered += 1;
      } else {
        review += 1;
      }
    });
    return {
      all: passages.length,
      unsolved,
      mastered,
      review,
      bookmarked: bookmarks.length,
    };
  }, [passages, attempts, bookmarks.length]);

  const filteredPassages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return passages.filter((p) => {
      const attempt = attempts[p.id];
      if (statusFilter === 'unsolved' && attempt) return false;
      if (
        statusFilter === 'mastered' &&
        (!attempt || attempt.correctCount !== attempt.totalCount)
      ) {
        return false;
      }
      if (
        statusFilter === 'review' &&
        (!attempt || attempt.correctCount === attempt.totalCount)
      ) {
        return false;
      }
      if (statusFilter === 'bookmarked' && !bookmarkSet.has(p.id)) return false;

      if (genreFilter !== 'all' && p.genre !== genreFilter) return false;

      if (q) {
        const hay = `${p.title} ${p.genre} ${p.anchorSentence}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [passages, attempts, statusFilter, genreFilter, bookmarkSet, query]);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-7 sm:px-6 sm:py-9">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Passage Bank ({passages.length} Timed Readings)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Every passage contains 6 to 8 orderable sentences with a 4-minute countdown and step-by-step cohesion rationales.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search passages by title or topic..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
          />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/75 p-1">
          {(
            [
              { id: 'all', label: `All (${counts.all})` },
              { id: 'unsolved', label: `Unsolved (${counts.unsolved})` },
              { id: 'mastered', label: `Mastered (${counts.mastered})` },
              { id: 'review', label: `Needs Review (${counts.review})` },
              { id: 'bookmarked', label: `Bookmarked (${counts.bookmarked})` },
            ] as { id: StatusFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/75 p-1">
          {GENRES.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setGenreFilter(genre)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                genreFilter === genre
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {genre === 'all' ? 'All Genres' : genre}
            </button>
          ))}
        </div>
      </div>

      {/* Passage Grid */}
      {filteredPassages.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <p className="text-sm font-semibold text-slate-900">
            No passages match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setGenreFilter('all');
              setQuery('');
            }}
            className="mt-3 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPassages.map((p) => {
            const attempt = attempts[p.id];
            const isMastered =
              attempt && attempt.correctCount === attempt.totalCount;
            const isActive = p.id === activePassageId;
            const isMarked = bookmarkSet.has(p.id);

            return (
              <div
                key={p.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-5 transition-colors ${
                  isActive
                    ? 'border-sky-700 ring-1 ring-sky-700/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-tabular font-semibold text-slate-700">
                        #{String(p.id).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{p.genre}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {p.sentences.length} sentences
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(p.id)}
                      aria-label={
                        isMarked ? 'Remove bookmark' : 'Bookmark passage'
                      }
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <Bookmark
                        className={`h-4 w-4 ${
                          isMarked ? 'fill-sky-700 text-sky-700' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <h2 className="font-display mt-2 text-base font-bold text-slate-900">
                    {p.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {p.anchorSentence}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                  <div className="text-xs">
                    {attempt ? (
                      <div className="flex items-center gap-1.5 font-medium">
                        {isMastered ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Clock className="h-3.5 w-3.5 text-amber-600" />
                        )}
                        <span
                          className={
                            isMastered ? 'text-emerald-700' : 'text-amber-700'
                          }
                        >
                          {attempt.correctCount}/{attempt.totalCount}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="font-mono-tabular text-slate-500">
                          {formatDuration(attempt.elapsedSeconds)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-slate-500">
                        {p.difficulty} · 04:00 timer
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPassage(p.id)}
                    className="rounded-lg bg-[#0F4C81] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B3A63] whitespace-nowrap shrink-0"
                  >
                    {attempt ? 'Practice Again' : 'Start Reading'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
