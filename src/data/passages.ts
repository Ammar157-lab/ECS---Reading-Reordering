import { Passage } from '../types';
import { PASSAGES_BATCH_1 } from './passagesBatch1';
import { PASSAGES_BATCH_2 } from './passagesBatch2';
import { PASSAGES_BATCH_3 } from './passagesBatch3';

export const PASSAGES: Passage[] = [
  ...PASSAGES_BATCH_1,
  ...PASSAGES_BATCH_2,
  ...PASSAGES_BATCH_3,
];
