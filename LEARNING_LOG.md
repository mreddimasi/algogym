# LEARNING_LOG.md - Algo Journey Codex

Codex: read this after `AGENTS.md` at the start of every session.

## Current Status

- Current lesson: Linear search - first matching index
- Current state: Resumed from sidebar; learner implemented and checked linear search. Reasoning about invariant and complexity remains.

## Student Model

Establish understanding through fresh questions and attempts; do not assume
mastery from previous sessions.

- Demonstrated through predictions: numeric addition and reassignment with
  `let`; `const` prevents reassignment. Wrote declarations, `+=`, `-=`, and
  `console.log` in chat; no exercise file run yet.
- Correctly predicted that `Number(value)` enables numeric addition while the
  original string still concatenates with `+`.
- Needs further independent practice with mixed string/number expressions and
  left-to-right evaluation: initially expected `5 + "2"` to produce `7` and
  `5 + 2 + "3"` to produce `523`.
- One variable-name typo (`initialCoints` versus `initialCoins`); identified the
  intended spelling after a prompt.
- Subsequently wrote `Number(coins) + 5` correctly and predicted both mixed
  addition expressions correctly (`"54"`, `"234"`).
- Correctly traced strict equality, comparison boundaries, `if`/`else`, ternary,
  `&&`, `||`, and boolean negation. Wrote an `if`/`else` example independently.
- Omitted `=` in a `const` declaration twice; recognized the missing symbol
  after a focused prompt. Continue checking complete declarations.
- Demonstrated array indexing, length, last-index calculation, element updates,
  and the distinction between mutating a `const` array and reassigning it.
- Explained shared array references correctly; initially traced an index-0
  update at index 1, then corrected after focusing on the index.
- Initially expected an out-of-bounds array read to throw; after clarification,
  correctly predicted an empty array has length `0` and index 0 reads
  `undefined`. Revisit independently later.

## Progress Log

- Linear search reasoning: explained that reaching index i means all earlier
  values failed to match. Correctly counted 1 versus 100 comparisons and 1000
  for absent target in length 1000; introduced O(n) worst-case time. Correctly
  explained tracking storage does not grow; introduced O(1) auxiliary space.
- Last-match variation: independently planned a tracker initialized to -1,
  updated on each match and returned after the loop. Predicted duplicate,
  empty, and absent results correctly; implemented correctly without hints.
  Initially supplied only the final tracker value when asked for per-iteration
  values; with individual prompts traced 0, 0, 2 correctly. Executed learner's
  function with lib/check.js: all three cases passed. Next, state its invariant
  and compare its best-case work with first-match search.
- Linear search: readiness check initially confused index 1 with index 0,
  corrected with an index/value trace, then correctly traced loop comparisons.
  Independently planned strict-equality search with immediate return on a match
  and explained that `-1` belongs after visiting all elements. Correctly
  predicted empty, duplicate-first-match, and absent-target cases.
- Implemented correct search logic; initially omitted `function` and the final
  brace, then supplied a complete function after a prompt. Initially predicted
  index 0 for target 3 in `[7, 3, 9]`, corrected to 1 after an index trace.
  Ran the learner's final code with `lib/check.js`; all six agreed cases passed
  (middle, last, absent, empty, duplicate-first-match, another absent case).
  Continue reinforcing index/value distinction. Code was executed directly,
  not saved as a lesson file.
- 2026-11-05 teaching sidebar: before discussing each algorithm, check the
  relevant JavaScript data structures and operations, reinforce any gaps, then
  immediately apply them. Learner recalls swapping array elements leading to
  bubble sort as intuitive; this is a teaching preference, not demonstrated
  mastery after the reset. Keep depth tied to use and remain in sidebar until
  the learner resumes.
- Teaching approach sidebar: learner values detailed questions, traces, and
  varied exercises, but wants each JavaScript concept immediately used in an
  algorithm problem. Dry nested-array examples reduce engagement. Agreed to
  introduce prerequisites as needed rather than complete foundations first.
- Array copying: correctly traced separate primitive arrays using `slice()`
  and spread, and shared references via assignment. Paused at nested shallow
  copying after an incorrect prediction; defer that topic until a grid or
  input-preservation problem needs it. Do not require finishing this exercise.
- "Sidebar" now means pause the learning path for tutor/learner discussion,
  preserve a resume bookmark, and wait for readiness to resume.

- Scope practice: repeatedly predicted `undefined` for inaccessible function,
  block, and loop variables; clarified these throw `ReferenceError`. Initially
  expected inner `let` to update the outer variable; then correctly traced
  shadowing (`12`, `5`) and explained assignment versus redeclaration.
  Independently wrote an outer `let score`, assigned it inside an `if`, and
  printed it outside. Latest explanation correctly identifies an accessible,
  unassigned variable as `undefined` when a false branch skips assignment.
  Revisit scope errors after a gap to check retention.
- Functions: traced parameters, nested calls, numeric versus string arguments,
  and correctly explained that printing without returning yields `undefined`.
  Wrote subtraction and then printed its returned value after a prompt.
- Planned `countAbove(numbers, threshold)` with numeric inputs, an array that
  may be empty, a running count, and a return value. Initially placed return
  inside the loop and omitted closing braces; moved return outside after a
  focused trace and completed braces after prompts. Final function correct.
  Predicted mixed values, empty input, and equal-to-threshold cases as 2, 0, 0;
  ran the learner's final function with `lib/check.js`: all three passed.
- Loops: correctly traced indexes and values, termination at length, the extra
  `undefined` read with `<=`, and zero iterations for an empty array. Wrote a
  bounded traversal and a sum loop with final output outside the loop.
- Initially declared the sum accumulator with `const` and thought `+=` would
  work; recognized that it requires `let` after expanding the assignment.
  Correctly predicted empty-array sum `0` and described the running-sum meaning.
- Planned and independently wrote a correct counter for elements `> 5`,
  excluded the boundary value `5`, and stated the invariant in own words:
  the counter is the number of matching elements visited so far. Next: functions.
  All code so far was reviewed in chat, not executed from a lesson file.
- Continued slice/splice practice: initially confused mutated original with
  returned array, interpreted insertion as repeated for the delete count, and
  mixed up slice's end index with splice's count. Smaller traces helped.
  Eventually wrote removal, replacement, insertion, and slice calls correctly;
  latest explanation accurately distinguishes exclusive end index from removal
  count starting at the given index. Revisit after a gap rather than assuming
  durable mastery. Once used nonexistent `remove` instead of `splice`, then
  corrected when prompted. No code file run yet.
- Array manipulation: correctly traced `push`/`unshift` returning new lengths
  and `pop`/`shift` returning removed values, including combined operations.
  Wrote an unshift/pop example but omitted the declaration for `removed`;
  prompted to use `const`.
- `slice`: initially included index 0 for `slice(1, 3)`, then corrected the
  start index and independently wrote the correct middle-element copy.
- `splice`: repeatedly predicted the original array would remain unchanged,
  while correctly predicting the removed array. After focused traces,
  correctly predicted both arrays and independently wrote
  `const removed = numbers.splice(1, 2)`. Recheck mutation in a later mixed
  exercise. Practice remains in chat; no exercise file run yet.
- Foundations continued through comparisons, boolean conditions, and initial
  arrays. Latest exercise: correctly predicted empty-array length and missing
  element access. All practice remains in chat; no code file run yet.
- Foundations continued: practiced updating a score and subtracting spent
  coins, predicting `15` and `13`. Practiced numeric addition, string joining,
  and explicit conversion. Latest prediction correctly distinguished
  `5 + Number(value)` (`7`) from `5 + value` (`"52"`) for `value = "2"`.
- JavaScript foundations: correctly predicted `score = score + bonus` and
  explained why reassigning a `const` causes an error. Next, practice writing
  a small example before advancing.

## Next Action

Ask learner to state the last-match tracker invariant, then compare best-case
work of first-match and forward last-match search. Consider backward traversal
only after checking its JavaScript loop boundaries. Preserve immediate use of
JavaScript prerequisites.
Revisit scope and slice/splice in relevant problems after a gap. Defer the
paused nested-array-copy question until an actual problem makes it useful.
