// Lesson 01 - Playground
// Run with: node lessons/01-js-basics/playground.js

import { expect } from "../../lib/check.js";

console.log("=== Puzzle 1: last element ===");
// Assign the last element of arr1 to lastElement.
// Do not hard-code index 3. Use arr1.length.
const arr1 = [10, 20, 30, 40];
let lastElement;

// YOUR CODE HERE

console.log("last element is:", lastElement);
expect(lastElement).toEqual(40);

console.log("\n=== Puzzle 2: even or odd ===");
// Return true if n is even, false otherwise.
function isEven(n) {
  // YOUR CODE HERE
}

expect(isEven(4)).toEqual(true);
expect(isEven(7)).toEqual(false);
expect(isEven(0)).toEqual(true);

console.log("\n=== Puzzle 3: sum of an array ===");
// Add every number in arr and return the total.
function sum(arr) {
  // YOUR CODE HERE
}

expect(sum([1, 2, 3, 4])).toEqual(10);
expect(sum([5])).toEqual(5);
expect(sum([])).toEqual(0);

console.log("\n=== Puzzle 4: find the biggest ===");
// Return the largest number in arr.
// Assume arr always contains at least one number.
function max(arr) {
  // YOUR CODE HERE
}

expect(max([3, 9, 2, 7])).toEqual(9);
expect(max([-5, -1, -10])).toEqual(-1);
expect(max([42])).toEqual(42);

console.log("\nDone. Run me with: node lessons/01-js-basics/playground.js");
