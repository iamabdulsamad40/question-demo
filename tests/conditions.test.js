// tests/conditions.test.js
const conditions = require('../conditions');

describe('Conditions Questions', () => {
  test('1. checkEvenOdd should return "Even" for even numbers and "Odd" for odd', () => {
    expect(conditions.checkEvenOdd(4)).toBe('Even');
    expect(conditions.checkEvenOdd(7)).toBe('Odd');
  });

  test('2. maxOfThree should return the maximum of three numbers', () => {
    expect(conditions.maxOfThree(1, 5, 3)).toBe(5);
    expect(conditions.maxOfThree(10, 2, 8)).toBe(10);
    expect(conditions.maxOfThree(4, 4, 4)).toBe(4);
  });

  test('3. isLeapYear should correctly identify leap years', () => {
    expect(conditions.isLeapYear(2020)).toBe(true);
    expect(conditions.isLeapYear(2021)).toBe(false);
    expect(conditions.isLeapYear(1900)).toBe(false);
    expect(conditions.isLeapYear(2000)).toBe(true);
  });

  test('4. assignGrade should return the correct grade', () => {
    expect(conditions.assignGrade(95)).toBe('A');
    expect(conditions.assignGrade(82)).toBe('B');
    expect(conditions.assignGrade(75)).toBe('C');
    expect(conditions.assignGrade(60)).toBe('D');
    expect(conditions.assignGrade(59)).toBe('F');
  });

  test('5. checkSign should return "Positive", "Negative", or "Zero"', () => {
    expect(conditions.checkSign(10)).toBe('Positive');
    expect(conditions.checkSign(-5)).toBe('Negative');
    expect(conditions.checkSign(0)).toBe('Zero');
  });
});
