import { describe, it, expect } from 'vitest';
import { easterConfig } from '../../config/holidays/easter';
import { christmasConfig } from '../../config/holidays/christmas';
import type { HolidayConfig } from '../../config/holiday.types';

const configs: Array<[string, HolidayConfig, number]> = [
  ['easter', easterConfig, 27],
  ['christmas', christmasConfig, 28],
];

describe.each(configs)('%s quiz data', (_name, config, expectedCount) => {
  it(`has ${expectedCount} questions`, () => {
    expect(config.quizzes).toHaveLength(expectedCount);
  });

  it('includes both multiple choice and open questions', () => {
    const multipleChoice = config.quizzes.filter((quiz) => quiz.options !== undefined);
    const open = config.quizzes.filter((quiz) => quiz.options === undefined);
    expect(multipleChoice.length).toBeGreaterThan(0);
    expect(open.length).toBeGreaterThan(0);
  });

  it('has unique ids', () => {
    const ids = config.quizzes.map((quiz) => quiz.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has non-empty questions and answers', () => {
    for (const quiz of config.quizzes) {
      expect(quiz.question.trim()).not.toBe('');
      expect(quiz.answer.trim()).not.toBe('');
    }
  });

  it('multiple choice answers exactly match one of the options', () => {
    for (const quiz of config.quizzes) {
      if (quiz.options) {
        expect(quiz.options.length).toBeGreaterThanOrEqual(2);
        expect(quiz.options).toContain(quiz.answer);
      }
    }
  });

  it('multiple choice options are unique within a question', () => {
    for (const quiz of config.quizzes) {
      if (quiz.options) {
        expect(new Set(quiz.options).size).toBe(quiz.options.length);
      }
    }
  });
});
