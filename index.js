function factorial(x) {
  if (x === 1) return 1;
  return x * factorial(x - 1);
}

console.log("Factorial(5) →", factorial(5)); // → 120