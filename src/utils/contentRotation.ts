import { getRandomFact, getRandomJoke, getRandomQuiz } from '../config';
import type { HolidayFact, HolidayJoke, HolidayQuiz } from '../config';

/**
 * A single item in the fact/joke/quiz panel rotation.
 */
export type ContentItem =
  | { type: 'fact'; content: HolidayFact }
  | { type: 'joke'; content: HolidayJoke }
  | { type: 'quiz'; content: HolidayQuiz };

/** Milliseconds each item stays on screen before the rotation advances */
export const SWAP_MS = 30000;

/**
 * Advance the panel rotation: fact → joke → quiz → fact …
 * The switch is exhaustive, so adding a new content type fails to compile
 * until its rotation step is defined here.
 */
export function nextContentItem(current: ContentItem): ContentItem {
  switch (current.type) {
    case 'fact':
      return { type: 'joke', content: getRandomJoke() };
    case 'joke':
      return { type: 'quiz', content: getRandomQuiz() };
    case 'quiz':
      return { type: 'fact', content: getRandomFact() };
  }
}
