/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useMemo, useState } from 'react';
import { PassageBank } from './components/PassageBank';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { ProgressView } from './components/ProgressView';
import { StrategyGuide } from './components/StrategyGuide';
import { TopBar } from './components/TopBar';
import { PASSAGES } from './data/passages';
import { AppView, AttemptRecord } from './types';
import {
  clearAllAttempts,
  loadAttempts,
  loadBookmarks,
  loadLastPassageId,
  saveAttempt,
  saveBookmarks,
  saveLastPassageId,
} from './utils/storage';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('practice');
  const [activePassageId, setActivePassageId] = useState<number>(() => {
    const saved = loadLastPassageId();
    return saved <= PASSAGES.length ? saved : 1;
  });
  const [attempts, setAttempts] = useState<Record<number, AttemptRecord>>(() =>
    loadAttempts()
  );
  const [bookmarks, setBookmarks] = useState<number[]>(() => loadBookmarks());

  const activePassage = useMemo(
    () => PASSAGES.find((p) => p.id === activePassageId) ?? PASSAGES[0],
    [activePassageId]
  );

  const handleSelectPassage = useCallback((passageId: number) => {
    const clamped = Math.max(1, Math.min(PASSAGES.length, passageId));
    setActivePassageId(clamped);
    saveLastPassageId(clamped);
    setActiveView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleBookmark = useCallback((passageId: number) => {
    setBookmarks((prev) => {
      const next = prev.includes(passageId)
        ? prev.filter((id) => id !== passageId)
        : [...prev, passageId];
      saveBookmarks(next);
      return next;
    });
  }, []);

  const handleSaveAttempt = useCallback((record: AttemptRecord) => {
    const updated = saveAttempt(record);
    setAttempts(updated);
  }, []);

  const handleClearProgress = useCallback(() => {
    clearAllAttempts();
    setAttempts({});
  }, []);

  const handleNextUnsolved = useCallback(() => {
    const unsolvedAfterCurrent = PASSAGES.find(
      (p) => p.id > activePassageId && !attempts[p.id]
    );
    const anyUnsolved =
      unsolvedAfterCurrent ?? PASSAGES.find((p) => !attempts[p.id]);
    if (anyUnsolved) {
      handleSelectPassage(anyUnsolved.id);
    } else {
      const nextId = activePassageId < PASSAGES.length ? activePassageId + 1 : 1;
      handleSelectPassage(nextId);
    }
  }, [activePassageId, attempts, handleSelectPassage]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar
        activeView={activeView}
        onNavigate={setActiveView}
        onNextUnsolved={handleNextUnsolved}
      />

      <main className="flex-1">
        {activeView === 'practice' && (
          <PracticeWorkspace
            key={activePassage.id}
            passage={activePassage}
            totalPassages={PASSAGES.length}
            isBookmarked={bookmarks.includes(activePassage.id)}
            previousAttempt={attempts[activePassage.id]}
            onToggleBookmark={handleToggleBookmark}
            onSaveAttempt={handleSaveAttempt}
            onSelectPassage={handleSelectPassage}
          />
        )}

        {activeView === 'bank' && (
          <PassageBank
            passages={PASSAGES}
            attempts={attempts}
            bookmarks={bookmarks}
            activePassageId={activePassage.id}
            onOpenPassage={handleSelectPassage}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeView === 'strategy' && (
          <StrategyGuide onStartPractice={() => setActiveView('practice')} />
        )}

        {activeView === 'progress' && (
          <ProgressView
            passages={PASSAGES}
            attempts={attempts}
            bookmarksCount={bookmarks.length}
            onOpenPassage={handleSelectPassage}
            onClearProgress={handleClearProgress}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs text-slate-500 sm:px-6">
          <span>Reading Order Studio · {PASSAGES.length} Timed Passages</span>
          <span>4:00 Countdown per Reading · Cohesion Rationale Feedback</span>
        </div>
      </footer>
    </div>
  );
}
