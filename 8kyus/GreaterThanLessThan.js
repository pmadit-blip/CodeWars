function greaterThanLessThan(a, b, c) {
    
    return a < b < c;
}
console.log(greaterThanLessThan(1, 2, 3));     // true
console.log(greaterThanLessThan(3, 2, 1));     // true
console.log(greaterThanLessThan(-3, -2, -1));  // false

