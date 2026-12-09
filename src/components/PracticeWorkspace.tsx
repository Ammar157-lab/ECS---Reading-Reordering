import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GripHorizontal,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { AttemptRecord, Passage, SentenceItem } from '../types';
import { formatDuration, shuffleItems } from '../utils/helpers';

const TIMER_LIMIT_SECONDS = 240; // 4 minutes per reading

interface PracticeWorkspaceProps {
  passage: Passage;
  totalPassages: number;
  isBookmarked: boolean;
  previousAttempt?: AttemptRecord;
  onToggleBookmark: (passageId: number) => void;
  onSaveAttempt: (record: AttemptRecord) => void;
  onSelectPassage: (passageId: number) => void;
}

type DragPayload =
  | { source: 'tray'; sentenceId: string }
  | { source: 'slot'; slotIndex: number; sentenceId: string };

export function PracticeWorkspace({
  passage,
  totalPassages,
  isBookmarked,
  previousAttempt,
  onToggleBookmark,
  onSaveAttempt,
  onSelectPassage,
}: PracticeWorkspaceProps) {
  const [trayOrder, setTrayOrder] = useState<SentenceItem[]>(() =>
    shuffleItems(passage.sentences)
  );
  const [slots, setSlots] = useState<(string | null)[]>(() =>
    Array(passage.sentences.length).fill(null)
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(TIMER_LIMIT_SECONDS);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [timedOut, setTimedOut] = useState<boolean>(false);
  const [elapsedOnSubmit, setElapsedOnSubmit] = useState<number>(0);

  const [dragPayload, setDragPayload] = useState<DragPayload | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [dragOverTray, setDragOverTray] = useState<boolean>(false);

  const [showStrategyTip, setShowStrategyTip] = useState<boolean>(false);
  const [incompleteNotice, setIncompleteNotice] = useState<boolean>(false);

  // Keep latest slots ref for auto-submit when timer hits 00:00
  const slotsRef = useRef(slots);
  slotsRef.current = slots;

  const sentenceMap = useMemo(() => {
    const map = new Map<string, SentenceItem>();
    passage.sentences.forEach((s) => map.set(s.id, s));
    return map;
  }, [passage]);

  const correctIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    passage.sentences.forEach((s, idx) => map.set(s.id, idx));
    return map;
  }, [passage]);

  // Reset workspace whenever passage changes
  useEffect(() => {
    setTrayOrder(shuffleItems(passage.sentences));
    setSlots(Array(passage.sentences.length).fill(null));
    setSecondsLeft(TIMER_LIMIT_SECONDS);
    setIsPaused(false);
    setSubmitted(false);
    setTimedOut(false);
    setElapsedOnSubmit(0);
    setDragPayload(null);
    setDragOverSlot(null);
    setDragOverTray(false);
    setIncompleteNotice(false);
  }, [passage]);

  const finalizeSubmission = useCallback(
    (finalSlots: (string | null)[], wasTimeout: boolean, elapsed: number) => {
      const correctCount = finalSlots.reduce((acc, id, idx) => {
        if (id && passage.sentences[idx]?.id === id) {
          return acc + 1;
        }
        return acc;
      }, 0);

      setSubmitted(true);
      setTimedOut(wasTimeout);
      setElapsedOnSubmit(elapsed);
      setIsPaused(true);
      setIncompleteNotice(false);

      onSaveAttempt({
        passageId: passage.id,
        correctCount,
        totalCount: passage.sentences.length,
        elapsedSeconds: elapsed,
        timedOut: wasTimeout,
        submittedAt: new Date().toISOString(),
        placedIds: finalSlots,
      });
    },
    [onSaveAttempt, passage]
  );

  // 4-minute countdown effect
  useEffect(() => {
    if (submitted || isPaused) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalizeSubmission(slotsRef.current, true, TIMER_LIMIT_SECONDS);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, isPaused, finalizeSubmission]);

  const handleReset = () => {
    setTrayOrder(shuffleItems(passage.sentences));
    setSlots(Array(passage.sentences.length).fill(null));
    setSecondsLeft(TIMER_LIMIT_SECONDS);
    setIsPaused(false);
    setSubmitted(false);
    setTimedOut(false);
    setElapsedOnSubmit(0);
    setIncompleteNotice(false);
  };

  const handleClearSlots = () => {
    if (submitted) return;
    setSlots(Array(passage.sentences.length).fill(null));
    setIncompleteNotice(false);
  };

  const placedSet = useMemo(() => {
    const set = new Set<string>();
    slots.forEach((id) => {
      if (id) set.add(id);
    });
    return set;
  }, [slots]);

  const availableTraySentences = useMemo(
    () => trayOrder.filter((s) => !placedSet.has(s.id)),
    [trayOrder, placedSet]
  );

  const filledCount = placedSet.size;
  const totalCount = passage.sentences.length;
  const allPlaced = filledCount === totalCount;

  // Click a tray sentence -> place into first empty slot
  const handlePlaceNextEmpty = (sentenceId: string) => {
    if (submitted) return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    setSlots((prev) => {
      const next = [...prev];
      next[emptyIdx] = sentenceId;
      return next;
    });
    setIncompleteNotice(false);
  };

  const handleRemoveFromSlot = (slotIndex: number) => {
    if (submitted) return;
    setSlots((prev) => {
      const next = [...prev];
      next[slotIndex] = null;
      return next;
    });
  };

  const handleMoveSlot = (fromIdx: number, direction: -1 | 1) => {
    if (submitted) return;
    const toIdx = fromIdx + direction;
    if (toIdx < 0 || toIdx >= slots.length) return;
    setSlots((prev) => {
      const next = [...prev];
      const temp = next[fromIdx];
      next[fromIdx] = next[toIdx];
      next[toIdx] = temp;
      return next;
    });
  };

  // Drag & Drop handlers
  const handleDragStartTray = (e: React.DragEvent, sentenceId: string) => {
    if (submitted) return;
    const payload: DragPayload = { source: 'tray', sentenceId };
    setDragPayload(payload);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify(payload));
  };

  const handleDragStartSlot = (
    e: React.DragEvent,
    slotIndex: number,
    sentenceId: string
  ) => {
    if (submitted) return;
    const payload: DragPayload = { source: 'slot', slotIndex, sentenceId };
    setDragPayload(payload);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify(payload));
  };

  const parsePayload = (e: React.DragEvent): DragPayload | null => {
    if (dragPayload) return dragPayload;
    try {
      const raw = e.dataTransfer.getData('text/plain');
      if (!raw) return null;
      return JSON.parse(raw) as DragPayload;
    } catch {
      return null;
    }
  };

  const handleDropOnSlot = (e: React.DragEvent, targetSlotIndex: number) => {
    e.preventDefault();
    setDragOverSlot(null);
    setDragOverTray(false);
    if (submitted) return;

    const payload = parsePayload(e);
    setDragPayload(null);
    if (!payload) return;

    setSlots((prev) => {
      const next = [...prev];
      if (payload.source === 'tray') {
        // Place tray card into targetSlotIndex (existing card in slot automatically returns to tray)
        next[targetSlotIndex] = payload.sentenceId;
      } else {
        // Swap between source slot and target slot
        const temp = next[targetSlotIndex];
        next[targetSlotIndex] = payload.sentenceId;
        next[payload.slotIndex] = temp;
      }
      return next;
    });
    setIncompleteNotice(false);
  };

  const handleDropOnTray = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverSlot(null);
    setDragOverTray(false);
    if (submitted) return;

    const payload = parsePayload(e);
    setDragPayload(null);
    if (!payload || payload.source !== 'slot') return;

    setSlots((prev) => {
      const next = [...prev];
      next[payload.slotIndex] = null;
      return next;
    });
  };

  const handleSubmit = () => {
    if (submitted) return;
    if (!allPlaced) {
      setIncompleteNotice(true);
      return;
    }
    const elapsed = TIMER_LIMIT_SECONDS - secondsLeft;
    finalizeSubmission(slots, false, elapsed);
  };

  // Timer status styling & explicit text label (no hue-only signaling)
  const timerState = useMemo(() => {
    if (submitted && timedOut) {
      return {
        label: 'Time Expired',
        classes: 'border-rose-300 bg-rose-50 text-rose-800',
      };
    }
    if (submitted) {
      return {
        label: 'Completed',
        classes: 'border-emerald-300 bg-emerald-50 text-emerald-800',
      };
    }
    if (secondsLeft <= 15) {
      return {
        label: 'Final seconds',
        classes: 'border-rose-300 bg-rose-50 text-rose-800',
      };
    }
    if (secondsLeft <= 60) {
      return {
        label: 'Under 1 min',
        classes: 'border-amber-300 bg-amber-50 text-amber-800',
      };
    }
    return {
      label: isPaused ? 'Paused' : '4:00 Limit',
      classes: 'border-slate-200 bg-white text-slate-800',
    };
  }, [secondsLeft, submitted, timedOut, isPaused]);

  const correctCount = useMemo(() => {
    if (!submitted) return 0;
    return slots.reduce((acc, id, idx) => {
      if (id && passage.sentences[idx]?.id === id) return acc + 1;
      return acc;
    }, 0);
  }, [submitted, slots, passage]);

  const accuracyPct = Math.round((correctCount / totalCount) * 100);

  // Map sentenceId -> where user placed it (1-indexed) for rationale comparison
  const userPlacedPosMap = useMemo(() => {
    const map = new Map<string, number>();
    slots.forEach((id, idx) => {
      if (id) map.set(id, idx + 1);
    });
    return map;
  }, [slots]);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Question Header Strip (mirrors official Reading Part 2 layout) */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Reading Part 2</span>
            <span aria-hidden="true">·</span>
            <span>{passage.genre}</span>
            <span aria-hidden="true">·</span>
            <span>{passage.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{totalCount} sentences</span>
            {previousAttempt && !submitted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700">
                  Last score: {previousAttempt.correctCount}/{previousAttempt.totalCount}
                </span>
              </>
            )}
          </div>
          <div className="mt-1 flex items-center gap-3">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Passage {passage.id} of {totalPassages}
            </h1>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onSelectPassage(passage.id - 1)}
                disabled={passage.id <= 1}
                aria-label="Previous passage"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectPassage(passage.id + 1)}
                disabled={passage.id >= totalPassages}
                aria-label="Next passage"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Controls: 4:00 Countdown Timer + Bookmark */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className={`flex items-center gap-2.5 rounded-lg border px-3 py-1.5 ${timerState.classes}`}
          >
            <Clock className="h-4 w-4 shrink-0" />
            <span className="font-mono-tabular text-base font-semibold">
              {formatDuration(secondsLeft)}
            </span>
            <span className="text-xs font-medium whitespace-nowrap">
              {timerState.label}
            </span>
            {!submitted && (
              <div className="ml-1 flex items-center gap-1 border-l border-current/20 pl-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume timer' : 'Pause timer'}
                  title={isPaused ? 'Resume timer' : 'Pause timer'}
                  className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-slate-900/5"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset passage and 4-minute timer"
                  title="Reset passage and 4-minute timer"
                  className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-slate-900/5"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(passage.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isBookmarked
                ? 'border-sky-700 bg-sky-50 text-sky-900'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-sky-700 text-sky-700' : ''}`}
            />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
        </div>
      </div>

      {/* Prompt Instruction Line */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px] font-semibold text-slate-800">
          {passage.promptInstruction}
        </p>
        <button
          type="button"
          onClick={() => setShowStrategyTip((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-800 hover:underline whitespace-nowrap shrink-0"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          <span>{showStrategyTip ? 'Hide pacing tip' : '30s pacing tip'}</span>
        </button>
      </div>

      {showStrategyTip && (
        <div className="mb-5 rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">Reading Part 2 Method: </span>
          Find the opening continuation first (no dangling back-reference), link each next card in ~30 seconds using pronouns (<em>this, they, it</em>), time/sequence words, and cause-effect cues, then read the full chain once before submitting.
        </div>
      )}

      {/* Main Split Workspace (Left: Reordering Canvas | Right: Adjacent Scrambled Cards OR Rationales) */}
      <div className="relative grid grid-cols-1 overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xs sm:grid-cols-12">
        {/* LEFT ZONE: Reordering Slots */}
        <div className="flex flex-col justify-between p-4 sm:col-span-6 sm:p-5">
          <div>
            <div className="mb-5">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {passage.title}
              </h2>
              <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3.5">
                <p className="text-xs font-medium text-slate-500">
                  Opening sentence (done for you)
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-900">
                  {passage.anchorSentence}
                </p>
              </div>
            </div>

            {/* Numbered Drop Slots */}
            <div className="space-y-2.5">
              {slots.map((placedId, idx) => {
                const sentence = placedId ? sentenceMap.get(placedId) : undefined;
                const isDragOver = dragOverSlot === idx;
                const correctPos = placedId ? correctIndexMap.get(placedId) : undefined;
                const isSlotCorrect =
                  submitted && placedId !== null && correctPos === idx;
                const isSlotWrong =
                  submitted && placedId !== null && correctPos !== idx;
                const isSlotMissing = submitted && placedId === null;

                let slotContainerStyle =
                  'border-dashed border-slate-300 bg-slate-50/70';
                if (isDragOver && !submitted) {
                  slotContainerStyle =
                    'border-solid border-sky-600 bg-sky-50/70 ring-2 ring-sky-600/15';
                } else if (sentence && !submitted) {
                  slotContainerStyle =
                    'border-solid border-slate-300 bg-white shadow-2xs hover:border-slate-400';
                } else if (isSlotCorrect) {
                  slotContainerStyle = 'border-solid border-emerald-400 bg-emerald-50/50';
                } else if (isSlotWrong || isSlotMissing) {
                  slotContainerStyle = 'border-solid border-rose-300 bg-rose-50/50';
                }

                return (
                  <div
                    key={`slot-${idx}`}
                    onDragOver={(e) => {
                      if (submitted) return;
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                      if (dragOverSlot !== idx) setDragOverSlot(idx);
                    }}
                    onDragLeave={() => {
                      if (dragOverSlot === idx) setDragOverSlot(null);
                    }}
                    onDrop={(e) => handleDropOnSlot(e, idx)}
                    className={`rounded-lg border transition-colors duration-150 ${slotContainerStyle}`}
                  >
                    {sentence ? (
                      <div
                        draggable={!submitted}
                        onDragStart={(e) => handleDragStartSlot(e, idx, sentence.id)}
                        onDragEnd={() => {
                          setDragPayload(null);
                          setDragOverSlot(null);
                          setDragOverTray(false);
                        }}
                        className={`flex items-start gap-3 px-3.5 py-3 ${
                          !submitted ? 'cursor-grab active:cursor-grabbing' : ''
                        }`}
                      >
                        <div className="mt-0.5 flex shrink-0 items-center gap-1.5">
                          {!submitted && (
                            <GripHorizontal className="h-4 w-4 text-slate-400" />
                          )}
                          <span className="font-mono-tabular inline-flex h-6 w-6 items-center justify-center rounded bg-slate-100 text-xs font-semibold text-slate-700">
                            {idx + 1}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-[15px] leading-relaxed text-slate-900">
                            {sentence.text}
                          </p>
                          {submitted && (
                            <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold">
                              {isSlotCorrect ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Correct position (#{idx + 1})
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-rose-700">
                                  <XCircle className="h-3.5 w-3.5" />
                                  Placed #{idx + 1} · Correct is #
                                  {(correctPos ?? 0) + 1}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {!submitted && (
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleMoveSlot(idx, -1)}
                              disabled={idx === 0}
                              aria-label={`Move sentence ${idx + 1} up`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveSlot(idx, 1)}
                              disabled={idx === slots.length - 1}
                              aria-label={`Move sentence ${idx + 1} down`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveFromSlot(idx)}
                              aria-label={`Remove sentence ${idx + 1} back to tray`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex min-h-[54px] items-center gap-3 px-3.5 py-3">
                        <span className="font-mono-tabular inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-slate-200 bg-white text-xs font-medium text-slate-500">
                          {idx + 1}
                        </span>
                        {isSlotMissing ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                            <AlertCircle className="h-3.5 w-3.5" />
                            Unplaced before time expired · Correct sentence is #
                            {idx + 1}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            {isDragOver
                              ? 'Release to place sentence here'
                              : 'Drop sentence here or click a card on the right'}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left Footer Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <div className="flex items-center gap-3">
              {!submitted ? (
                <>
                  <button
                    type="button"
                    onClick={handleClearSlots}
                    disabled={filledCount === 0}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                  >
                    Clear Slots
                  </button>
                  <span className="font-mono-tabular text-xs text-slate-500">
                    {filledCount} / {totalCount} placed
                  </span>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Try Again (Reset 4:00)</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {!submitted ? (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className={`rounded-lg px-5 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${
                    allPlaced
                      ? 'bg-[#0F4C81] hover:bg-[#0B3A63]'
                      : 'bg-slate-700 hover:bg-slate-800'
                  }`}
                >
                  Submit Order
                </button>
              ) : (
                passage.id < totalPassages && (
                  <button
                    type="button"
                    onClick={() => onSelectPassage(passage.id + 1)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F4C81] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3A63] whitespace-nowrap shrink-0"
                  >
                    <span>Next Passage</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )
              )}
            </div>
          </div>

          {incompleteNotice && !submitted && (
            <p className="mt-2.5 text-xs font-medium text-amber-700">
              Please place all {totalCount} sentences into the numbered slots before submitting ({totalCount - filledCount} remaining).
            </p>
          )}
        </div>

        {/* RIGHT ZONE: Adjacent Scrambled Card Tray (pre-submit) OR Coherent Passage & Rationales (post-submit) */}
        <div
          onDragOver={(e) => {
            if (submitted) return;
            e.preventDefault();
            if (!dragOverTray) setDragOverTray(true);
          }}
          onDragLeave={() => setDragOverTray(false)}
          onDrop={handleDropOnTray}
          className={`relative border-t border-slate-200 bg-[#F1F5F9] p-4 sm:col-span-6 sm:border-t-0 sm:border-l sm:p-5 transition-colors ${
            dragOverTray ? 'bg-sky-50' : ''
          }`}
        >
          {/* Subtle seam directional indicator (mirrors reference exam layout) */}
          {!submitted && (
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-1/2 -left-[7px] h-3.5 w-3.5 -translate-y-1/2 rotate-45 border-b border-l border-slate-300 bg-[#F1F5F9]"
            />
          )}

          {!submitted ? (
            <div className="sm:sticky sm:top-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Scrambled sentences
                </h3>
                <span className="font-mono-tabular text-xs text-slate-500">
                  {availableTraySentences.length} remaining
                </span>
              </div>

              {availableTraySentences.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-white/70 px-4 py-10 text-center">
                  <p className="text-sm font-medium text-slate-800">
                    All {totalCount} sentences are placed.
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Read through your sequence on the left to verify pronoun and time links, then click Submit Order.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {availableTraySentences.map((item) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) => handleDragStartTray(e, item.id)}
                      onDragEnd={() => {
                        setDragPayload(null);
                        setDragOverSlot(null);
                        setDragOverTray(false);
                      }}
                      onClick={() => handlePlaceNextEmpty(item.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handlePlaceNextEmpty(item.id);
                        }
                      }}
                      className="group cursor-grab active:cursor-grabbing rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 shadow-2xs transition-all duration-150 hover:border-sky-600 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-sky-700"
                    >
                      <div className="mb-1 flex justify-center">
                        <GripHorizontal className="h-4 w-4 text-slate-400 group-hover:text-sky-700" />
                      </div>
                      <p className="text-[14.5px] leading-snug text-slate-900">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* POST-SUBMISSION: Score, Coherent Passage, Correct Order & Detailed Cohesion Rationales */
            <div className="space-y-4">
              {/* Score & Macro Summary */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {correctCount === totalCount ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-amber-600" />
                    )}
                    <span className="font-display text-base font-bold text-slate-900">
                      {correctCount} / {totalCount} Correct ({accuracyPct}%)
                    </span>
                  </div>
                  <div className="font-mono-tabular flex items-center gap-2 text-xs text-slate-600">
                    <span>Time {formatDuration(elapsedOnSubmit)} / 04:00</span>
                    {timedOut && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-rose-700">
                          Timed out
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {passage.overallSummary}
                </p>
              </div>

              {/* Full Coherent Passage in Exact Order */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-sky-900">
                  Complete Coherent Passage (Correct Order)
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-900">
                  <span className="font-semibold">{passage.anchorSentence}</span>{' '}
                  {passage.sentences.map((s) => s.text).join(' ')}
                </p>
              </div>

              {/* Correct Order & Sentence-by-Sentence Rationale */}
              <div>
                <h3 className="font-display mb-2.5 text-sm font-bold text-slate-900">
                  Correct Order &amp; Cohesion Rationale
                </h3>
                <div className="space-y-2.5">
                  {passage.sentences.map((s, correctIdx) => {
                    const userPos = userPlacedPosMap.get(s.id);
                    const isMatched = userPos === correctIdx + 1;

                    return (
                      <div
                        key={s.id}
                        className="rounded-lg border border-slate-200 bg-white p-3.5"
                      >
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono-tabular font-bold text-sky-900">
                              Position {correctIdx + 1}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="font-medium text-slate-600">
                              {s.clueType}
                            </span>
                          </div>
                          {isMatched ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Matched
                            </span>
                          ) : userPos ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                              <XCircle className="h-3.5 w-3.5" />
                              You placed #{userPos}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                              <AlertCircle className="h-3.5 w-3.5" />
                              Unplaced
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-medium leading-relaxed text-slate-900">
                          {s.text}
                        </p>
                        <p className="mt-2 border-t border-slate-100 pt-2 text-xs leading-relaxed text-slate-600">
                          <span className="font-semibold text-slate-800">
                            Rationale:{' '}
                          </span>
                          {s.rationale}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
