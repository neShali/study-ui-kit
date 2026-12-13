import { countCodePoints, truncateCodePoints } from '../codePoints';

describe('Unicode code point length', () => {
  it.each([
    ['', 0],
    ['a', 1],
    ['😁', 1],
    ['👍🏽', 2],
    ['👨‍⚖️', 4],
    ['🇷🇺', 2],
    ['1️⃣', 3],
    ['👨‍👩‍👧‍👦', 7],
    ['𠮷', 1],
    ['é', 1],
    ['e\u0301', 2],
    ['++😁++', 5],
    ['> 👨‍⚖️', 6],
    ['a\nb', 3],
  ] as const)('counts %j as %s code points', (value, expected) => {
    expect(countCodePoints(value)).toBe(expected);
  });

  it.each([
    ['a👨‍⚖️b', 4, 'a'],
    ['a👨‍⚖️b', 5, 'a👨‍⚖️'],
    ['a👨‍⚖️b', 6, 'a👨‍⚖️b'],
    ['a👍🏽b', 2, 'a'],
    ['a🇷🇺b', 2, 'a'],
    ['a1️⃣b', 3, 'a'],
    ['e\u0301b', 1, ''],
    ['e\u0301b', 2, 'e\u0301'],
    ['😁😁', 1, '😁'],
    ['abc', 0, ''],
    ['abc', 2, 'ab'],
    ['abc', 3, 'abc'],
  ] as const)(
    'truncates %j to %s code points without splitting graphemes',
    (value, max, expected) => {
      expect(truncateCodePoints(value, max)).toBe(expected);
    }
  );
});
