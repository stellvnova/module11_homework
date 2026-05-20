const factorial = require('./factorial');

describe('Функция factorial', () => {

  test('факториал 0 равен 1', () => {
    expect(factorial(0)).toBe(1);
  });

  test('факториал 1 равен 1', () => {
    expect(factorial(1)).toBe(1);
  });

  test('факториал 5 равен 120', () => {
    expect(factorial(5)).toBe(120);
  });

  test('факториал 10 равен 3628800', () => {
    expect(factorial(10)).toBe(3628800);
  });

  test('отрицательное число возвращает null', () => {
    expect(factorial(-5)).toBeNull();
  });

  test('дробное число возвращает null', () => {
    expect(factorial(3.14)).toBeNull();
  });

  test('строка возвращает null', () => {
    expect(factorial('привет')).toBeNull();
  });

  test('логическое значение true возвращает null', () => {
    expect(factorial(true)).toBeNull();
  });

  test('очень большое число (170) не вызывает ошибку и даёт результат', () => {
    const result = factorial(170);
    expect(typeof result).toBe('number');
    expect(result).not.toBe(Infinity);
  });

  test('вызов без аргументов возвращает null', () => {
    expect(factorial()).toBeNull();
  });

  test('значение null возвращает null', () => {
    expect(factorial(null)).toBeNull();
  });

  test('значение undefined возвращает null', () => {
    expect(factorial(undefined)).toBeNull();
  });
});