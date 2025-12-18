const countVowels = require('./countVowels');

test('counts vowels in a string', () => {
  expect(countVowels('hello')).toBe(1); // 'e' and 'o'
  expect(countVowels('world')).toBe(1); // 'o'
  expect(countVowels('')).toBe(0); // empty string
});