// tests/loops.test.js
const loops = require('../loops');

describe('Loops Questions', () => {
  test('1. countToN should return an array of numbers from 1 to n', () => {
    expect(loops.countToN(5)).toEqual([1, 2, 3, 4, 5]);
    expect(loops.countToN(1)).toEqual([1]);
  });

  test('2. calculateFactorial should calculate the factorial of a number', () => {
    expect(loops.calculateFactorial(5)).toBe(120);
    expect(loops.calculateFactorial(0)).toBe(1);
    expect(loops.calculateFactorial(3)).toBe(6);
  });

  test('3. sumEvenNumbers should sum all even numbers up to n', () => {
    expect(loops.sumEvenNumbers(10)).toBe(30); // 2+4+6+8+10
    expect(loops.sumEvenNumbers(1)).toBe(0);
  });

  test('4. reverseString should reverse a given string', () => {
    expect(loops.reverseString('hello')).toBe('olleh');
    expect(loops.reverseString('jest')).toBe('tsej');
  });

  test('5. generateFibonacci should return the first n Fibonacci numbers', () => {
    expect(loops.generateFibonacci(5)).toEqual([0, 1, 1, 2, 3]);
    expect(loops.generateFibonacci(1)).toEqual([0]);
    expect(loops.generateFibonacci(2)).toEqual([0, 1]);
  });
});
