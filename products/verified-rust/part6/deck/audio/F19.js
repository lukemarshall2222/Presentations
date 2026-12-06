window.NARR = window.NARR || {};
window.NARR["F19"] = {
 "id": "F19",
 "model": "eleven_v4",
 "voice": "clyde",
 "voiceId": "wyWA56cQNU2KqUW4eCsI",
 "hash": "4bcac9ccb5bea834",
 "duration": 41.12,
 "cues": {
  "s1": 11.68,
  "s2": 34.72
 },
 "gaps": [],
 "text": "Here's plain Rust: two threads each add one to a shared atomic, then main asserts it's two. It runs, and passes. But that's a test, not a proof. With Verus Sync, you write the protocol down as a little state machine. The shared state: a counter, and a flag per thread. The rule every step must keep: the counter equals the number of flags that are set. And the allowed steps: thread A's step requires its flag unset, adds one, and sets the flag. Verus checks every step keeps the rule. Remove the guard, and the invariant fails on the post state. Without it, one thread could count twice.",
 "script": "Here's plain Rust: two threads each add one to a shared atomic, then main asserts it's two. It runs, and passes. But that's a test, not a proof. With Verus Sync, you write the protocol down as a little state machine. The shared state: a counter, and a flag per thread. The rule every step must keep: the counter equals the number of flags that are set. And the allowed steps: thread A's step requires its flag unset, adds one, and sets the flag. Verus checks every step keeps the rule. Remove the guard, and the invariant fails on the post state. Without it, one thread could count twice.",
 "words": [
  {
   "w": "Here's",
   "s": 0
  },
  {
   "w": "plain",
   "s": 0.56
  },
  {
   "w": "Rust:",
   "s": 0.8
  },
  {
   "w": "two",
   "s": 1.76
  },
  {
   "w": "threads",
   "s": 1.92
  },
  {
   "w": "each",
   "s": 2.32
  },
  {
   "w": "add",
   "s": 2.8
  },
  {
   "w": "one",
   "s": 3.12
  },
  {
   "w": "to",
   "s": 3.44
  },
  {
   "w": "a",
   "s": 3.56
  },
  {
   "w": "shared",
   "s": 3.68
  },
  {
   "w": "atomic,",
   "s": 4.2
  },
  {
   "w": "then",
   "s": 4.88
  },
  {
   "w": "main",
   "s": 5.36
  },
  {
   "w": "asserts",
   "s": 5.6
  },
  {
   "w": "it's",
   "s": 6.08
  },
  {
   "w": "two.",
   "s": 6.4
  },
  {
   "w": "It",
   "s": 7.2
  },
  {
   "w": "runs,",
   "s": 7.36
  },
  {
   "w": "and",
   "s": 8
  },
  {
   "w": "passes.",
   "s": 8.16
  },
  {
   "w": "But",
   "s": 9.2
  },
  {
   "w": "that's",
   "s": 9.36
  },
  {
   "w": "a",
   "s": 9.52
  },
  {
   "w": "test,",
   "s": 9.68
  },
  {
   "w": "not",
   "s": 10.4
  },
  {
   "w": "a",
   "s": 10.52
  },
  {
   "w": "proof.",
   "s": 10.64
  },
  {
   "w": "With",
   "s": 11.68
  },
  {
   "w": "Verus",
   "s": 11.84
  },
  {
   "w": "Sync,",
   "s": 12.4
  },
  {
   "w": "you",
   "s": 12.88
  },
  {
   "w": "write",
   "s": 13.08
  },
  {
   "w": "the",
   "s": 13.24
  },
  {
   "w": "protocol",
   "s": 13.36
  },
  {
   "w": "down",
   "s": 13.84
  },
  {
   "w": "as",
   "s": 14.2
  },
  {
   "w": "a",
   "s": 14.32
  },
  {
   "w": "little",
   "s": 14.4
  },
  {
   "w": "state",
   "s": 14.72
  },
  {
   "w": "machine.",
   "s": 15.04
  },
  {
   "w": "The",
   "s": 16
  },
  {
   "w": "shared",
   "s": 16.16
  },
  {
   "w": "state:",
   "s": 16.48
  },
  {
   "w": "a",
   "s": 17.28
  },
  {
   "w": "counter,",
   "s": 17.36
  },
  {
   "w": "and",
   "s": 18.04
  },
  {
   "w": "a",
   "s": 18.16
  },
  {
   "w": "flag",
   "s": 18.24
  },
  {
   "w": "per",
   "s": 18.72
  },
  {
   "w": "thread.",
   "s": 18.96
  },
  {
   "w": "The",
   "s": 19.84
  },
  {
   "w": "rule",
   "s": 20
  },
  {
   "w": "every",
   "s": 20.32
  },
  {
   "w": "step",
   "s": 20.64
  },
  {
   "w": "must",
   "s": 21
  },
  {
   "w": "keep:",
   "s": 21.2
  },
  {
   "w": "the",
   "s": 21.96
  },
  {
   "w": "counter",
   "s": 22.08
  },
  {
   "w": "equals",
   "s": 22.64
  },
  {
   "w": "the",
   "s": 23.12
  },
  {
   "w": "number",
   "s": 23.2
  },
  {
   "w": "of",
   "s": 23.48
  },
  {
   "w": "flags",
   "s": 23.6
  },
  {
   "w": "that",
   "s": 24.04
  },
  {
   "w": "are",
   "s": 24.16
  },
  {
   "w": "set.",
   "s": 24.32
  },
  {
   "w": "And",
   "s": 25.12
  },
  {
   "w": "the",
   "s": 25.24
  },
  {
   "w": "allowed",
   "s": 25.36
  },
  {
   "w": "steps:",
   "s": 25.76
  },
  {
   "w": "thread",
   "s": 26.72
  },
  {
   "w": "A's",
   "s": 27.04
  },
  {
   "w": "step",
   "s": 27.36
  },
  {
   "w": "requires",
   "s": 27.76
  },
  {
   "w": "its",
   "s": 28.24
  },
  {
   "w": "flag",
   "s": 28.4
  },
  {
   "w": "unset,",
   "s": 28.8
  },
  {
   "w": "adds",
   "s": 29.76
  },
  {
   "w": "one,",
   "s": 30
  },
  {
   "w": "and",
   "s": 30.44
  },
  {
   "w": "sets",
   "s": 30.64
  },
  {
   "w": "the",
   "s": 30.92
  },
  {
   "w": "flag.",
   "s": 31.04
  },
  {
   "w": "Verus",
   "s": 32
  },
  {
   "w": "checks",
   "s": 32.56
  },
  {
   "w": "every",
   "s": 32.88
  },
  {
   "w": "step",
   "s": 33.2
  },
  {
   "w": "keeps",
   "s": 33.52
  },
  {
   "w": "the",
   "s": 33.84
  },
  {
   "w": "rule.",
   "s": 34
  },
  {
   "w": "Remove",
   "s": 34.72
  },
  {
   "w": "the",
   "s": 35.08
  },
  {
   "w": "guard,",
   "s": 35.2
  },
  {
   "w": "and",
   "s": 35.8
  },
  {
   "w": "the",
   "s": 35.92
  },
  {
   "w": "invariant",
   "s": 36
  },
  {
   "w": "fails",
   "s": 36.72
  },
  {
   "w": "on",
   "s": 37.08
  },
  {
   "w": "the",
   "s": 37.2
  },
  {
   "w": "post",
   "s": 37.36
  },
  {
   "w": "state.",
   "s": 37.68
  },
  {
   "w": "Without",
   "s": 38.48
  },
  {
   "w": "it,",
   "s": 38.88
  },
  {
   "w": "one",
   "s": 39.36
  },
  {
   "w": "thread",
   "s": 39.6
  },
  {
   "w": "could",
   "s": 39.92
  },
  {
   "w": "count",
   "s": 40.2
  },
  {
   "w": "twice.",
   "s": 40.4
  }
 ]
};
