// A tiny toolkit so you can check your own answers and time your code.
// You do not need to understand how this file works yet; just use it.

export function expect(actual) {
  return {
    toEqual(expected) {
      const a = JSON.stringify(actual);
      const e = JSON.stringify(expected);
      if (a === e) {
        console.log(`PASS  got ${a}`);
        return true;
      }
      console.log(`FAIL  expected ${e}  but got ${a}`);
      return false;
    },

    toThrow() {
      if (typeof actual !== "function") {
        console.log("FAIL  toThrow() needs a function: expect(() => f()).toThrow()");
        return false;
      }

      try {
        actual();
        console.log("FAIL  expected it to throw an error, but it returned normally");
        return false;
      } catch (err) {
        console.log(`PASS  threw as expected: "${err.message}"`);
        return true;
      }
    },
  };
}

export function time(label, fn) {
  const start = performance.now();
  const result = fn();
  const ms = (performance.now() - start).toFixed(3);
  console.log(`${label}: ${ms} ms`);
  return result;
}
