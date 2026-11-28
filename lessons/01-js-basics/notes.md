# Lesson 01 - JavaScript Basics For Algorithms

This lesson covers only the JavaScript pieces needed to begin algorithms.

Codex should not read this aloud as a lecture. Use it as source material for
short Socratic prompts.

## Concepts

### Variables

```js
const fixed = 10;
let changing = 0;
changing = changing + 1;
```

Use `const` when a variable will not be reassigned. Use `let` when it changes.

### Arrays And Indexes

```js
const nums = [10, 20, 30, 40];
nums[0]; // 10
nums[3]; // 40
nums.length; // 4
nums[nums.length - 1]; // 40
```

Indexes start at `0`.

### Comparisons

```js
5 > 3;
5 === 5;
5 !== 4;
```

Use `===`, not `==`.

### If / Else

```js
if (n % 2 === 0) {
  return "even";
} else {
  return "odd";
}
```

### Loops

```js
for (let i = 0; i < nums.length; i++) {
  console.log(i, nums[i]);
}
```

Read it as:

1. start `i` at `0`
2. keep going while `i < nums.length`
3. run the body
4. add `1` to `i`

### Functions

```js
function double(x) {
  return x * 2;
}
```

`return` sends a value back to the caller.

## Tutor Opening Prompt

Start with this:

```text
Before we code, predict this:

const nums = [10, 20, 30, 40];
console.log(nums[0]);
console.log(nums[nums.length - 1]);
console.log(nums[4]);

What do you think each line prints, and why?
```

Only after the learner answers should Codex move into `playground.js`.
