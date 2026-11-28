// Lesson 02 - Playground
// Run with: node lessons/02-tracing-and-swaps/playground.js

import { expect } from "../../lib/check.js";

console.log("=== Puzzle 1: trace by hand ===");
let predictedTotal = 0;
for (let i = 2; i <= 8; i = i + 2) {
  predictedTotal = predictedTotal + i;
}

// Change this to your prediction before running the file.
const myPrediction = undefined;

console.log("you predicted:", myPrediction, "| actual:", predictedTotal);
expect(myPrediction).toEqual(predictedTotal);

console.log("\n=== Puzzle 2: swap ===");
// Swap arr[i] and arr[j] in place using a temporary variable.
function swap(arr, i, j) {
  // YOUR CODE HERE
}

const a2 = [10, 20, 30, 40];
swap(a2, 0, 3);
expect(a2).toEqual([40, 20, 30, 10]);

const b2 = [5, 6];
swap(b2, 0, 1);
expect(b2).toEqual([6, 5]);

console.log("\n=== Puzzle 3: order one pair ===");
// If arr[i] is bigger than arr[i + 1], swap them.
function sortPair(arr, i) {
  // YOUR CODE HERE
}

const c3 = [9, 3, 100];
sortPair(c3, 0);
expect(c3).toEqual([3, 9, 100]);

const d3 = [1, 2, 8];
sortPair(d3, 0);
expect(d3).toEqual([1, 2, 8]);

console.log("\n=== Puzzle 4: one bubble pass ===");
// Walk left to right, ordering each neighboring pair once.
// After one full pass, the largest value should be at the end.
function onePass(arr) {
  // YOUR CODE HERE
}

const e4 = [5, 1, 4, 2, 8];
onePass(e4);
expect(e4).toEqual([1, 4, 2, 5, 8]);

const f4 = [3, 2, 1];
onePass(f4);
expect(f4).toEqual([2, 1, 3]);

console.log("\nDone. Run me with: node lessons/02-tracing-and-swaps/playground.js");
