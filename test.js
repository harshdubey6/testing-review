//write  a ptogram to test the functionality of the code
const assert = require('assert');
const { add, subtract, multiply, divide } = require('./math');   

// Test cases for add function
assert.strictEqual(add(2, 3), 5, 'add(2, 3) should return 5');
assert.strictEqual(add(-1, 1), 0, 'add(-1, 1) should return 0');
assert.strictEqual(add(0, 0), 0, 'add(0, 0) should return 0');

// Test cases for subtract function
assert.strictEqual(subtract(5, 2), 3, 'subtract(5, 2) should return 3');
assert.strictEqual(subtract(0, 1), -1, 'subtract(0, 1) should return -1');
assert.strictEqual(subtract(-1, -1), 0, 'subtract(-1, -1) should return 0');

// Test cases for multiply function
assert.strictEqual(multiply(2, 3), 6, 'multiply(2, 3) should return 6');
assert.strictEqual(multiply(-1, 1), -1, 'multiply(-1, 1) should return -1');
assert.strictEqual(multiply(0, 5), 0, 'multiply(0, 5) should return 0');

// Test cases for divide function
assert.strictEqual(divide(6, 3), 2, 'divide(6, 3) should return 2');
assert.strictEqual(divide(5, 0), Infinity, 'divide(5, 0) should return Infinity');
assert.strictEqual(divide(0, 5), 0, 'divide(0, 5) should return 0');

console.log('All tests passed!');
