window.NARR = window.NARR || {};
window.NARR["F27"] = {
 "id": "F27",
 "model": "eleven_v4",
 "voice": "clyde",
 "voiceId": "wyWA56cQNU2KqUW4eCsI",
 "hash": "b44aced2a6d7817c",
 "duration": 41.92,
 "cues": {
  "s1": 11.52,
  "s2": 21.52,
  "s3": 33.44
 },
 "gaps": [],
 "text": "Instead of writing registers everywhere, handle pins through an I-O module. It makes a pin an output, plain I-O rather than a peripheral, and sets it high or low. Who calls the setup? Let each subsystem initialize its own pins: the L-E-D module sets up the L-E-D pin, the button module the button. One big init function for every pin is tempting, and saves a little space. But pull a module out to reuse it, and its setup stays behind. Per-module setup comes along. The one exception is the I-O map: all the pins stay together in one header, on purpose, so the hardware interface is easy to see.",
 "script": "Instead of writing registers everywhere, handle pins through an I-O module. It makes a pin an output, plain I-O rather than a peripheral, and sets it high or low. Who calls the setup? Let each subsystem initialize its own pins: the L-E-D module sets up the L-E-D pin, the button module the button. One big init function for every pin is tempting, and saves a little space. But pull a module out to reuse it, and its setup stays behind. Per-module setup comes along. The one exception is the I-O map: all the pins stay together in one header, on purpose, so the hardware interface is easy to see.",
 "words": [
  {
   "w": "Instead",
   "s": 0
  },
  {
   "w": "of",
   "s": 0.44
  },
  {
   "w": "writing",
   "s": 0.56
  },
  {
   "w": "registers",
   "s": 0.96
  },
  {
   "w": "everywhere,",
   "s": 1.68
  },
  {
   "w": "handle",
   "s": 2.48
  },
  {
   "w": "pins",
   "s": 2.88
  },
  {
   "w": "through",
   "s": 3.28
  },
  {
   "w": "an",
   "s": 3.44
  },
  {
   "w": "I-O",
   "s": 3.6
  },
  {
   "w": "module.",
   "s": 4
  },
  {
   "w": "It",
   "s": 4.96
  },
  {
   "w": "makes",
   "s": 5.16
  },
  {
   "w": "a",
   "s": 5.32
  },
  {
   "w": "pin",
   "s": 5.44
  },
  {
   "w": "an",
   "s": 5.76
  },
  {
   "w": "output,",
   "s": 6
  },
  {
   "w": "plain",
   "s": 7
  },
  {
   "w": "I-O",
   "s": 7.28
  },
  {
   "w": "rather",
   "s": 7.92
  },
  {
   "w": "than",
   "s": 8.32
  },
  {
   "w": "a",
   "s": 8.453
  },
  {
   "w": "peripheral,",
   "s": 8.56
  },
  {
   "w": "and",
   "s": 9.44
  },
  {
   "w": "sets",
   "s": 9.6
  },
  {
   "w": "it",
   "s": 9.84
  },
  {
   "w": "high",
   "s": 10
  },
  {
   "w": "or",
   "s": 10.32
  },
  {
   "w": "low.",
   "s": 10.48
  },
  {
   "w": "Who",
   "s": 11.52
  },
  {
   "w": "calls",
   "s": 11.68
  },
  {
   "w": "the",
   "s": 12
  },
  {
   "w": "setup?",
   "s": 12.16
  },
  {
   "w": "Let",
   "s": 13.2
  },
  {
   "w": "each",
   "s": 13.44
  },
  {
   "w": "subsystem",
   "s": 13.76
  },
  {
   "w": "initialize",
   "s": 14.48
  },
  {
   "w": "its",
   "s": 15.16
  },
  {
   "w": "own",
   "s": 15.36
  },
  {
   "w": "pins:",
   "s": 15.6
  },
  {
   "w": "the",
   "s": 16.56
  },
  {
   "w": "L-E-D",
   "s": 16.72
  },
  {
   "w": "module",
   "s": 17.2
  },
  {
   "w": "sets",
   "s": 17.68
  },
  {
   "w": "up",
   "s": 18
  },
  {
   "w": "the",
   "s": 18.12
  },
  {
   "w": "L-E-D",
   "s": 18.32
  },
  {
   "w": "pin,",
   "s": 18.8
  },
  {
   "w": "the",
   "s": 19.52
  },
  {
   "w": "button",
   "s": 19.6
  },
  {
   "w": "module",
   "s": 19.92
  },
  {
   "w": "the",
   "s": 20.48
  },
  {
   "w": "button.",
   "s": 20.64
  },
  {
   "w": "One",
   "s": 21.52
  },
  {
   "w": "big",
   "s": 21.84
  },
  {
   "w": "init",
   "s": 22.16
  },
  {
   "w": "function",
   "s": 22.68
  },
  {
   "w": "for",
   "s": 22.96
  },
  {
   "w": "every",
   "s": 23.12
  },
  {
   "w": "pin",
   "s": 23.44
  },
  {
   "w": "is",
   "s": 23.76
  },
  {
   "w": "tempting,",
   "s": 24.08
  },
  {
   "w": "and",
   "s": 24.92
  },
  {
   "w": "saves",
   "s": 25.12
  },
  {
   "w": "a",
   "s": 25.4
  },
  {
   "w": "little",
   "s": 25.56
  },
  {
   "w": "space.",
   "s": 25.76
  },
  {
   "w": "But",
   "s": 26.72
  },
  {
   "w": "pull",
   "s": 26.96
  },
  {
   "w": "a",
   "s": 27.12
  },
  {
   "w": "module",
   "s": 27.36
  },
  {
   "w": "out",
   "s": 27.6
  },
  {
   "w": "to",
   "s": 27.88
  },
  {
   "w": "reuse",
   "s": 28
  },
  {
   "w": "it,",
   "s": 28.48
  },
  {
   "w": "and",
   "s": 28.84
  },
  {
   "w": "its",
   "s": 28.96
  },
  {
   "w": "setup",
   "s": 29.32
  },
  {
   "w": "stays",
   "s": 29.6
  },
  {
   "w": "behind.",
   "s": 29.92
  },
  {
   "w": "Per-module",
   "s": 30.96
  },
  {
   "w": "setup",
   "s": 31.68
  },
  {
   "w": "comes",
   "s": 32.16
  },
  {
   "w": "along.",
   "s": 32.6
  },
  {
   "w": "The",
   "s": 33.44
  },
  {
   "w": "one",
   "s": 33.56
  },
  {
   "w": "exception",
   "s": 33.68
  },
  {
   "w": "is",
   "s": 34.32
  },
  {
   "w": "the",
   "s": 34.48
  },
  {
   "w": "I-O",
   "s": 34.72
  },
  {
   "w": "map:",
   "s": 35.12
  },
  {
   "w": "all",
   "s": 35.92
  },
  {
   "w": "the",
   "s": 36.12
  },
  {
   "w": "pins",
   "s": 36.24
  },
  {
   "w": "stay",
   "s": 36.68
  },
  {
   "w": "together",
   "s": 36.88
  },
  {
   "w": "in",
   "s": 37.28
  },
  {
   "w": "one",
   "s": 37.44
  },
  {
   "w": "header,",
   "s": 37.76
  },
  {
   "w": "on",
   "s": 38.32
  },
  {
   "w": "purpose,",
   "s": 38.48
  },
  {
   "w": "so",
   "s": 39.36
  },
  {
   "w": "the",
   "s": 39.52
  },
  {
   "w": "hardware",
   "s": 39.8
  },
  {
   "w": "interface",
   "s": 40.08
  },
  {
   "w": "is",
   "s": 40.64
  },
  {
   "w": "easy",
   "s": 40.88
  },
  {
   "w": "to",
   "s": 41.2
  },
  {
   "w": "see.",
   "s": 41.52
  }
 ]
};
