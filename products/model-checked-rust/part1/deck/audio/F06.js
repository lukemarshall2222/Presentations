window.NARR = window.NARR || {};
window.NARR["F06"] = {
 "id": "F06",
 "model": "eleven_v4",
 "voice": "clyde",
 "voiceId": "wyWA56cQNU2KqUW4eCsI",
 "hash": "85d03fcc783103a3",
 "duration": 50.48,
 "cues": {
  "s1": 15.36,
  "s2": 21.28,
  "s3": 26.88,
  "s4": 43.44
 },
 "gaps": [],
 "text": "Here's a fixed version. It returns an Option: None if align is zero, or if the add would overflow. The harness asserts only when there's a result, and adds a second claim: r minus x is less than align. Run Kani again. Thirteen checks, none failed: verification successful. The new subtraction, r minus x, got an overflow check of its own, and it passed. There's another way to rule inputs out: kani assume. It keeps only the executions where its condition is true. Assume align is between one and seven, and the cloud of align values shrinks to seven. Only inputs that get past an assume are checked. One more limit: loops. Kani unrolls them up to a bound you can set, and it tells you when the bound wasn't enough.",
 "script": "Here's a fixed version. It returns an Option: None if align is zero, or if the add would overflow. The harness asserts only when there's a result, and adds a second claim: r minus x is less than align. Run Kani again. Thirteen checks, none failed: verification successful. The new subtraction, r minus x, got an overflow check of its own, and it passed. There's another way to rule inputs out: kani assume. It keeps only the executions where its condition is true. Assume align is between one and seven, and the cloud of align values shrinks to seven. Only inputs that get past an assume are checked. One more limit: loops. Kani unrolls them up to a bound you can set, and it tells you when the bound wasn't enough.",
 "words": [
  {
   "w": "Here's",
   "s": 0
  },
  {
   "w": "a",
   "s": 0.32
  },
  {
   "w": "fixed",
   "s": 0.48
  },
  {
   "w": "version.",
   "s": 1.04
  },
  {
   "w": "It",
   "s": 1.76
  },
  {
   "w": "returns",
   "s": 1.92
  },
  {
   "w": "an",
   "s": 2.36
  },
  {
   "w": "Option:",
   "s": 2.48
  },
  {
   "w": "None",
   "s": 3.52
  },
  {
   "w": "if",
   "s": 4.08
  },
  {
   "w": "align",
   "s": 4.32
  },
  {
   "w": "is",
   "s": 4.8
  },
  {
   "w": "zero,",
   "s": 4.96
  },
  {
   "w": "or",
   "s": 5.8
  },
  {
   "w": "if",
   "s": 6
  },
  {
   "w": "the",
   "s": 6.2
  },
  {
   "w": "add",
   "s": 6.4
  },
  {
   "w": "would",
   "s": 6.72
  },
  {
   "w": "overflow.",
   "s": 6.88
  },
  {
   "w": "The",
   "s": 8.08
  },
  {
   "w": "harness",
   "s": 8.2
  },
  {
   "w": "asserts",
   "s": 8.76
  },
  {
   "w": "only",
   "s": 9.12
  },
  {
   "w": "when",
   "s": 9.44
  },
  {
   "w": "there's",
   "s": 9.64
  },
  {
   "w": "a",
   "s": 9.84
  },
  {
   "w": "result,",
   "s": 9.92
  },
  {
   "w": "and",
   "s": 10.72
  },
  {
   "w": "adds",
   "s": 10.92
  },
  {
   "w": "a",
   "s": 11.08
  },
  {
   "w": "second",
   "s": 11.2
  },
  {
   "w": "claim:",
   "s": 11.6
  },
  {
   "w": "r",
   "s": 12.48
  },
  {
   "w": "minus",
   "s": 12.72
  },
  {
   "w": "x",
   "s": 13.2
  },
  {
   "w": "is",
   "s": 13.6
  },
  {
   "w": "less",
   "s": 13.84
  },
  {
   "w": "than",
   "s": 14.16
  },
  {
   "w": "align.",
   "s": 14.48
  },
  {
   "w": "Run",
   "s": 15.36
  },
  {
   "w": "Kani",
   "s": 15.6
  },
  {
   "w": "again.",
   "s": 16.12
  },
  {
   "w": "Thirteen",
   "s": 16.96
  },
  {
   "w": "checks,",
   "s": 17.44
  },
  {
   "w": "none",
   "s": 18.24
  },
  {
   "w": "failed:",
   "s": 18.56
  },
  {
   "w": "verification",
   "s": 19.72
  },
  {
   "w": "successful.",
   "s": 20.16
  },
  {
   "w": "The",
   "s": 21.28
  },
  {
   "w": "new",
   "s": 21.44
  },
  {
   "w": "subtraction,",
   "s": 21.6
  },
  {
   "w": "r",
   "s": 22.48
  },
  {
   "w": "minus",
   "s": 22.72
  },
  {
   "w": "x,",
   "s": 23.12
  },
  {
   "w": "got",
   "s": 23.6
  },
  {
   "w": "an",
   "s": 23.76
  },
  {
   "w": "overflow",
   "s": 23.92
  },
  {
   "w": "check",
   "s": 24.4
  },
  {
   "w": "of",
   "s": 24.64
  },
  {
   "w": "its",
   "s": 24.72
  },
  {
   "w": "own,",
   "s": 24.96
  },
  {
   "w": "and",
   "s": 25.52
  },
  {
   "w": "it",
   "s": 25.64
  },
  {
   "w": "passed.",
   "s": 25.84
  },
  {
   "w": "There's",
   "s": 26.88
  },
  {
   "w": "another",
   "s": 27.2
  },
  {
   "w": "way",
   "s": 27.44
  },
  {
   "w": "to",
   "s": 27.6
  },
  {
   "w": "rule",
   "s": 27.76
  },
  {
   "w": "inputs",
   "s": 28.12
  },
  {
   "w": "out:",
   "s": 28.4
  },
  {
   "w": "kani",
   "s": 29.16
  },
  {
   "w": "assume.",
   "s": 29.68
  },
  {
   "w": "It",
   "s": 30.8
  },
  {
   "w": "keeps",
   "s": 30.96
  },
  {
   "w": "only",
   "s": 31.4
  },
  {
   "w": "the",
   "s": 31.6
  },
  {
   "w": "executions",
   "s": 31.88
  },
  {
   "w": "where",
   "s": 32.56
  },
  {
   "w": "its",
   "s": 32.72
  },
  {
   "w": "condition",
   "s": 32.88
  },
  {
   "w": "is",
   "s": 33.36
  },
  {
   "w": "true.",
   "s": 33.52
  },
  {
   "w": "Assume",
   "s": 34.4
  },
  {
   "w": "align",
   "s": 35.04
  },
  {
   "w": "is",
   "s": 35.32
  },
  {
   "w": "between",
   "s": 35.44
  },
  {
   "w": "one",
   "s": 35.84
  },
  {
   "w": "and",
   "s": 36.08
  },
  {
   "w": "seven,",
   "s": 36.24
  },
  {
   "w": "and",
   "s": 37
  },
  {
   "w": "the",
   "s": 37.12
  },
  {
   "w": "cloud",
   "s": 37.2
  },
  {
   "w": "of",
   "s": 37.56
  },
  {
   "w": "align",
   "s": 37.8
  },
  {
   "w": "values",
   "s": 38.24
  },
  {
   "w": "shrinks",
   "s": 38.56
  },
  {
   "w": "to",
   "s": 38.92
  },
  {
   "w": "seven.",
   "s": 39.12
  },
  {
   "w": "Only",
   "s": 39.92
  },
  {
   "w": "inputs",
   "s": 40.24
  },
  {
   "w": "that",
   "s": 40.72
  },
  {
   "w": "get",
   "s": 40.88
  },
  {
   "w": "past",
   "s": 41.2
  },
  {
   "w": "an",
   "s": 41.4
  },
  {
   "w": "assume",
   "s": 41.52
  },
  {
   "w": "are",
   "s": 42.08
  },
  {
   "w": "checked.",
   "s": 42.44
  },
  {
   "w": "One",
   "s": 43.44
  },
  {
   "w": "more",
   "s": 43.68
  },
  {
   "w": "limit:",
   "s": 44
  },
  {
   "w": "loops.",
   "s": 44.88
  },
  {
   "w": "Kani",
   "s": 45.52
  },
  {
   "w": "unrolls",
   "s": 46.08
  },
  {
   "w": "them",
   "s": 46.56
  },
  {
   "w": "up",
   "s": 46.72
  },
  {
   "w": "to",
   "s": 46.8
  },
  {
   "w": "a",
   "s": 46.96
  },
  {
   "w": "bound",
   "s": 47.28
  },
  {
   "w": "you",
   "s": 47.44
  },
  {
   "w": "can",
   "s": 47.6
  },
  {
   "w": "set,",
   "s": 47.92
  },
  {
   "w": "and",
   "s": 48.32
  },
  {
   "w": "it",
   "s": 48.48
  },
  {
   "w": "tells",
   "s": 48.56
  },
  {
   "w": "you",
   "s": 48.88
  },
  {
   "w": "when",
   "s": 49.04
  },
  {
   "w": "the",
   "s": 49.12
  },
  {
   "w": "bound",
   "s": 49.52
  },
  {
   "w": "wasn't",
   "s": 49.68
  },
  {
   "w": "enough.",
   "s": 50
  }
 ]
};
