import { describe, it, expect } from 'vitest';
import { nextContentItem } from '../../utils/contentRotation';
import type { ContentItem } from '../../utils/contentRotation';

describe('nextContentItem', () => {
  it('cycles fact → joke → quiz → fact', () => {
    const factItem: ContentItem = { type: 'fact', content: { id: 1, text: 'A test fact' } };

    const jokeItem = nextContentItem(factItem);
    const quizItem = nextContentItem(jokeItem);
    const nextFactItem = nextContentItem(quizItem);

    expect(jokeItem.type).toBe('joke');
    expect(quizItem.type).toBe('quiz');
    expect(nextFactItem.type).toBe('fact');
  });

  it('returns well-formed content from the active holiday configuration', () => {
    const factItem: ContentItem = { type: 'fact', content: { id: 1, text: 'A test fact' } };

    const jokeItem = nextContentItem(factItem);
    expect(jokeItem.type).toBe('joke');
    if (jokeItem.type === 'joke') {
      expect(jokeItem.content.question.length).toBeGreaterThan(0);
      expect(jokeItem.content.answer.length).toBeGreaterThan(0);
    }

    const quizItem = nextContentItem(jokeItem);
    expect(quizItem.type).toBe('quiz');
    if (quizItem.type === 'quiz') {
      expect(quizItem.content.question.length).toBeGreaterThan(0);
      expect(quizItem.content.answer.length).toBeGreaterThan(0);
    }
  });
});
