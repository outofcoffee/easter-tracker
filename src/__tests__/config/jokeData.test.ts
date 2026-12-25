import { describe, it, expect } from 'vitest';
import { easterConfig } from '../../config/holidays/easter';
import { christmasConfig } from '../../config/holidays/christmas';
import type { HolidayConfig } from '../../config/holiday.types';

const configs: Array<[string, HolidayConfig, number]> = [
  ['easter', easterConfig, 24],
  ['christmas', christmasConfig, 24],
];

describe.each(configs)('%s joke data', (_name, config, expectedCount) => {
  it(`has ${expectedCount} jokes`, () => {
    expect(config.jokes).toHaveLength(expectedCount);
  });

  it('has unique ids', () => {
    const ids = config.jokes.map((joke) => joke.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has non-empty questions and answers', () => {
    for (const joke of config.jokes) {
      expect(joke.question.trim()).not.toBe('');
      expect(joke.answer.trim()).not.toBe('');
    }
  });

  it('has no duplicate questions', () => {
    const questions = config.jokes.map((joke) => joke.question);
    expect(new Set(questions).size).toBe(questions.length);
  });
});
