export type PassageGenre =
  | 'Report'
  | 'Instructions'
  | 'Article'
  | 'Biography'
  | 'Process'
  | 'Notice';

export type PassageDifficulty = 'Standard' | 'Intermediate' | 'Advanced';

export type ClueType =
  | 'Opening Link'
  | 'Pronoun Reference'
  | 'Sequence / Time'
  | 'Cause & Effect'
  | 'Example / Detail'
  | 'Contrast / Shift'
  | 'Conclusion';

export interface SentenceItem {
  id: string;
  text: string;
  clueType: ClueType;
  rationale: string;
}

export interface Passage {
  id: number;
  title: string;
  genre: PassageGenre;
  difficulty: PassageDifficulty;
  promptInstruction: string;
  anchorSentence: string;
  sentences: SentenceItem[]; // Always 6, 7, or 8 sentences in exact correct order
  overallSummary: string;
}

export interface AttemptRecord {
  passageId: number;
  correctCount: number;
  totalCount: number;
  elapsedSeconds: number;
  timedOut: boolean;
  submittedAt: string;
  placedIds: (string | null)[];
}

export type AppView = 'practice' | 'bank' | 'strategy' | 'progress';
