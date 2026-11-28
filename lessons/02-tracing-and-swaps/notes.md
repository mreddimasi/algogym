# Lesson 02 - Tracing Loops And Swapping

This lesson prepares for sorting.

Codex should teach it question-first. Do not start by explaining the whole file.

## Concepts

### Tracing

Tracing means running code by hand and tracking variable values step by step.

Example:

```js
let total = 0;
for (let i = 1; i <= 3; i++) {
  total = total + i;
}
```

Important loop facts:

- the condition is checked before each pass
- the body runs only if the condition is true
- `i++` happens after the body

### Swapping

Naive swap fails:

```js
a = b;
b = a;
```

The original value of `a` is lost.

Use a temporary variable:

```js
let temp = a;
a = b;
b = temp;
```

Array slots work the same way:

```js
let temp = arr[i];
arr[i] = arr[j];
arr[j] = temp;
```

### Compare-Swap

Sorting often starts with one move:

```js
if (arr[i] > arr[i + 1]) {
  let temp = arr[i];
  arr[i] = arr[i + 1];
  arr[i + 1] = temp;
}
```

## Tutor Opening Prompt

Start with this:

```text
Trace this without running it:

let total = 0;
for (let i = 2; i <= 6; i = i + 2) {
  total = total + i;
}

What are the values of i, and what is final total?
```
