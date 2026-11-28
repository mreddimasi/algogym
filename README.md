# Algo Journey Codex

Learning algorithms in JavaScript with Codex as a second Socratic teacher.

This project is separate from `algo-journey`. It starts fresh, but keeps the same
larger goal: build enough algorithmic independence for competitive programming
and discrete optimization.

## How To Use This Folder

1. Start a new Codex session in this folder.
2. Ask Codex to read `AGENTS.md` and `LEARNING_LOG.md` first.
3. Work through one lesson at a time.
4. Write code in `playground.js` or `puzzle-*.js`.
5. Run the file with Node.
6. Tell Codex "done" so it can review the code and output.

## Run A Lesson

```bash
node lessons/01-js-basics/playground.js
```

or:

```bash
npm run lesson:01
```

## Folder Layout

```text
algo-journey-codex/
├── AGENTS.md            # System prompt / standing instructions for Codex
├── LEARNING_LOG.md      # Progress, student model, mistakes, next action
├── README.md
├── lib/check.js         # expect() and time() helpers
├── lessons/             # One folder per topic
└── solutions/           # Optional place to save finished answers
```

## Self-Check Helpers

```js
import { expect, time } from "../../lib/check.js";

expect(2 + 2).toEqual(4);
time("my function", () => myFunction(input));
```
