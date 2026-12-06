window.NARR = window.NARR || {};
window.NARR["F06"] = {
 "id": "F06",
 "model": "eleven_v4",
 "voice": "clyde",
 "voiceId": "wyWA56cQNU2KqUW4eCsI",
 "hash": "5c0eec7d6856b238",
 "duration": 49.04,
 "cues": {
  "s1": 11.36,
  "s2": 20.16,
  "s3": 31.44,
  "s4": 40
 },
 "gaps": [],
 "text": "Here's a harness that encrypts some data by ex-or-ing it with a random key, decrypts it the same way, and checks it gets the data back. The key comes from rand's random function. Run Kani on it, and it doesn't get as far as checking. Kani can't get through rand's code, and the build stops with an internal compiler error. So stub it. Write mock random, which just returns kani any. Then add the kani stub attribute: in this harness, replace rand's random with mock random. Run it with dash Z stubbing. Before anything else, Kani tells you which stubs it used. Then one check, and it holds. Is the swap fair? A random key can be any u-thirty-two, and so can kani any. So nothing the real function could return has been left out.",
 "script": "Here's a harness that encrypts some data by ex-or-ing it with a random key, decrypts it the same way, and checks it gets the data back. The key comes from rand's random function. Run Kani on it, and it doesn't get as far as checking. Kani can't get through rand's code, and the build stops with an internal compiler error. So stub it. Write mock random, which just returns kani any. Then add the kani stub attribute: in this harness, replace rand's random with mock random. Run it with dash Z stubbing. Before anything else, Kani tells you which stubs it used. Then one check, and it holds. Is the swap fair? A random key can be any u-thirty-two, and so can kani any. So nothing the real function could return has been left out.",
 "words": [
  {
   "w": "Here's",
   "s": 0
  },
  {
   "w": "a",
   "s": 0.28
  },
  {
   "w": "harness",
   "s": 0.4
  },
  {
   "w": "that",
   "s": 0.88
  },
  {
   "w": "encrypts",
   "s": 1.04
  },
  {
   "w": "some",
   "s": 1.547
  },
  {
   "w": "data",
   "s": 1.68
  },
  {
   "w": "by",
   "s": 2.08
  },
  {
   "w": "ex-or-ing",
   "s": 2.4
  },
  {
   "w": "it",
   "s": 3.04
  },
  {
   "w": "with",
   "s": 3.2
  },
  {
   "w": "a",
   "s": 3.32
  },
  {
   "w": "random",
   "s": 3.44
  },
  {
   "w": "key,",
   "s": 3.84
  },
  {
   "w": "decrypts",
   "s": 4.76
  },
  {
   "w": "it",
   "s": 5.08
  },
  {
   "w": "the",
   "s": 5.2
  },
  {
   "w": "same",
   "s": 5.36
  },
  {
   "w": "way,",
   "s": 5.6
  },
  {
   "w": "and",
   "s": 6.24
  },
  {
   "w": "checks",
   "s": 6.4
  },
  {
   "w": "it",
   "s": 6.72
  },
  {
   "w": "gets",
   "s": 6.92
  },
  {
   "w": "the",
   "s": 7.08
  },
  {
   "w": "data",
   "s": 7.2
  },
  {
   "w": "back.",
   "s": 7.52
  },
  {
   "w": "The",
   "s": 8.4
  },
  {
   "w": "key",
   "s": 8.56
  },
  {
   "w": "comes",
   "s": 8.8
  },
  {
   "w": "from",
   "s": 9.12
  },
  {
   "w": "rand's",
   "s": 9.36
  },
  {
   "w": "random",
   "s": 10.04
  },
  {
   "w": "function.",
   "s": 10.32
  },
  {
   "w": "Run",
   "s": 11.36
  },
  {
   "w": "Kani",
   "s": 11.6
  },
  {
   "w": "on",
   "s": 12.08
  },
  {
   "w": "it,",
   "s": 12.24
  },
  {
   "w": "and",
   "s": 12.52
  },
  {
   "w": "it",
   "s": 12.64
  },
  {
   "w": "doesn't",
   "s": 12.8
  },
  {
   "w": "get",
   "s": 13.04
  },
  {
   "w": "as",
   "s": 13.2
  },
  {
   "w": "far",
   "s": 13.36
  },
  {
   "w": "as",
   "s": 13.6
  },
  {
   "w": "checking.",
   "s": 13.76
  },
  {
   "w": "Kani",
   "s": 14.72
  },
  {
   "w": "can't",
   "s": 15.12
  },
  {
   "w": "get",
   "s": 15.44
  },
  {
   "w": "through",
   "s": 15.72
  },
  {
   "w": "rand's",
   "s": 15.92
  },
  {
   "w": "code,",
   "s": 16.4
  },
  {
   "w": "and",
   "s": 17
  },
  {
   "w": "the",
   "s": 17.12
  },
  {
   "w": "build",
   "s": 17.2
  },
  {
   "w": "stops",
   "s": 17.72
  },
  {
   "w": "with",
   "s": 18
  },
  {
   "w": "an",
   "s": 18.12
  },
  {
   "w": "internal",
   "s": 18.4
  },
  {
   "w": "compiler",
   "s": 18.72
  },
  {
   "w": "error.",
   "s": 19.28
  },
  {
   "w": "So",
   "s": 20.16
  },
  {
   "w": "stub",
   "s": 20.48
  },
  {
   "w": "it.",
   "s": 20.8
  },
  {
   "w": "Write",
   "s": 21.36
  },
  {
   "w": "mock",
   "s": 21.76
  },
  {
   "w": "random,",
   "s": 22.32
  },
  {
   "w": "which",
   "s": 22.8
  },
  {
   "w": "just",
   "s": 22.96
  },
  {
   "w": "returns",
   "s": 23.2
  },
  {
   "w": "kani",
   "s": 23.76
  },
  {
   "w": "any.",
   "s": 24.16
  },
  {
   "w": "Then",
   "s": 24.96
  },
  {
   "w": "add",
   "s": 25.44
  },
  {
   "w": "the",
   "s": 25.68
  },
  {
   "w": "kani",
   "s": 25.8
  },
  {
   "w": "stub",
   "s": 26.16
  },
  {
   "w": "attribute:",
   "s": 26.56
  },
  {
   "w": "in",
   "s": 27.48
  },
  {
   "w": "this",
   "s": 27.6
  },
  {
   "w": "harness,",
   "s": 27.893
  },
  {
   "w": "replace",
   "s": 28.48
  },
  {
   "w": "rand's",
   "s": 28.96
  },
  {
   "w": "random",
   "s": 29.36
  },
  {
   "w": "with",
   "s": 29.92
  },
  {
   "w": "mock",
   "s": 30.16
  },
  {
   "w": "random.",
   "s": 30.48
  },
  {
   "w": "Run",
   "s": 31.44
  },
  {
   "w": "it",
   "s": 31.68
  },
  {
   "w": "with",
   "s": 31.84
  },
  {
   "w": "dash",
   "s": 32.08
  },
  {
   "w": "Z",
   "s": 32.4
  },
  {
   "w": "stubbing.",
   "s": 32.72
  },
  {
   "w": "Before",
   "s": 33.76
  },
  {
   "w": "anything",
   "s": 34.24
  },
  {
   "w": "else,",
   "s": 34.48
  },
  {
   "w": "Kani",
   "s": 35.04
  },
  {
   "w": "tells",
   "s": 35.36
  },
  {
   "w": "you",
   "s": 35.68
  },
  {
   "w": "which",
   "s": 35.84
  },
  {
   "w": "stubs",
   "s": 36.08
  },
  {
   "w": "it",
   "s": 36.48
  },
  {
   "w": "used.",
   "s": 36.64
  },
  {
   "w": "Then",
   "s": 37.44
  },
  {
   "w": "one",
   "s": 37.92
  },
  {
   "w": "check,",
   "s": 38.16
  },
  {
   "w": "and",
   "s": 38.68
  },
  {
   "w": "it",
   "s": 38.8
  },
  {
   "w": "holds.",
   "s": 38.96
  },
  {
   "w": "Is",
   "s": 40
  },
  {
   "w": "the",
   "s": 40.16
  },
  {
   "w": "swap",
   "s": 40.4
  },
  {
   "w": "fair?",
   "s": 40.64
  },
  {
   "w": "A",
   "s": 41.52
  },
  {
   "w": "random",
   "s": 41.6
  },
  {
   "w": "key",
   "s": 42.08
  },
  {
   "w": "can",
   "s": 42.4
  },
  {
   "w": "be",
   "s": 42.56
  },
  {
   "w": "any",
   "s": 42.84
  },
  {
   "w": "u-thirty-two,",
   "s": 43.12
  },
  {
   "w": "and",
   "s": 44.28
  },
  {
   "w": "so",
   "s": 44.4
  },
  {
   "w": "can",
   "s": 44.64
  },
  {
   "w": "kani",
   "s": 44.8
  },
  {
   "w": "any.",
   "s": 45.28
  },
  {
   "w": "So",
   "s": 45.92
  },
  {
   "w": "nothing",
   "s": 46.08
  },
  {
   "w": "the",
   "s": 46.4
  },
  {
   "w": "real",
   "s": 46.56
  },
  {
   "w": "function",
   "s": 46.88
  },
  {
   "w": "could",
   "s": 47.28
  },
  {
   "w": "return",
   "s": 47.44
  },
  {
   "w": "has",
   "s": 48
  },
  {
   "w": "been",
   "s": 48.16
  },
  {
   "w": "left",
   "s": 48.32
  },
  {
   "w": "out.",
   "s": 48.56
  }
 ]
};
