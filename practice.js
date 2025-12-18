// failing test 
// red phase 
const countVowels = require('./countVowels');

test('counts vowels in a string', () => {
  expect(countVowels('hello')).toBe(1); // 'e' and 'o'
  expect(countVowels('world')).toBe(1); // 'o'
  expect(countVowels('')).toBe(0); // empty string
});

// green phase 
function countVowels(str) {
  let count = 0;
  const vowels = 'aeiouAEIOU';
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

module.exports = countVowels;

// refactoring 
function countVowels(str) {
  return (str.match(/[aeiou]/gi) || []).length;
}