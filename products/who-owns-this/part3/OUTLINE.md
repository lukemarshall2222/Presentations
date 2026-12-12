# A Window, Not a Copy
### Slices in Rust: the first-word problem, an index that goes stale, string slices and their ranges, UTF-8 boundaries, `&str` returns that turn a run-time bug into a compile error, literals as slices, `&str` parameters, and array slices
*An explainer for "The Slice Type" in* The Rust Programming Language, *3rd edition (Klabnik, Nichols and Krycho; `material/The-Rust-PL.pdf`, PDF pages 82–86). Code, compiler messages, panics and outputs are the old deck's, from rustc/cargo 1.98.1 (edition 2024) runs, with the measured run-time facts of the old outline (Appendix A).*

A rendered video (Remotion, 1920×1080) of 16 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 16 files `F01.mp3` … `F16.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 3", no "as we saw". The two facts it needs from before, borrowing and the many-readers-or-one-writer rule, are stated on screen where they are used (S0.1, S3.2). The screen never says "the book", "chapter", "appendix", "listing", "figure" or a section name; page tags like *[pp. 83–84]* are production notes only. Three recorded lines point outside the video (F11, F13, F15); they stay as recorded (Appendix D).
- **No people.** The recorded voice names none; "a user" (F06) is a role. Anything drawn is a strip of film, a slate, a loupe, a spindle, a film can, a clip on a track or a diagram, never a figure.
- **Forward references are dropped** on screen. F15's closing line about slices of other collections gets no picture.
- **Code is exact.** Every Rust snippet, terminal line, panic and compiler message on screen is the one the old deck showed, from the real rustc/cargo 1.98.1 runs. No output is invented. Anything drawn that is not real output is labelled: the film strips, grease-pencil marks, slates, synchronizer, timecode slips, IN and OUT marks, loupe, cut list, editing track, spindle and film cans (*illustration*), the example `"goodbye"` (*for example*), the garbage pattern (*illustration*), and the contour map over the code (*illustration*).
- **The voiceover is fixed.** Same 16 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (21.04 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "window" (30.36 s)*). Nothing is scheduled past a scene's recorded end.
- **Two pause beats** (S1.4, F06, and S3.3, F12), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-1 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: each byte paired with its index, a loop's counter stopping at the space, a saved number draining of meaning when its string is emptied, a read stopped at the end of an empty string, IN and OUT marks on the original bytes, a dropped bound snapping to the head or tail, a cut that falls inside a character, a returned slice that is the very bytes of `s`, a borrow's region with `clear` standing inside it. None is decoration.
  - No device is used twice, in this video or in its two companions (*One Owner at a Time*, *Borrow, Don't Take*). The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-2 recalls S1-1's edge numbers; S4-3 recalls S2-1's `world`; S5-1 recalls S2-1's window).
  - The metaphor world of this video is **a film editor's cutting room**: a string's bytes are frames on a strip of film, a slice is an IN mark and an OUT mark on the original strip with nothing cut out or copied, a returned slice is a line in a cut list that names the source reel, a borrow is a clip laid on a track. Plain code motion (a token marked, a caret under an error, a line moving above another) needs no metaphor. Nothing is borrowed from the other worlds of this series (a camp, a market stall, a piano tuner's workshop, a classroom, canal locks, moving house, a bicycle-share scheme, a drawing office, a driving school) or of earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp or rows of status chips; no film-strip splice (an earlier video spliced a strip into a view), no leader countdown (the countdown ring is the only count); no stamp of any kind.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `saturation` (S1-3): the saved `word = 5` drained to grey once the `String` is emptied: a number that no longer means anything;
    - `fractalNoise` (S1-4): the garbage a program could read past the end of an empty string, shown for a moment behind the bar that stops it;
    - `magnify` (S2-3): a loupe on the light box over the accented `é`, showing it is two bytes;
    - `vibrance` (S3-1): the five `hello` bytes inside `s` itself coming alive when the returned word is named: the word is those bytes, not a copy;
    - `contourLines` (S3-2): `word`'s borrow drawn as high ground over the code, from `&s` to `{word}`, with `s.clear()` standing inside it;
    - `scale` (S4-1): the view pulling back from a literal's 13 bytes until they are a short band inside the whole program.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½. Inside Rust code and panics, symbols stay exactly as rustc prints them (`..`, `b' '`, `'é'`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 8:08.9 of recorded speech (488.9 s over 16 frames, including the two 4 s pauses), about **8:19** with ~0.65 s per scene for tails and gaps. 6 sections, 16 slides. |
| **Assumed audience** | Has written code in another language and has seen `let`, `fn`, `for` and `println!`. Knows, or accepts on screen, that a function can borrow a value with `&`, and that a value can't be borrowed mutably while an immutable borrow is still in use. |
| **Thesis** | A slice is a reference to part of a value: a pointer and a length into the original bytes, nothing copied. Returning a loose index leaves the caller with a number that can silently go stale; returning a slice ties the result to the data, so the same mistake becomes a compile error. String literals are slices, `&str` parameters accept both kinds of text, and arrays have slices too. |
| **One-line answer** | Return a window onto the data, not a number about it, and the compiler keeps the two in step. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Slice**, **string slice** (`&str`, "ampersand stir"), **range** (`0..5`, start included, end not) and its shorthand (`..2`, `3..`, `..`).
- **Byte**, **index**, `as_bytes`, `iter`, `enumerate`, the byte literal `b' '`.
- **Panic**; **UTF-8**, a **char boundary**, **ASCII**.
- **Deref coercion**; **array slice** (`&[i32]`).
- Error code **E0502**.

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `..`, `&str`, `b' '` and `{word}` look as typed. At most 11 lines in a code card (`first_word`, S1.1 and S3.1).
- **Compiler messages in rustc's own layout** (the `error[E0502]` header, the gutter with the old deck's line numbers, the source lines, the underlines and labels); **panics** as cargo prints them, `thread 'main' panicked at …` then the message.
- **Byte strips** are drawn as frames on a strip of film, one byte a frame, the index printed under each frame as an edge number; a space shows as `␣`.
- **Captions are plain English,** at most ~3 lines beside a card.
- **Spoken forms:** ampersand stir (`&str`), ampersand String (`&String`), first word (`first_word`), as bytes (`as_bytes`), "b followed by a space in single quotes" (`b' '`), zero dot dot five (`0..5`), dot dot two (`..2`), three dot dot (`3..`), i-thirty-two (`i32`), deref coercion. The screen always writes the code form (Appendix B).

### Visual language
- **Ground and type,** from the Remotion kit (`kit.tsx` `C`): near-black ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **One palette for all ten Rust-book videos,** with the kit's hex values:
  - **keywords** violet #b39dff (`let`, `mut`, `fn`, `for`, `in`, `if`, `return`, and `&`);
  - **types** teal #5ec4b6 (`String`, `str`, `usize`, `i32`);
  - **values and literals** gold #ffbf5e: numbers, and strings, chars and byte literals too, as the old deck drew them (its one literal colour, `--a`);
  - **functions and macros** blue #6aa9ff (`println!`, `assert_eq!`, `String::from`, `first_word`);
  - **comments** dim #a3a9b6;
  - **compiler errors and panics** red #ff6b6b; **warnings** gold #ffbf5e; **success** green #5fd99a;
  - **code card** panel #1f232b with a Rust-orange edge #e08a5b; **terminal panels** a darker ground #111318 with slate #9aa3b5 chrome and title;
  - **memory**: the stack gold #ffbf5e, the heap bytes and pointers blue #6aa9ff, slices and other references violet #b39dff; a literal's bytes inside the program slate #9aa3b5.
  - The countdown ring is amber, the kit's #ffbf5e, and appears only in S1.4 and S3.3.
- **The cutting-room pictures are drawn flat,** in thin outlines of the same palette: a strip of film as a row of frames between two sprocket rails, IN and OUT marks as violet brackets clipped to the rails, a slate as a small board with a hinged clapper. No people, no studio names or logos.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** One look for all Rust: a dark panel with an orange edge, highlighted token by token (roles above); lines can be lit with a soft bar and a token can take a coloured mark.
2. **The terminal card.** A darker panel with three slate dots and a title (*cargo run*, *output*, or the old deck's *output (each result, printed)*), printing panics and real output line by line.
3. **The compiler message card.** rustc's message laid out as rustc prints it: a red header, a slate gutter, the source lines, red underlines with their labels. In S3.2.
4. **The memory diagram.** Stack entries (gold for a `String`, violet for a slice, each a name over its rows) and the bytes as a strip of film with edge numbers, joined by pointer arrows. First in S1.1 (the strip alone); appears in S1.2–S1.3, S2.1–S2.3, S3.1, S3.3, S4.1 and S4.3.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S1.4 and S3.3. Nothing else is in the top-right while it is up.

### Running examples (all as the old deck showed them)
- **`"hello world"`**: eleven bytes, `h e l l o ␣ w o r l d` at 0–10, the space at 5 (throughout).
- **`first_word`**, first returning `usize`, then `&str` (S1, S3, S4).
- **`s.clear()`** after `let word = first_word(&s);` (S1.3, S3.2, S3.3).
- **`"héllo"`** for the UTF-8 boundary (S2.3); **`[1, 2, 3, 4, 5]`** for an array slice (S4.3).

### Pause beats (4 s countdown ring)
1. **S1.4, what happens?** After the `String` has been emptied, `word` is used to take the first five bytes of `s` with the slice syntax: `word` is 5 and `s` is empty. *What happens?* *(It compiles, because nothing ties `word` to `s`. But when it runs, the program panics: end byte index 5 is out of bounds for a string of length 0. At least it stops rather than reading garbage, but the bug is only found when that line actually runs, maybe in front of a user.)*
2. **S3.3, swap two lines.** The same program, with the print moved before the call to `clear`. *Does it compile?* *(Yes. `word` is last used in the print, so its borrow ends there, before `clear` needs its mutable reference; the two borrows don't overlap. It prints `the first word is: hello`, and then the `String` is emptied with no slice left pointing into it.)*

---

## S0. Cold open (~0.9 min) *[p. 82]*

**S0.1: The first word**
- A small problem: take a string of words separated by spaces and return the first word.
- Given `hello world`, give back `hello`; with no space, the whole string is one word, so give back all of it.
- The function only needs to look, so it can borrow the string. But what should it return?

*Voiceover (recorded, F01, 28.72 s; cues s1 9.60 · s2 19.60):*
> Here's a small programming problem. Write a function that takes a string of words separated by spaces, and returns the first word it finds. {s1} Given hello world, it should give back hello. And if there's no space at all, the whole string is one word, so it should give back the whole thing. {s2} The function only needs to look at the string, so it can borrow it rather than own it. But what should it return? That turns out to be the interesting part.

*Animation, slide S0-1 · The first word*
- On "problem." (1.60 s) the heading *a small task*; on "Write" (2.72 s) a card, *take a string of words separated by spaces, and return the first word*, set in full by "finds." (8.40 s).
- **The device: the first word marked on a strip of film with a grease pencil** (*illustration*: the string's bytes as frames). s1 (9.60 s): on "hello" (10.08 s) a strip of eleven frames, `h e l l o ␣ w o r l d`, slides in; on "hello." (12.40 s) a white grease-pencil bracket is drawn under the first five frames, *"hello"*.
- On "space" (14.08 s) a second strip, `g o o d b y e` (*for example*), with no space anywhere; on "whole" (18.24 s) the pencil brackets all seven frames, *no space: all of it*.
- s2 (19.60 s): on "borrow" (22.64 s) a violet `&` clips onto the first strip's leader, *borrowed, not owned*; on "return?" (25.28 s) a red question sets at the right, *but what should it return?*; on "interesting" (27.68 s) the pencil bracket under `hello` pulses once.

**S0.2: Title and road map**
- The answer is a slice: a reference to part of a value. The title, *A Window, Not a Copy*.
- Five stops: an index; it goes stale; slices; caught; `&str` everywhere.

*Voiceover (recorded, F02, 25.04 s; cues s1 4.48):*
> The answer is a slice: a reference to part of a value. {s1} First, we'll try returning a number, the position where the word ends, and see how that goes wrong. Then string slices, and how they fix it, so that a bug that used to show up at run time becomes a compile error. And finally, why slices turn up all over Rust: in string literals, in function parameters, and in arrays.

*Animation, slide S0-2 · Title and road map*
- On "slice:" (1.04 s) the title *A Window, Not a Copy* sets large; on "part" (2.96 s) a dim subtitle, *slices: references to part of a value*.
- **The device: five slates chalked as the stops are named** (*illustration*: a row of small clapperboards). s1 (4.48 s): five blank slates set in a row under the title; on "number," (6.08 s) slate 1 is chalked in gold, *1 · an index*; on "wrong." (9.76 s) slate 2 in red, *2 · it goes stale*.
- On "slices," (11.28 s) slate 3 in violet, *3 · slices*; on "compile" (16.08 s) slate 4 in green, *4 · caught*.
- On "literals," (21.60 s) slate 5 in teal, *5 · `&str` everywhere*; on "arrays." (24.16 s) its clapper snaps shut once.

---

## S1. An index (~2.2 min) *[pp. 82–83]*

**S1.1: First try: return an index**
- Without slices, the natural return is a number: the index where the first word ends.
  ```rust
  fn first_word(s: &String) -> usize {
      let bytes = s.as_bytes();

      for (i, &item) in bytes.iter().enumerate() {
          if item == b' ' {
              return i;
          }
      }

      s.len()
  }
  ```
- `as_bytes` gives the bytes; `iter().enumerate()` pairs each byte with its index as a tuple, `i` the index and `&item` the byte, unpacked by the `&` in the pattern.
- If the byte is a space, `b' '`, return its index; if there is none, the whole string is the word: return its length.

*Voiceover (recorded, F03, 35.60 s; cues s1 7.44 · s2 12.80 · s3 24.64 · s4 31.12):*
> Without slices, the natural thing to return is a number: the index where the first word ends, at the space. {s1} To look at the string byte by byte, as bytes turns it into an array of bytes. {s2} Then iter goes through them, and enumerate pairs each one with its index, as a tuple: i is the index, and item is a reference to the byte, which the ampersand in the pattern unpacks. {s3} If the byte is a space, written b followed by a space in single quotes, we return its index. {s4} If we never find one, the whole string is the word, so we return its length.

*Animation, slide S1-1 · First try: return an index*
- On "number:" (2.96 s) the code card; its return type `usize` takes a gold mark. On "space." (6.40 s) a strip of frames `h e l l o ␣ w o r l d` sets at the right (recurring 4).
- s1 (7.44 s): on "as" (9.76 s) `s.as_bytes()` takes a blue mark; on "array" (11.28 s) the frames turn into byte cells, captioned *the String as bytes*.
- **The device: edge numbers printed along the strip, each frame paired with its number.** s2 (12.80 s): on "iter" (13.12 s) `bytes.iter().enumerate()` takes a violet mark; on "enumerate" (14.64 s) a small edge number prints under each cell, `0` to `10`, left to right; on "tuple:" (17.44 s) `(i, &item)` lights; on "i" (18.40 s) a violet thread ties `i` to one edge number, and on "item" (19.92 s) a second thread ties `&item` to the cell above it; on "unpacks." (23.64 s) the `&` of `&item` pulses.
- s3 (24.64 s): on "b" (26.64 s) `b' '` and `return i;` take gold marks; on "quotes," (28.64 s) the `␣` cell lights gold.
- s4 (31.12 s): on "whole" (32.68 s) `s.len()` takes a green mark; on "length." (35.04 s) a green bracket spans all eleven cells, *no space: the whole length*.

**S1.2: Walking the bytes**
- `hello world` is eleven bytes, at positions 0 to 10.
- The loop starts at 0: `h`, not a space; `e`, not a space; and on through the `l`s and the `o`.
- At position 5 it finds the space and returns 5: `first_word(&s)  ⇒  5`, the bytes before position 5. Correct; the trouble is what happens next.

*Voiceover (recorded, F04, 28.24 s; cues s1 6.24 · s2 14.56):*
> Let's run it on hello world. That's eleven bytes, at positions zero to ten. {s1} The loop starts at zero: h, not a space. e, not a space. And so on, through the l's and the o. {s2} At position five, it finds the space, and returns five. So first word of hello world is five: the word is the bytes before position five. That's correct. The trouble is what happens next.

*Animation, slide S1-2 · Walking the bytes*
- On "world." (1.36 s) the byte strip with its edge numbers (callback S1-1); on "eleven" (2.84 s) a count, *11 bytes*; on "zero" (4.72 s) the edge numbers light from end to end, finishing on "ten." (5.36 s).
- **The device: the strip wound through a synchronizer, its counter ticking frame by frame** (*illustration*: a fixed gate over one frame and a counter `i`). s1 (6.24 s): on "starts" (6.76 s) the gate sits over frame 0, counter `i = 0`; on "h," (8.16 s) a green tick, *not a space*; on "e," (10.08 s) the strip advances one frame, `i = 1`, and ticks; on "on," (12.24 s) it advances through `l` and `l`, ticking on "l's" (12.96 s), and through `o` on "o." (13.68 s).
- s2 (14.56 s): on "five," (15.28 s) the strip advances to frame 5, `i = 5`; on "space," (16.64 s) the gate rings gold round the `␣`; on "five." (17.68 s) the counter stops.
- On "first" (19.12 s) a gold card, `first_word(&s)  ⇒  5`; on "before" (23.12 s) a bracket under frames 0–4, *the word: the bytes before position 5*; on "correct." (25.40 s) a green ✓.

**S1.3: The index goes stale**
- `main` saves the result, 5, in `word`, then empties the `String`:
  ```rust
  fn main() {
      let mut s = String::from("hello world");

      let word = first_word(&s); // word is 5

      s.clear(); // s is now ""

      // word is still 5, but it means nothing now
  }
  ```
- It compiles without complaint: `word` is just a number with no connection to `s`; keeping them in sync is up to you.
- Worse: a `second_word` would return two numbers, `fn second_word(s: &String) -> (usize, usize) {`, and both can go stale the same way.

*Voiceover (recorded, F05, 31.36 s; cues s1 4.24 · s2 22.56):*
> Here, main saves the result, five, in word. {s1} Then it calls clear, which empties the String. word still holds five, but five no longer means anything: there's no word there any more. And this program compiles without a single complaint, because word is just a number, with no connection to s. Keeping them in sync is up to you. {s2} And it gets worse. A function for the second word would need to return two numbers, a start and an end, both of which can go stale in the same way.

*Animation, slide S1-3 · The index goes stale*
- On "main" (0.72 s) the code card; on "five," (2.40 s) `word` in line 4 takes a gold mark. **The device: a timecode slip that outlives its strip** (*illustration*). At the right, the strip `h e l l o ␣ w …` and, on "word." (3.28 s), a gold slip pinned beside it, `word = 5`, with a thread from the slip to frame 5.
- s1 (4.24 s): on "clear," (4.96 s) `s.clear();` takes a red mark; on "empties" (5.96 s) the strip winds away and is gone, leaving a dashed empty gate, *s: empty*; the slip's thread hangs loose.
- On "holds" (8.08 s) the slip still reads `word = 5`; on "means" (10.36 s) `saturation` drains it to grey, 10.36–12.40 s: *a 5 that means nothing now*.
- On "compiles" (14.12 s) a red line, *compiles without complaint*; on "connection" (18.72 s) the loose thread drops away from the slip; on "sync" (20.88 s) a dim caption, *keeping them in sync is up to you*.
- s2 (22.56 s): on "second" (24.96 s) `fn second_word(s: &String) -> (usize, usize) {` sets under the code; on "start" (27.52 s) and "end," (28.24 s) two more slips pin beside the empty gate; on "stale" (29.92 s) both go dim, *two loose numbers to keep in sync*.

**S1.4: Your turn: what happens?** *(pause beat)*
- After the `String` is emptied, `word` is used to take the first five bytes of `s`: `word == 5`, `s == ""`. What does `&s[0..word]` do?
- Answer: it compiles, because nothing ties `word` to `s`, then panics when it runs:
  ```console
  thread 'main' panicked at src/main.rs:14:15:
  end byte index 5 is out of bounds for string of length 0
  ```
- At least it stops rather than reading garbage, but the bug is found only when that line runs, maybe in front of a user.

*Voiceover (recorded, F06, 39.07 s; cues s1 19.07; pause 15.07–19.07):*
> Your turn. Suppose that, after the String has been emptied, you use word to take the first five bytes of s, using the slice syntax we're about to meet. word is five, and s is empty. What happens? `<gap 4>` {s1} It compiles, because nothing ties word to s. But when it runs, the program panics: end byte index five is out of bounds for a string of length zero. At least it stops, rather than reading garbage. But the bug is only found when that line actually runs, maybe in front of a user.

*Animation, slide S1-4 · Your turn: what happens?*
- On "turn." (0.24 s) a gold question card; on "emptied," (3.44 s) `word == 5      s == ""` sets in it; on "slice" (8.40 s) *What does `&s[0..word]` do?*; on "five," (11.60 s) the `5` glows, and on "empty." (13.20 s) the `""` glows.
- Pause, 15.07–19.07 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- s1 (19.07 s): on "compiles," (19.47 s) a green ✓ *compiles*; on "ties" (21.07 s) a dim note, *nothing ties `word` to `s`*. On "runs," (23.75 s) an empty gate (a strip of zero frames) sets under the card, with a gold arrow `0..5` reaching from its start out past its end; on "panics:" (24.83 s) a terminal card, *cargo run*, prints `thread 'main' panicked at src/main.rs:14:15:` and, on "end" (25.95 s), in red, `end byte index 5 is out of bounds for string of length 0`, complete by "zero." (29.55 s).
- **The device: the read stopped at the end, with garbage beyond it.** On "stops," (31.23 s) a red bar drops across the gold arrow at the gate's end, *it stops*; on "garbage." (32.87 s) `fractalNoise` fills the space beyond the bar, 32.87–34.30 s, the garbage a read could have found there (*illustration*), then fades behind the bar.
- On "found" (34.91 s) a dim caption, *found only when that line runs*.

---

## S2. String slices (~1.6 min) *[pp. 83–84]*

**S2.1: String slices**
- A string slice is a reference to part of a `String`:
  ```rust
  let s = String::from("hello world");
  let hello = &s[0..5];
  let world = &s[6..11];
  ```
- `&s[0..5]` is the bytes from 0 up to 5: the start included, the end not. `hello` is a pointer to byte 0 and a length of 5.
- `world` is a pointer to byte 6 (measured: 6 bytes past the start of the buffer) and a length of 5; len = end − start. No text is copied: a slice is a window onto the `String`'s own bytes.

*Voiceover (recorded, F07, 32.64 s; cues s1 6.08 · s2 21.04):*
> A string slice is a reference to part of a String. Here's s, holding hello world. {s1} Ampersand s, with zero dot dot five in square brackets, is a slice of the bytes from zero up to five. The start is included, and the end isn't. So hello is a pointer to byte zero, and a length of five. {s2} And world is the slice from six to eleven: a pointer to byte six, and again a length of five. No text is copied. A slice is a window onto the String's own bytes.

*Animation, slide S2-1 · String slices*
- On "reference" (1.28 s) the heading *String slices*; on "s," (3.68 s) the code card's first line and the memory diagram: `s` (`ptr • · len 11 · capacity 11`) pointing at the strip `h e l l o ␣ w o r l d` with edge numbers `0`–`10`.
- **The device: IN and OUT marks on the original strip.** s1 (6.08 s): line 2 sets, `let hello = &s[0..5];`; on "zero" (7.68 s) a violet IN mark clips onto the rails before frame 0; on "five" (8.72 s) a violet OUT mark clips onto the frame line between frames 4 and 5. On "start" (14.00 s) the IN mark glows, *included*; on "end" (15.52 s) the OUT mark glows on its frame line, frame 5 outside it, *not included*.
- On "hello" (17.12 s) a violet stack entry `hello` (`ptr • · len 5`) sets; on "pointer" (18.16 s) its arrow draws to frame 0; on "length" (19.76 s) its `len 5` lights with the five frames between the marks.
- s2 (21.04 s): line 3 sets; on "six" (22.88 s) a second IN mark at frame 6, and on "eleven:" (23.28 s) its OUT mark after frame 10; on "pointer" (24.40 s) `world` (`ptr • · len 5`) with its arrow to frame 6, *6 bytes past the start* (measured); on "length" (26.44 s) a caption, *len = end − start*.
- On "copied." (28.48 s) nothing leaves the strip, and the two marked ranges stay where they are; on "window" (30.36 s) a violet window outline settles over `world`'s range, *a window onto the String's own bytes*.

**S2.2: Range shorthand**
- Starting at 0, leave out the 0: `&s[0..2]` = `&s[..2]`.
- Running to the end, leave out the end: `&s[3..len]` = `&s[3..]`, with `let len = s.len();`.
- Leave out both for the whole `String`: `&s[0..len]` = `&s[..]`.

*Voiceover (recorded, F08, 20.96 s; cues s1 2.72 · s2 10.72 · s3 17.76):*
> The range syntax has some shorthand. {s1} If the slice starts at zero, you can leave the zero out: dot dot two means the same as zero dot dot two. {s2} If it runs to the end of the String, you can leave out the end: three dot dot means from three to the length. {s3} And leave out both, and you get a slice of the whole String.

*Animation, slide S2-2 · Range shorthand*
- On "shorthand." (1.52 s) the heading and the strip `h e l l o ␣ w o r l d` with its edge numbers, its left end drawn as the reel's head leader and its right end as the tail leader (*illustration*).
- **The device: a dropped bound snaps to the reel's head or tail.** s1 (2.72 s): on "zero," (3.92 s) `&s[0..2]` sets, with a bracket over frames 0–1; on "zero" (5.36 s) its `0` lifts out; on "two" (7.28 s) the line closes up to `&s[..2]`, and the bracket's left end slides onto the head leader and locks there; on "same" (8.24 s) `=` sets between the two forms.
- s2 (10.72 s): on "end:" (13.44 s) `&s[3..len]`, with a bracket over frames 3–10; on "three" (14.24 s) its `len` lifts out; on "means" (15.36 s) the line closes up to `&s[3..]`, the bracket's right end locking onto the tail leader; on "length." (16.88 s) a dim note, `let len = s.len();`.
- s3 (17.76 s): on "both," (18.32 s) `&s[0..len]` loses both bounds and closes up to `&s[..]`; on "whole" (20.00 s) a bracket spans head to tail.

**S2.3: Slices cut at characters**
- Slice ranges count bytes, not letters. Rust strings hold UTF-8 text, where some characters take more than one byte: in `héllo`, the `é` takes bytes 1 and 2.
- Slicing `&s[0..2]` cuts inside the `é`, and the program panics:
  ```console
  thread 'main' panicked at src/main.rs:3:15:
  end byte index 2 is not a char boundary; it is inside 'é' (bytes 1..3 of string)
  ```
- A slice must start and end between characters. From here on, the examples use plain ASCII, one byte per character.

*Voiceover (recorded, F09, 39.76 s; cues s1 19.28 · s2 29.68):*
> One caution. Slice ranges count bytes, not letters, and Rust strings hold UTF-8 text, where some characters take more than one byte. Take hello, spelled with an accent on the e. That accented e takes two bytes, at positions one and two. {s1} Try to slice from zero to two, and the cut falls inside the accented e. The program panics: end byte index two is not a char boundary. {s2} A slice has to start and end between characters. To keep things simple, the examples here stick to plain ASCII text, where every character is one byte.

*Animation, slide S2-3 · Slices cut at characters*
- On "Slice" (1.04 s) the heading *Slices cut at characters*; on "bytes," (2.72 s) a caption, *ranges count bytes*, and on "letters," (3.84 s) it adds *, not letters*. On "UTF-8" (6.24 s) a dim note, *UTF-8: some characters take more than one byte*.
- On "hello," (11.28 s) the strip for `héllo`: frames `h`, `é`, `l`, `l`, `o`, with byte numbers `0`–`5` along its edge; on "accent" (12.80 s) the `é` frame glows gold.
- **The device: a loupe on the light box over the accented e.** On "accented" (14.72 s) `magnify` swells the `é` frame under a round loupe (*illustration*), 14.72–18.80 s, showing it as two byte cells, `1` and `2`, joined by a gold bracket, *é: two bytes*; on "two." (18.32 s) the two numbers under the loupe pulse.
- s1 (19.28 s): on "slice" (19.60 s) `&s[0..2]` sets at the right; on "cut" (21.80 s) a red dashed cut line drops onto the line between bytes 1 and 2, inside the `é`; on "panics:" (25.20 s) a terminal card, *cargo run*, prints `thread 'main' panicked at src/main.rs:3:15:` and, in red, `end byte index 2 is not a char boundary; it is inside 'é' (bytes 1..3 of string)`, complete by "boundary." (28.64 s).
- s2 (29.68 s): on "between" (31.76 s) the cut line slides to the frame line after the `é` and turns green, *cut between characters, never inside one*; on "ASCII" (36.56 s) a dim caption, *from here on: plain ASCII, one byte per character*.

---

## S3. Caught (~1.5 min) *[pp. 84–85]*

**S3.1: first_word returns a slice**
- The type of a string slice is written `&str`:
  ```rust
  fn first_word(s: &String) -> &str {
      let bytes = s.as_bytes();

      for (i, &item) in bytes.iter().enumerate() {
          if item == b' ' {
              return &s[0..i];
          }
      }

      &s[..]
  }
  ```
- Same loop; at the space it returns `&s[0..i]`, and with no space `&s[..]`. What comes back is the word itself: a pointer into `s` and a length.
- Because it is a reference to `s`, the compiler knows it depends on `s`. A `second_word` would work the same way.

*Voiceover (recorded, F10, 28.72 s; cues s1 3.52 · s2 7.52):*
> Now let's rewrite first word to return a slice. {s1} The type of a string slice is written ampersand stir. {s2} The loop is the same, but when it finds the space, it returns a slice from the start up to that index, and if there's no space, a slice of the whole thing. What comes back is the word itself: a pointer into s and a length. Because it's a reference to s, the compiler knows it depends on s. A second word function would work the same way.

*Animation, slide S3-1 · first_word returns a slice*
- On "rewrite" (0.56 s) the code card with the new `first_word`.
- s1 (3.52 s): on "slice" (4.56 s) `-> &str` takes a violet mark; on "ampersand" (5.68 s) a violet note, *`&str`: a string slice*.
- s2 (7.52 s): on "same," (8.36 s) the loop lines dim slightly, unchanged; on "returns" (10.56 s) `return &s[0..i];` takes a green mark; on "whole" (15.68 s) `&s[..]` does too.
- **The device: a cut list that names the source reel** (*illustration*: an editor's cut-list card). On "What" (16.88 s), at the right, the strip `h e l l o ␣ w …` labelled *reel `s`*, and a small card, *reel `s` · from frame 0 · 5 frames*; on "word" (18.00 s) `vibrance` lifts the five `hello` frames inside the reel itself, 18.00–20.40 s: the word is those very bytes, not a copy; on "pointer" (19.44 s) the card's *from frame 0* lights, and on "length." (20.80 s) its *5 frames*.
- On "depends" (24.64 s) a violet tether joins the card to reel `s`, *borrows from s*; on "second" (26.40 s) a dim note, *a `second_word` would return a slice too*.

**S3.2: The stale bug, caught**
- The same bug again: take the first word, clear the `String`, then print the word.
  ```rust
  fn main() {
      let mut s = String::from("hello world");

      let word = first_word(&s);

      s.clear(); // error!

      println!("the first word is: {word}");
  }
  ```
  ```text
  error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable
  16 |     let word = first_word(&s);
     |                           -- immutable borrow occurs here
  18 |     s.clear(); // error!
     |     ^^^^^^^^^ mutable borrow occurs here
  20 |     println!("the first word is: {word}");
     |                                   ---- immutable borrow later used here
  ```
- The rule: no mutable borrow while an immutable one is still in use. `word` borrows `s` and is used at the end; `clear` needs a mutable reference. The run-time bug is now caught before the program can run.

*Voiceover (recorded, F11, 35.44 s; cues s1 6.16 · s2 15.68):*
> Now try the same bug again: take the first word, clear the String, then print the word. {s1} This time it doesn't compile. Error E0502: cannot borrow s as mutable because it is also borrowed as immutable. {s2} It's the borrowing rule from before. word is a reference into s, and it's used in the print at the end. clear has to change the String, so it needs a mutable reference, and you can't have one while an immutable one is still in use. The bug that used to show up at run time, or not at all, is now caught before the program can even run.

*Animation, slide S3-2 · The stale bug, caught*
- On "bug" (1.04 s) the code card; its lines light as named: on "take" (2.28 s) line 4, on "clear" (3.52 s) line 6, on "print" (4.88 s) line 8.
- s1 (6.16 s): on "compile." (7.36 s) the compiler message card (recurring 3); on "E0502:" (8.88 s) its header; its three labels set by "immutable." (14.48 s): *immutable borrow occurs here* at `&s`, *mutable borrow occurs here* at `s.clear()`, *immutable borrow later used here* at `{word}`.
- **The device: `word`'s borrow drawn as high ground over the code, with `clear` standing inside it.** s2 (15.68 s): on "rule" (16.48 s) a caption at the right, *no `&mut` while a `&` is still in use* (the rule the voice recalls). On "reference" (18.64 s) `contourLines` raises a violet region of nested contour lines over the code card from `&s` in line 4 to `{word}` in line 8, highest at the two uses, 18.64–22.00 s, then holds as plain SVG lines; on "used" (20.24 s) `{word}` marks the far peak.
- On "clear" (22.16 s) `s.clear();` lights red, standing between the contour lines; on "mutable" (24.56 s) a gold `&mut s` tag hangs from it; on "can't" (26.08 s) the tag turns red; on "use." (28.48 s) a note under the caption, *`clear` needs `&mut s`; `word` still reads `s`*.
- On "caught" (33.04 s) a green line, *caught before it runs*.

**S3.3: Your turn: swap two lines** *(pause beat)*
- The same program, but the print comes before `clear`:
  ```rust
  let mut s = String::from("hello world");

  let word = first_word(&s);
  println!("the first word is: {word}");
  s.clear();
  ```
  Question: does it compile?
- Answer: yes. `word` is last used in the print, so its borrow ends there, before `clear` needs its mutable reference: no overlap. It prints `the first word is: hello`, then the `String` is emptied with no slice left pointing into it.

*Voiceover (recorded, F12, 26.91 s; cues s1 10.27; pause 6.27–10.27):*
> Your turn. Same program, but the print now comes before the call to clear. Does it compile? `<gap 4>` {s1} Yes. word is last used in the print, so its borrow ends there, before clear needs its mutable reference. The two borrows don't overlap. It prints: the first word is hello. And then the String is emptied, with no slice left pointing into it.

*Animation, slide S3-3 · Your turn: swap two lines*
- On "turn." (0.32 s) the code card with lines 1–3; on "print" (2.64 s) `println!("the first word is: {word}");` sets, and on "clear." (4.48 s) `s.clear();` sets last, under it. On "Does" (5.20 s) a gold question card at the right: *Does it compile now?*
- Pause, 6.27–10.27 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: two clips on one editing track, the first trimmed before the second begins** (*illustration*: a track under the code). s1 (10.27 s): on "Yes." (10.27 s) a green ✓ *yes* replaces the question. On "word" (11.27 s) a violet clip `word` lays on the track from line 3; on "print," (12.59 s) its tail trims back to end at the `println!`; on "ends" (14.11 s) the trim locks.
- On "clear" (15.55 s) a gold clip `&mut s` lays on the track after it, starting at `s.clear()`; on "overlap." (19.07 s) the gap between the two clips is bracketed green, *no overlap*.
- On "prints:" (20.39 s) a terminal card, *output*, prints `the first word is: hello`; on "emptied," (24.03 s) a small strip for `s` beside it empties; on "slice" (25.35 s) a dim note, *no slice left pointing into it*.

---

## S4. Slices everywhere (~1.5 min) *[pp. 85–86]*

**S4.1: String literals are slices**
- A string literal's text is stored inside the program itself. Its type is `&str`:
  ```rust
  let s: &str = "Hello, world!";
  ```
- A literal is a slice: a pointer to that text, wherever it sits in the program, and a length (13).
- `&str` is an immutable reference, which is why string literals can never be changed.

*Voiceover (recorded, F13, 24.72 s; cues s1 12.00):*
> Remember string literals, the text written in quotes, that's stored inside the program itself? Now we can say exactly what they are. The type of s here is ampersand stir. {s1} A literal is a slice: a pointer to that text, wherever it sits in the program, and a length. And because ampersand stir is an immutable reference, that's why string literals can never be changed.

*Animation, slide S4-1 · String literals are slices*
- On "literals," (0.96 s) `let s: &str = "Hello, world!";` sets large in the code card; on "stored" (3.68 s) its `"Hello, world!"` glows gold.
- On "type" (8.84 s) `&str` lights violet, and stays lit through "stir." (10.96 s).
- s1 (12.00 s): on "slice:" (13.04 s) a violet stack entry `s` (`ptr • · len 13`); on "pointer" (14.20 s) its arrow draws to a slate strip of 13 cells, `H e l l o , ␣ w o r l d !`, labelled *inside the program itself (read-only)*.
- **The device: pulling back to see where the text lives.** On "wherever" (15.40 s) `scale` shrinks the view about the 13 cells, 15.40–17.40 s, until they are one short slate band inside a long grey bar marked *the program file* (*illustration*); on "length." (17.60 s) `len 13` lights.
- On "immutable" (20.40 s) a small lock closes on `&str`; on "never" (23.52 s) the caption, *a literal is a `&str`: an immutable reference, so it can't be changed*.

**S4.2: Take &str, accept more**
- If `first_word` takes `&str` instead of `&String`, it works on both kinds of text, with the body unchanged:
  ```rust
  fn first_word(s: &str) -> &str { … }

  let my_string = String::from("hello world");
  first_word(&my_string[0..6]);  // a slice of a String
  first_word(&my_string[..]);    // all of it
  first_word(&my_string);        // a &String works too

  let my_string_literal = "hello world";
  first_word(&my_string_literal[0..6]);
  first_word(my_string_literal); // already a &str
  ```
- A plain `&String` is converted to a slice for you: deref coercion. Slices of literals work, and so does a literal itself.
- All of these return `hello`:
  ```console
  [hello] [hello] [hello] [hello] [hello]
  ```

*Voiceover (recorded, F14, 33.12 s; cues s1 9.28 · s2 11.36 · s3 23.36):*
> One more improvement. If first word takes ampersand stir instead of ampersand String, it can be used on both kinds of text. {s1} The body doesn't change at all. {s2} You can pass a slice of a String, part or all of it. And you can even pass a plain reference to a String, because Rust converts it to a slice for you, a feature called deref coercion. {s3} You can pass slices of literals too, and since a literal already is a string slice, you can pass the literal itself. All of these return hello.

*Animation, slide S4-2 · Take &str, accept more*
- On "improvement." (0.56 s) the code card; on "ampersand" (3.04 s) `s: &str` in line 1 takes a violet mark; on "both" (7.72 s) a violet note, *a slice parameter*.
- s1 (9.28 s): on "body" (9.44 s) the `{ … }` of line 1 glows dim, and on "all." (10.56 s) it settles: unchanged.
- **The device: one take-up spindle, five reels, one adapter** (*illustration*: a single spindle marked `&str` beside the card; each call's argument a small reel). s2 (11.36 s): on "slice" (12.28 s) the reel `&my_string[0..6]` drops onto the spindle, green ✓ by line 4; on "all" (14.08 s) `&my_string[..]`, ✓ by line 5; on "plain" (16.40 s) `&my_string` arrives with a wider hub that won't fit; on "converts" (18.84 s) an adapter ring clips into its hub and it seats, ✓ by line 6; on "coercion." (22.16 s) the adapter is labelled *deref coercion*.
- s3 (23.36 s): on "literals" (24.64 s) `&my_string_literal[0..6]` seats, ✓ by line 9; on "itself." (29.96 s) `my_string_literal` seats with no adapter, ✓ by line 10.
- On "All" (31.04 s) a terminal card, *output (each result, printed)*, prints `[hello] [hello] [hello] [hello] [hello]`, complete by "hello." (32.40 s).

**S4.3: Other slices**
- Slices aren't only for strings:
  ```rust
  let a = [1, 2, 3, 4, 5];
  let slice = &a[1..3];
  assert_eq!(slice, &[2, 3]);
  ```
- Its type is `&[i32]`, a slice of `i32`s; it holds 2 and 3, as the assert confirms.
- Like a string slice, it is a pointer to the first element and a length; on a 64-bit machine both kinds take 16 bytes (measured).

*Voiceover (recorded, F15, 31.04 s; cues s1 7.52 · s2 18.32):*
> Slices aren't only for strings. Here's an array of five numbers, and a slice of it from one up to three. {s1} Its type is ampersand, then i-thirty-two in square brackets: a slice of i-thirty-twos. And it holds two and three, as the assert confirms. {s2} It works the same way as a string slice: a pointer to the first element, and a length. On a sixty-four bit machine, both kinds of slice take sixteen bytes. You'll see slices of all sorts of collections.

*Animation, slide S4-3 · Other slices*
- On "strings." (1.60 s) the code card; on "array" (3.12 s) `let a = [1, 2, 3, 4, 5];` and a row of five gold cells, `a: [i32; 5]`, numbered `0`–`4`; on "slice" (4.96 s) `let slice = &a[1..3];`; on "one" (5.92 s) a violet bracket opens at index 1, and on "three." (6.64 s) it closes before index 3, as a stack entry `slice` (`ptr • · len 2`) points at index 1.
- s1 (7.52 s): on "type" (7.76 s) `slice: &[i32]` sets beside the card; on "slice" (12.48 s) it glows.
- On "holds" (14.96 s) `assert_eq!(slice, &[2, 3]);` sets; on "two" (15.36 s) and "three," (15.92 s) the cells `2` and `3` lift beside `&[2, 3]`; on "confirms." (17.24 s) a green ✓: they match.
- **The device: two slices laid one over the other, the same shape.** s2 (18.32 s): on "string" (19.60 s) S2-1's `world` entry, `ptr • · len 5`, slides in beside `slice`'s (callback); on "pointer" (20.88 s) their `ptr` rows line up, and on "length." (22.72 s) their `len` rows; on "both" (25.48 s) the two entries overlay exactly; on "sixteen" (26.80 s) the caption, *every slice: a pointer and a length · `&str`, `&[i32]`: 16 bytes* (measured). Nothing is drawn for the closing line (Appendix D).

---

## S5. Outro (~0.5 min) *[p. 86]*

**S5.1: Safe, and checked early**
- Ownership: every value has one owner and is cleaned up when the owner goes. Borrowing: use a value without owning it, under rules that rule out data races and dangling pointers. Slices: refer to part of a value, safely tied to it.
- All of it is checked when the program is compiled: no garbage collector, no hand-written frees.
- *A window, not a copy.*

*Voiceover (recorded, F16, 27.60 s; cues s1 19.36 · s2 25.56):*
> Ownership, borrowing and slices work together. Every value has one owner, and is cleaned up when the owner goes. References let you use a value without owning it, under rules that rule out data races and dangling pointers. And slices let you refer to part of a value, safely tied to it. {s1} All of it is checked when the program is compiled. No garbage collector, and no hand-written frees. {s2} A window, not a copy.

*Animation, slide S5-1 · Safe, and checked early*
- **The device: three film cans, labelled, on one bench** (*illustration*). On "Ownership," (0.00 s) three closed cans set in a row; on "together." (2.64 s) their lids take labels, green *ownership*, violet *borrowing*, blue *slices*.
- On "Every" (3.68 s) the first lid adds *one owner; dropped when it goes*; on "References" (8.08 s) the second, *many readers or one writer; always valid*; on "slices" (15.12 s) the third, *a view into part of a value*.
- s1 (19.36 s): on "checked" (20.08 s) a green band wraps all three cans, *checked when compiling*; on "garbage" (22.40 s) it adds *no collector*, and on "hand-written" (24.00 s) *no hand-written frees*.
- s2 (25.56 s): on "window," (25.76 s) S2-1's violet window outline (callback) frames the title *A Window, Not a Copy*, set large; nothing moves after "copy." (26.88 s).

---

## Appendix A: Facts and corrections

**Toolchain.** Every snippet on screen was compiled with rustc 1.98.1 (edition 2024) for the old deck, and every program that runs was run; compiler errors are the real ones, trimmed only of trailing `For more information…` lines (old outline, "Code checked"). Run-time facts were measured on a 64-bit Mac.

**Outputs, panics and messages used on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output, panic or message |
|---|---|---|
| S1.2 | `first_word(&s)` on `"hello world"` (index version) | `5` |
| S1.3 | `word = first_word(&s)`, then `s.clear()` | compiles, no warning about `word` |
| S1.4 | `&s[0..word]` after `s.clear()` | `thread 'main' panicked at src/main.rs:14:15:` / `end byte index 5 is out of bounds for string of length 0` (run) |
| S2.1 | `&s[6..11]` on `"hello world"` | points 6 bytes past the start of `s`'s buffer (measured) |
| S2.3 | `&s[0..2]` on `"héllo"` | `thread 'main' panicked at src/main.rs:3:15:` / `end byte index 2 is not a char boundary; it is inside 'é' (bytes 1..3 of string)` (run) |
| S3.2 | `s.clear()` while `word` (a `&str`) is still used | E0502 with the three labels shown, at the old deck's line numbers 16, 18 and 20 |
| S3.3 | the `println!` moved above `s.clear()` | compiles; `the first word is: hello` (checked) |
| S4.2 | the five `first_word` calls, each result printed | `[hello] [hello] [hello] [hello] [hello]` (run) |
| S4.3 | `assert_eq!(slice, &[2, 3])` | holds; `&str` and `&[i32]` are 16 bytes each (measured) |

**Corrections from the old outline that bear on this video's screen:** none of its six corrections touches slices. The line numbers in S3.2's message (16, 18, 20) and in the two panics (`14:15`, `3:15`) are those of the old deck's test files, shown as they were printed.

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the film strips, sprocket rails, edge numbers and grease-pencil marks (S0-1, S1-1); the example `"goodbye"` (S0-1, *for example*); the slates (S0-2); the synchronizer gate and counter (S1-2); the timecode slips (S1-3); the empty gate, its arrow and the garbage pattern (S1-4); the IN and OUT marks and the window (S2-1, S5-1); the head and tail leaders (S2-2); the loupe (S2-3); the cut-list card (S3-1); the contour map (S3-2); the editing track and clips (S3-3); the program-file bar (S4-1); the spindle, reels and adapter (S4-2); the film cans (S5-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) turned the code forms into words before recording; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `&str` | "ampersand stir" | F10, F13, F14 |
| `&String` | "ampersand String" | F14 |
| `&s[0..5]` | "Ampersand s, with zero dot dot five in square brackets" | F07 |
| `..2`, `0..2`, `3..` | "dot dot two", "zero dot dot two", "three dot dot" | F08 |
| `b' '` | "b followed by a space in single quotes" | F03 |
| `as_bytes`, `iter`, `enumerate` | "as bytes", "iter", "enumerate" | F03 |
| `first_word` | "first word" | F04, F10, F14 |
| `i32`, `i32s` | "i-thirty-two", "i-thirty-twos" | F15 |
| `&[i32]` | "ampersand, then i-thirty-two in square brackets" | F15 |
| UTF-8, ASCII | "UTF-8", "ASCII" | F09 |
| deref coercion | "deref coercion" | F14 |
| E0502 | read as written | F11 |
| 64-bit, 16 bytes | "sixty-four bit", "sixteen bytes" | F15 |

## Appendix C: Build plan

A Remotion project in `products/who-owns-this/part3/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Use the palette above unchanged: it is the kit's `C`.
2. **Add the shared Rust kit, `src/rust.tsx`,** the same file in all ten Rust-book videos: a Rust tokeniser (keywords and `&` violet, types teal, literals gold including byte and char literals, macros and functions blue, comments dim, lifetimes orange), `RustCard` (recurring 1), `TermCard` (recurring 2) and `RustcMessage` (recurring 3). Write `motifs.tsx` for this video: `MemDiagram` with the bytes drawn as a `FilmStrip` (frames between sprocket rails, edge numbers, IN/OUT marks, head and tail leaders; recurring 4), the cutting-room props (grease-pencil bracket, slates, synchronizer gate, timecode slip, loupe, cut-list card, editing track and clips, spindle and reels, film cans), and the countdown ring (the kit's `Ring`, recurring 5).
3. **Audio.** Copy `deck/audio/F01.mp3 … F16.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 16 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F16`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'30.36s'`, the word's start as written in this outline); a helper `at('window', 30.36)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F06 has one 4.0 s gap, 15.073–19.069 s; F12 has one, 6.269–10.266 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `saturation` (S1-3, F05): on the `word = 5` slip only, from 1 to 0 over 10.36–12.40 s (held grey as plain DOM afterwards);
   - `fractalNoise` (S1-4, F06): on the region beyond the red bar only, 32.87–34.30 s, low contrast, slate and dim tones, easing in and out over ~0.3 s; after the pause, never inside it;
   - `magnify` (S2-3, F09): centred on the `é` frame, a round lens about two frames wide, 14.72–18.80 s; the two byte cells and the gold bracket are drawn inside it as DOM so they stay sharp;
   - `vibrance` (S3-1, F10): on the five `hello` frames of reel `s` only, 18.00–20.40 s;
   - `contourLines` (S3-2, F11): on a layer over the code card, its height field peaking at `&s` (line 4) and `{word}` (line 8), 18.64–22.00 s; afterwards plain SVG contour lines hold;
   - `scale` (S4-1, F13): whole frame, anchored on the 13-cell strip, from 1 to about 0.25 over 15.40–17.40 s; the program-file bar is drawn at its final size so it reads after the pull-back.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, code, panics and output exactly as in Appendix A); then render to `out/a-window-not-a-copy.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 8:19.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Storyboard build notes (Remotion, 2026-12-11): deviations from the slides above.**
   - **Heavy effects, as built.** `saturation` (F05) and `fractalNoise` (F06) as planned (the noise is faded by its wrapper's opacity, the wrapper has no rounded corners). `magnify` (F09): a 150 % round lens, radius 170 px, centred on the byte boundary inside the `é` so the edge numbers `1` and `2` sit inside it; the gold bracket is drawn sharp inside the lens and *é: two bytes* sits just under it, moving under the strip when the loupe lifts. `vibrance` (F10): amount capped at 0.6 (at 1 the frames went pure blue). `contourLines` (F11): the effect draws its own random terrain, so it is masked to a drawn region from `&s` to `{word}` (`maskToSourceAlpha`, black source, screen-blended over the card); the two peaks are carried by the plain SVG contour rings round `&s` and `{word}` that hold afterwards. `scale` (F13): applied to the 13-cell strip's layer only (1 → 0.25 about its centre), not the whole frame, so the code card and stack entry stay put; held afterwards as a CSS scale, the pointer re-aims to the band.
   - **Headings.** Every scene after S0-2 carries its slide title as the scene headline (S1-4 *Your turn*), though the animation lists name none.
   - **Colours.** The kit's `paintRust` colours `&` as punctuation (not violet) and strings soft gold #e8d48a; both kept, as in every Rust video. Code cards take the orange edge via `RustCard`'s `border`.
   - **S1-2.** The synchronizer is a housing that clips the strip (frames beyond it are wound away); ticks ride above the frames. The counter shows *stops at the space* on "five." (17.68 s).
   - **S1-3.** The two extra slips read `start` and `end` (no values invented).
   - **S1-4 / S2-3.** Each panic's second line appears whole on its word rather than typed out.
   - **S2-1.** A dim caption on "copied." (28.48 s), *nothing copied: the marks sit on the original strip*.
   - **S2-2.** Each form stays on the left; a copy slides right, drops its bound(s) and closes up, with `=` between (for S2-2 rows 2 and 3 too). The fragments use `paintRust` colours outside a `RustCard`, since they move character by character.
   - **S4-2.** The spindle is drawn side-on: reels stack as discs on one `&str` post; `&my_string` has a square teal hub and hovers (*won't fit*) until the violet adapter ring clips in.
   - **S4-3.** `world`'s entry slides in below `slice`'s; dashed guides join the `ptr` rows, then the `len` rows; on "both" it rises onto `slice`'s and its text fades, leaving its dashed outline exactly over `slice`'s (*the same shape*), since `len 2` and `len 5` would otherwise print over each other.

## Appendix D: Decisions

- **Title.** *A Window, Not a Copy*, the old deck's title, kept: the recorded voice ends on "A window, not a copy" (F16). The old outline's alternative (*Part of a String*) is not used.
- **Recorded lines that break a rule, left as recorded:**
  - F11, "It's the borrowing rule from before." It points to material outside this video. The screen carries the rule itself as a caption on "rule" (16.48 s), *no `&mut` while a `&` is still in use*, so the slide stands alone.
  - F13, "Remember string literals, the text written in quotes, that's stored inside the program itself?" It recalls something this video never showed. The screen simply states the fact (the literal glows on "stored" (3.68 s), and S4-1 shows where it lives), with no recap line.
  - F15, "You'll see slices of all sorts of collections." A forward reference; nothing is drawn for it.
  - F06's "the slice syntax we're about to meet" points only within this video, and "a user" (F06) is a role. Neither breaks a rule.
- **On screen versus the old reveal.js deck:**
  - The old byte rows with brackets (F01) become film strips marked with a grease pencil; the old five numbered stops (F02) become five slates.
  - The old marked code (F03) gains the edge numbers; the old cursor and ticks (F04) become a synchronizer with a counter; the old `word = 5` pill and `?` (F05) become a timecode slip that drains of colour.
  - The old pause terminal (F06) gains the empty gate, the bar and the garbage beyond it.
  - The old brackets and stack entries (F07) become IN and OUT marks on the strip, with the window; the old shorthand rows (F08) gain the bounds that snap to head and tail; the old joined cells for `é` (F09) gain the loupe.
  - The old marked `first_word` (F10) gains the cut-list card; the old E0502 terminal (F11) gains the contour map and the stated rule; the old span bar (F12) becomes two clips on a track.
  - The old slate block for the literal (F13) gains the pull-back; the old ticks by each call (F14) gain the spindle and adapter; the old array slice card (F15) gains the overlay with `world`; the old three cards (F16) become three film cans.
- **The `"goodbye"` example (S0-1)** is the old deck's own, labelled *for example*; it is not run output.
- **Colours.** The old deck drew types in #5fd3e0 and its ink as #ebe7e0; the Remotion kit's teal #5ec4b6 and text #f3efe6 are used instead, so every Rust-book video built on the kit matches.
- **Heavy effects.** All six were allotted to this video and each sits where its meaning is the slide's idea; none is shared with *One Owner at a Time* or *Borrow, Don't Take*.
- **Device collisions avoided.** An earlier video spliced a film strip into a view; nothing here is spliced or cut out of the strip: slices are marks on the original, which is the point of the title.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 | 82 |
| F02 | S0.2 | 2 | — |
| F03 | S1.1 | 3 | 82–83 |
| F04 | S1.2 | 4 | 83 |
| F05 | S1.3 | 5 | 83 |
| F06 | S1.4 | 6 (pause) | 83 (extended) |
| F07 | S2.1 | 7 | 83–84 |
| F08 | S2.2 | 8 | 84 |
| F09 | S2.3 | 9 | 84 |
| F10 | S3.1 | 10 | 84 |
| F11 | S3.2 | 11 | 85 |
| F12 | S3.3 | 12 (pause) | 85 (extended) |
| F13 | S4.1 | 13 | 85 |
| F14 | S4.2 | 14 | 85–86 |
| F15 | S4.3 | 15 | 86 |
| F16 | S5.1 | 16 | 86 |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the memory diagram with its film-strip bytes, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the first word marked on a strip of film with a grease pencil | — |
| S0-2 | five slates chalked as the stops are named | — |
| S1-1 | edge numbers printed along the strip, each frame paired with its number | — |
| S1-2 | the strip wound through a synchronizer, its counter ticking to 5 (callback S1-1) | — |
| S1-3 | a timecode slip that outlives its strip, drained of meaning | `saturation` |
| S1-4 | a read stopped at the end of an empty string, garbage beyond the bar (pause ring) | `fractalNoise` |
| S2-1 | IN and OUT marks on the original strip; a window over the range | — |
| S2-2 | a dropped bound snapping to the reel's head or tail | — |
| S2-3 | a loupe over the accented `é`; a cut that falls inside it | `magnify` |
| S3-1 | a cut list naming the source reel; the word's own bytes lit in place | `vibrance` |
| S3-2 | `word`'s borrow as high ground over the code, `clear` standing inside it | `contourLines` |
| S3-3 | two clips on one track, the first trimmed before the second begins (pause ring) | — |
| S4-1 | pulling back until the literal is a short band inside the program | `scale` |
| S4-2 | one spindle, five reels, one adapter for deref coercion | — |
| S4-3 | two slices laid one over the other, the same shape (callback S2-1) | — |
| S5-1 | three labelled film cans wrapped in one band (callback S2-1) | — |
