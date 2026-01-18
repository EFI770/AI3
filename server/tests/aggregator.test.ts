import { validateAggregatorInput } from '../src/services/aggregator';

describe('aggregator input validation', () => {
  test('throws on empty answers', () => {
    expect(() =>
      validateAggregatorInput({
        question: 'hi',
        lang: 'en',
        style: 'short',
        answers: [],
      })
    ).toThrow();
  });

  test('accepts valid input', () => {
    expect(() =>
      validateAggregatorInput({
        question: 'What is 2+2?',
        lang: 'en',
        style: 'normal',
        answers: [{ provider: 'A', text: '4' }],
      })
    ).not.toThrow();
  });
});
