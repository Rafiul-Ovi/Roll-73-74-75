function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false

console.log(isPrime(13)); // true
console.log(isPrime(17)); // false

console.log(isPrime(16)); // true
console.log(isPrime(29)); // false

console.log(isPrime(26)); // true
console.log(isPrime(59)); // false
