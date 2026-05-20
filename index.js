function factorial(n) {
  if (typeof n !== 'number' || isNaN(n)) {
    return null;
  }

  if (!Number.isInteger(n)) {
    return null;
  }

  if (n < 0) {
    return null;
  }

  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

module.exports = factorial;
