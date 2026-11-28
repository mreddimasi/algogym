// Lesson 01 - Stretch puzzle: second largest
// Run with: node lessons/01-js-basics/puzzle-second-largest.js

import { expect } from "../../lib/check.js";

// Return the second largest number.
// For now, assume arr has at least 2 numbers and all values are distinct.
// Stretch goal: do it in one pass.
function secondLargest(arr) {
  // YOUR CODE HERE
}

expect(secondLargest([3, 9, 2, 7])).toEqual(7);
expect(secondLargest([10, 20])).toEqual(10);
expect(secondLargest([-5, -1, -10])).toEqual(-5);
expect(secondLargest([4, 1, 5, 2, 3])).toEqual(4);
expect(secondLargest([10, 1, 8])).toEqual(8);

console.log("\nDone. Run me with: node lessons/01-js-basics/puzzle-second-largest.js");
