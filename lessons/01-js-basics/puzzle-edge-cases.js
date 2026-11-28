// Lesson 01 - Edge cases
// Run with: node lessons/01-js-basics/puzzle-edge-cases.js

import { expect } from "../../lib/check.js";

// Add a guard clause so max([]) throws a clear error.
function max(arr) {
  // YOUR GUARD CLAUSE HERE
  let biggest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > biggest) {
      biggest = arr[i];
    }
  }
  return biggest;
}

console.log("=== Puzzle A: max should reject empty arrays ===");
expect(max([3, 9, 2, 7])).toEqual(9);
expect(max([42])).toEqual(42);
expect(() => max([])).toThrow();

function average(arr) {
  if (arr.length === 0) {
    throw new Error("average() needs at least one number");
  }

  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total / arr.length;
}

console.log("\n=== Puzzle B: write the tests ===");
expect(average([2, 4])).toEqual(3);

// Add two tests:
// 1. average([10, 20, 30]) should equal 20
// 2. average([]) should throw
// YOUR TESTS HERE

console.log("\nDone. Run me with: node lessons/01-js-basics/puzzle-edge-cases.js");
