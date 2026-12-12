# Name the Parts
### Structs in Rust: defining one, building instances by name, reading and writing fields, the field init shorthand, struct update syntax and what it moves, tuple structs, unit-like structs, and why a struct owns its data
*An explainer for the first half of "Using Structs to Structure Related Data" in* The Rust Programming Language, *3rd edition (`material/The-Rust-PL.pdf`, PDF pages 88–93; Rust 1.85, edition 2024). Every program and compiler message on screen is the old deck's, as rustc/cargo 1.98.1 printed them (Appendix A).*

A rendered video (Remotion, 1920×1080) of 22 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 22 files `F01.mp3` … `F22.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 1 of 2", nothing that says "last time" or "as we saw". The ideas it leans on (a move, `Copy`, a borrow with `&`) are restated where they are used, as the recorded voice does. The screen never says "the book", "chapter", "appendix", "listing" or a section name; page tags like *[pp. 90–91]* are production notes only. Two recorded lines point beyond the video ("That's a topic of its own", F19; "that's where methods come in", F22); both are left as recorded and nothing on screen follows them (Appendix D).
- **No people.** The recorded voice names none ("a test helper" is code, not a person). The drawing office is drawn without anyone in it: sheets, rooms, title blocks, pins, a lettering stencil, a pencil line, a plan copier. Nothing drawn is a figure.
- **Forward references are dropped** on screen. Lifetimes are named once, as the compiler's own word, and not explained further; methods are not named on screen (S5-2 rules an empty column, headed only *what it can do*).
- **Code and compiler messages are exact.** Every Rust snippet and every compiler message on screen is the one the old deck showed, checked with rustc 1.98.1 (edition 2024) in a scratch project; nothing is invented, and long messages are trimmed only where the old deck trimmed them, the trim marked *trimmed* in the card's title bar. Anything drawn that is not real code or output is labelled: the floor plans and their rooms (*illustration*), the zone markers on the title sheet, the plan copier, the site boundary, the time bar for `'a`, and the grid bubbles (*the drawing's grid numbers, not code*).
- **The voiceover is fixed.** Same 22 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (20.32 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "template." (21.52 s)*). Nothing is scheduled past a scene's recorded end.
- **Three pause beats** (S2.4, S3.2, S4.3; F12, F15, F20), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a field ruled into a plan as it is named, a value finding its room by name, a whole sheet flexing because mutability is the binding's, the rest of an instance copied in one pass, a moved `String` leaving a room marked for removal, two identical layouts told apart by their title blocks, an arrow leaving the plot for text the struct does not own. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-2 fills S1-1's template; S1-6 recalls S1-5's doubled names; S2-4 sets its pills on S2-3's sheets; S2-5 returns to S2-3's sheets; S3-3 reuses S3-1's `Point` sheet; S4-3 recalls S4-1's site boundary; S4-2 recalls S4-1's borrowed text; S5-1 recalls S1-1, S3-1 and S3-4).
  - The metaphor world of this video is **an architect's drawing office**: a struct definition is a plan sheet, each field a labelled room, the struct's name the sheet's title block; an instance is the plan with its rooms filled; mutability is the sheet's, not a room's; a move is the architect's dashed line for *to be removed*; a borrowed field is a line leaving the site boundary. Plain code motion (a line highlighted, a message's caret) needs no metaphor. Nothing is borrowed from the other worlds of this series (a camp, a market stall, a piano tuner's workshop, a classroom, a canal, moving house, a bicycle-share scheme, a film cutting room, a driving school) or from earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets or *VERIFIED* stamp; no shipping containers, placards or bead-strings; no name tags, title deeds or keys; no film strip or splice; no stamps of any kind.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `noise` (S0-1): a tuple's positions losing what they meant, the values in four unlabelled rooms dissolving into grain "six months from now";
    - `cornerPin` (S1-1): the definition laid down flat on the drafting table and pinned at four corners, a template with nothing in it yet;
    - `glow` (S1-3): the one field that just changed, the new email lettered into its room;
    - `wave` (S1-4): the whole sheet flexing as one, because mutability belongs to the whole instance and never to one room;
    - `scanlines` (S2-2): a plan copier's light bar passing down `user1`'s sheet, printing every room you did not set onto `user2`;
    - `snowFall` (S4-2): a season passing over a struct and the text it borrows, which is what a lifetime promises about: that the text is still standing when the struct is.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½. Inside code and compiler messages every character stays as rustc printed it (`^^^`, `+++`, `~`, `-->`, `'a`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 8:27.0 of recorded speech (507.0 s over 22 frames, including three 4 s pauses), about **8:41** with ~0.65 s per scene for tails and gaps. 6 sections, 22 slides. |
| **Assumed audience** | Someone who has written a little Rust (variables, functions, `String`, references, a move) and wants to model their own data. No object-oriented background assumed. |
| **Thesis** | A struct gives a group of values one name for the whole and one name per piece. Everything else follows: instances are built by naming fields in any order, read and written with a dot (mutability is all or nothing), filled from another instance with `..`, which moves whatever is not `Copy`; a tuple struct names only the whole, a unit-like struct names nothing but itself; and a struct normally owns its data, because a borrowed field needs a lifetime. |
| **One-line answer** | Name the whole and every part; build by name, copy with `..` (non-`Copy` fields move), and own your data. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **struct**, **field** (a name and a type), **instance** (a struct with values), **key value pairs**.
- **dot notation** (`user1.email`), **mutable** instance (`let mut`).
- **field init shorthand**; **struct update syntax** (`..user1`).
- **Copy** (types whose values are copied: `bool`, `u64`, `i32`); **move** (a `String` changes owner).
- **tuple struct** (`struct Color(i32, i32, i32);`), **unit-like struct** (`struct AlwaysEqual;`), the **unit type** `()`.
- **owned** versus **string slice** (`&str`, a reference); **lifetime** (`'a`, named only).

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `..`, `::`, `->`, `&` and `'a` look as typed. At most 10 lines in a code card (the `let mut user1` card, S1.3); the longest compiler message is E0594's 10 lines (S1.4).
- **Struct names in code are the old deck's:** `User`, `user1`, `user2`, `build_user`, `Color`, `Point`, `black`, `origin`, `AlwaysEqual`, `subject`, `Item`.
- **Captions are plain English,** at most ~2 lines beside a card. Plan labels use the code's own spelling (`sign_in_count: u64`), never a paraphrase.
- **Spoken forms** (Appendix B): u-sixty-four (`u64`), i-thirty-two (`i32`), user one (`user1`), build user (`build_user`), sign in count (`sign_in_count`), dot dot user one (`..user1`), string slice (`&str`). The screen always writes the code form.

### Visual language
- **Ground and type,** from the Remotion kit (`products/verified-rust/kit/remotion/src/kit.tsx`, `C`): ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **One palette for all ten Rust videos,** with the kit's hex values:
  - **Rust keywords** violet #b39dff (`struct`, `let`, `mut`, `fn`, `true`);
  - **types** teal #5ec4b6 (`User`, `String`, `u64`, `i32`, `bool`, `&str`, `Color`, `Point`);
  - **values and literals** gold #ffbf5e (numbers, and strings as the old deck drew them: `"someusername123"`, `1`, `0`);
  - **functions and macros** blue #6aa9ff (`build_user`, `String::from`, `takes_color`);
  - **lifetimes** orange #e08a5b (`'a`); the Rust code card's border is the same orange, faint;
  - **compiler errors** red #ff6b6b; **warnings** gold #ffbf5e (none in this video); **help and success** green #5fd99a;
  - **comments** dim #a3a9b6;
  - **terminal panels** a darker ground, #111318, with a 26 px title bar.
  - The countdown ring is amber, the kit's #ffbf5e, on a #3a3f4a track; it appears only in S2.4, S3.2 and S4.3.
- **The drawing office is drawn flat, in slate #9aa3b5 linework on the panel colour:** sheets as pale-edged rectangles with a ruled border; rooms as rectangles with thin walls and a room label (name in warm white, type in teal); the title block as a ruled box in the sheet's lower-right corner, the struct's name in teal. Values sit in rooms in gold. No people, no firm names, no real building.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** One look for all code: a #1f232b panel with a faint orange border, Rust coloured token by token as above, highlighted spans as soft boxes in their role's colour. Every slide that shows Rust uses it.
2. **The terminal card.** A #111318 panel with a title bar naming the command (`cargo build`, `cargo build · trimmed`) and three dim dots; lines in mono, a leading `$ ` dimmed. In this video it carries only compiler messages.
3. **The compiler message card.** The terminal card holding a rustc message exactly as printed: the `error[E….]` header in red, `-->` and `|` gutters and `= note:` lines dim, carets `^` red with their labels, `help:` lines and suggestion markers (`+++`, `~`) green, the suggested code coloured as code. Used in S1.4 (E0594), S2.4 (E0382), S3.2 (E0308) and S4.2 (E0106).
4. **The plan sheet.** A struct drawn as an architect's floor plan (*illustration*): one room per field, labelled `name: type`; a title block with the struct's name; values sit in the rooms in gold once it is an instance. First drawn in S0.1; it appears in most slides, always in this one style.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S2.4, S3.2 and S4.3. Nothing else is in the top-right while it is up.

### Running examples (all as the old deck showed them)
- **`User`** (S0–S2, S4):
  ```rust
  struct User {
      active: bool,
      username: String,
      email: String,
      sign_in_count: u64,
  }
  ```
  and **`user1`**:
  ```rust
  let user1 = User {
      active: true,
      username: String::from("someusername123"),
      email: String::from("someone@example.com"),
      sign_in_count: 1,
  };
  ```
- **`build_user`** (S1.5, S1.6); **`user2`** by hand and with `..user1` (S2).
- **`Color`, `Point`, `black`, `origin`** (S3); **`AlwaysEqual`** (S3.4).
- **`User` with `&str` fields** and **`Item`** (S4).

### Pause beats (4 s countdown ring)
1. **S2.4, which still compile?** After `let user2 = User { email: String::from("…"), ..user1 };`, which of `user1.email`, `user1.username`, `user1.active` still compile? *(Email and active compile: the email was never taken from `user1`, because `user2` got a fresh one, and active was copied. Username doesn't: the compiler reports a borrow of a moved value, because that `String` now belongs to `user2`.)*
2. **S3.2, a Point where a Color goes?** `fn takes_color(c: Color) -> i32 { c.0 }` called as `takes_color(Point(0, 0, 0));`. Does it compile? *(No. The compiler reports mismatched types: expected `Color`, found `Point`. The values inside are identical, but the types aren't: a function that wants a color can't be handed a position by mistake.)*
3. **S4.3, which fields need a lifetime?** In `struct Item { active: bool, name: String, tag: &str, count: u64 }`? *(Only `tag`: it's the only reference. A `bool` and a `u64` are plain values, and the `String` is owned, so none of them borrow anything.)*

---

## S0. Cold open (~0.7 min) *[p. 88]*

**S0.1: A tuple forgets what its values mean**
- A user account packed into a tuple: an active flag, a username, an email, a sign-in count. It works, but nothing in the tuple says which position is the email.
  ```rust
  let user = (
      true,
      "someusername123",
      "someone@example.com",
      1,
  );

  user.2  // the email? the name?
  ```
- The same four values with names: `active`, `username`, `email`, `sign_in_count`; each says what it is, and the order stops mattering.
- A struct: one name for the whole group, one name for each piece.

*Voiceover (recorded, F01, 28.48 s; cues s1 15.20 · s2 22.88):*
> Here's a user account packed into a tuple: an active flag, a username, an email, and a sign in count. It works. But six months from now, is the email dot two, or dot one? Nothing in the tuple says. {s1} Now give every piece a name. Same four values, but each one says what it is, and the order stops mattering. {s2} That's what a struct is: one name for the whole group, and one name for each piece inside it.

*Animation, slide S0-1 · A tuple forgets what its values mean*
- On "tuple:" (1.92 s) the code card sets on the left with the tuple; beside it the plan sheet (recurring 4) draws as four bare rooms in a row, marked only `0`, `1`, `2`, `3` at their doors, with an empty title block (*illustration*). Each value settles into its room as it is named: on "active" (2.96 s) `true`, on "username," (4.08 s) `"someusername123"`, on "email," (5.12 s) `"someone@example.com"`, on "count." (6.64 s) `1`.
- **The device: positions forgetting what they meant.** On "months" (8.88 s) the `noise` effect rises over the plan layer only, until the four values read as grain; on "dot" (10.64 s) the line `user.2  // the email? the name?` lights in the card, and a dashed leader from it points at room 2 on "two," (11.04 s), then wavers to room 1 on "one?" (12.16 s). On "Nothing" (13.04 s) the grain holds, still.
- s1 (15.20 s): on "name." (16.72 s) the grain clears, and a lettering stencil runs along the doors, writing `active`, `username`, `email`, `sign_in_count` over the numbers, which fade. On "order" (21.04 s) the `email` and `username` rooms swap places, each label travelling with its value: nothing is lost.
- s2 (22.88 s): on "struct" (23.68 s) the title block fills in teal: `User`. On "whole" (25.36 s) the sheet's outer border thickens once; on "each" (27.20 s) the four room labels underline in turn. A green line sets under the sheet: *a struct: one name for the whole, one name for each piece*.

**S0.2: Title: Name the Parts**
- The title, *Name the Parts*, with the subtitle *Structs in Rust: building, copying and owning data*.
- Five stops: define · build · update and move · tuple structs · own your data.

*Voiceover (recorded, F02, 13.52 s; cues s1 1.68):*
> Name the Parts. {s1} We'll define a struct, build instances of it, copy one into another and see what moves, meet two lighter kinds of struct, and finish with why a struct usually owns its data.

*Animation, slide S0-2 · Title: Name the Parts*
- On "Name" (0.00 s) a large blank drawing sheet fills the frame (*illustration*); on "Parts." (0.56 s) *Name the Parts* letters into its title block, the subtitle under it.
- **The device: the sheet's border zone markers, one per stop.** Along the top border five zone markers `A` to `E` are ruled, and each takes its stop as it is named: s1 (1.68 s), on "define" (2.04 s), *A · define*; on "build" (3.20 s), *B · build*; on "copy" (4.80 s), *C · update and move*; on "lighter" (8.40 s), *D · tuple structs*; on "owns" (12.24 s), *E · own your data*.
- On "data." (13.00 s) marker *A* fills solid; nothing else moves.

---

## S1. Define and build (~2.3 min) *[pp. 88–90]*

**S1.1: Defining a struct**
- The keyword `struct` and a name for the whole thing, `User`; then, inside curly brackets, the fields, each a name and a type (`USER` above).
- The definition is a template: on its own it holds no data; instances fill it in.

*Voiceover (recorded, F03, 26.32 s; cues s1 6.24 · s2 20.32):*
> To define one, write the keyword struct and a name for the whole thing, here User. {s1} Then, inside curly brackets, the pieces, called fields. Each field has a name and a type: active is a bool, username and email are Strings, and sign in count is a u-sixty-four. {s2} This definition is a template. On its own it holds no data; instances fill it in.

*Animation, slide S1-1 · Defining a struct*
- On "struct" (2.24 s) `struct User {` types into the code card; on "User." (5.28 s) `User` boxes teal, and a blank plan sheet opens on the right with `User` in its title block, labelled *a name for the whole*.
- **The device: a room ruled in for each field as it is named.** s1 (6.24 s): on "brackets," (7.60 s) the closing `}` sets and the sheet's outer wall is ruled; on "fields." (9.60 s) the caption *fields: each a name and a type*. Each field's line sets in the card as a ruling pen draws its room and letters its label (name in white, type in teal): on "active" (13.20 s) `active: bool`, on "username" (14.88 s) `username: String`, on "email" (15.68 s) `email: String`, on "sign" (17.52 s) `sign_in_count: u64`.
- s2 (20.32 s): on "template." (21.52 s) the sheet tilts back flat onto a drafting table, its four corners mapped by `cornerPin` (about 1.4 s), and a drawing pin presses in at each corner. On "no" (23.68 s) every room shows a dim *empty*. On "instances" (24.80 s) a second sheet slides out from under the pinned one, blank, ready to fill. Caption: *a template: on its own it holds no data*.

**S1.2: An instance**
- An instance: the struct's name, then curly brackets holding `key: value` pairs, each field's name, a colon, and the value to store (`user1` above).
- The pairs need not follow the definition's order: shuffled, they make exactly the same user.
  ```rust
  let user1 = User {
      email: String::from("someone@example.com"),
      sign_in_count: 1,
      active: true,
      username: String::from("someusername123"),
  };
  ```
- The names match values to fields, not the positions.

*Voiceover (recorded, F04, 20.40 s; cues s1 10.40 · s2 16.48):*
> To make an instance, write the struct's name, then curly brackets holding key value pairs: each field's name, a colon, and the value to store. {s1} The pairs don't have to follow the order of the definition. Shuffle them, and you get exactly the same user. {s2} The names are what match values to fields, not the positions.

*Animation, slide S1-2 · An instance*
- On "instance," (0.76 s) the blank sheet from S1-1 (callback) slides up flat, its title block now reading `user1: User`; on "name," (2.24 s) `let user1 = User {` sets in the code card.
- **The device: each value finds its room by the name it carries.** On "pairs:" (5.44 s) the four `key: value` lines set in the card; on "colon," (7.84 s) each line's colon pulses once. On "value" (8.88 s) the four values leave their lines and travel into the rooms whose labels match their keys, in turn.
- s1 (10.40 s): on "Shuffle" (13.44 s) a second card beside the first deals the same lines in the new order, and a second sheet fills from it: the values now cross each other on their way, but each lands in the same-named room. On "same" (15.28 s) a green `=` sets between the two filled sheets.
- s2 (16.48 s): on "names" (16.64 s) the room labels on both sheets underline gold; on "positions." (19.44 s) the two cards' line order dims to nothing beside the labels. Caption: *names match values to fields, not positions*.

**S1.3: Reading and writing a field**
- Dot notation reads one value: `user1.email` is this user's email address.
- On a mutable instance, the same dot notation on the left of `=` changes that field:
  ```rust
  let mut user1 = User {
      active: true,
      username: String::from("someusername123"),
      email: String::from("someone@example.com"),
      sign_in_count: 1,
  };

  user1.email =
      String::from("anotheremail@example.com");
  ```

*Voiceover (recorded, F05, 16.16 s; cues s1 7.44):*
> To get one value out, use dot notation: user one dot email is this user's email address. {s1} And if the instance is mutable, the same dot notation on the left of an equals sign changes that field. Here the email gets a new String.

*Animation, slide S1-3 · Reading and writing a field*
- On "value" (0.72 s) the code card sets with `let mut user1 = User { … };` and the filled `user1` sheet beside it.
- **The device: a callout leader to one room, then a revision cloud round it.** On "dot" (2.00 s) a mono caption `read:  user1.email` sets under the card; on "email" (4.56 s) an architect's callout leader (a fine line ending in a dot) runs from it to the `email` room, and on "address." (6.64 s) the room's value `"someone@example.com"` lifts slightly.
- s1 (7.44 s): on "mutable," (8.48 s) `mut` boxes violet in the card. On "left" (10.80 s) the assignment `user1.email =` / `String::from("anotheremail@example.com");` sets at the card's foot, boxed gold, and the caption gains `write:  user1.email = …`; the leader swings to start from it. On "changes" (12.16 s) a revision cloud, the scalloped outline an architect draws round a change, rings the `email` room, and the old value inside it fades out.
- On "new" (15.12 s) `"anotheremail@example.com"` letters into the empty room in green under a `glow` (about 1 s, to the end); the other three rooms stay exactly as they were.

**S1.4: All or nothing**
- Rust has no per-field `mut`: mutability belongs to the whole instance.
  ```rust
  let user1 = User { /* … */ };
  user1.email = String::from("anotheremail@example.com");
  ```
- Leave off the `mut` and assign, and the compiler refuses:
  ```text
  error[E0594]: cannot assign to `user1.email`, as `user1` is not declared as mutable
    --> src/main.rs:15:5
     |
  15 |     user1.email = String::from("anotheremail@example.com");
     |     ^^^^^^^^^^^ cannot assign
     |
  help: consider changing this to be mutable
     |
   9 |     let mut user1 = User {
     |         +++
  ```
- Its suggestion adds `mut` to the `let`, for the whole thing: either the entire instance can change, or none of it can.

*Voiceover (recorded, F06, 25.76 s; cues s1 6.72 · s2 20.52):*
> What you can't do is make just one field mutable. Mutability belongs to the whole instance. {s1} Leave off the mut and try to assign, and the compiler stops you: cannot assign to user one dot email, because user one is not declared as mutable. Its suggestion is to add mut to the let, for the whole thing. {s2} So it's all or nothing: either the entire instance can change, or none of it can.

*Animation, slide S1-4 · All or nothing*
- On "one" (2.00 s) a small violet `mut` tag hovers over the `email` room of the `user1` sheet, as if one room could be made changeable; on "whole" (5.20 s) the tag slides off the room to the sheet's title block and fades there.
- s1 (6.72 s): on "mut" (7.28 s) the code card sets with `let user1 = User { /* … */ };`, no `mut`; on "assign," (8.44 s) the assignment line lights. On "stops" (9.76 s) the compiler message card (recurring 3, *cargo build*) opens under it with E0594, header first; on "cannot" (10.92 s) the source line and its `^^^^^^^^^^^ cannot assign` set; on "suggestion" (16.68 s) the `help:` block sets, and on "add" (17.68 s) its `+++` draws green under `mut`.
- **The device: the whole sheet flexing as one.** s2 (20.52 s): on "entire" (22.72 s) the `user1` sheet ripples under `wave` (about 1.6 s), every room moving with every other; on "none" (24.72 s) it lies still again. Caption: *mut belongs to the binding: the whole instance, never one field*.

**S1.5: A function that builds one**
- Instances are often built by a function: `build_user` takes an email and a username and returns a `User`.
  ```rust
  fn build_user(email: String, username: String) -> User {
      User {
          active: true,
          username: username,
          email: email,
          sign_in_count: 1,
      }
  }
  ```
- The struct expression is the last thing in the body, with no semicolon, so it is the value returned; `active` is always `true`, the count starts at `1`.
- Naming the parameters after the fields makes sense, but every name appears twice.

*Voiceover (recorded, F07, 28.72 s; cues s1 7.60 · s2 19.12):*
> Instances are often built by a function. build user takes an email and a username and returns a User. {s1} The struct expression is the last thing in the body, with no semicolon, so it's the value the function returns. active is always true, and the sign in count starts at one. {s2} Naming the parameters after the fields makes sense, but now every name appears twice: username colon username, email colon email.

*Animation, slide S1-5 · A function that builds one*
- On "function." (1.84 s) the signature line sets; on "email" (4.16 s) and "username" (4.88 s) the two parameters light gold, and on "User." (6.64 s) `-> User` lights teal.
- **The device: the struct expression lifted out as the value returned.** s1 (7.60 s): on "expression" (8.36 s) the six lines `User { … }` box green; on "semicolon," (10.72 s) a ghost `;` hovers after the expression's closing brace and fades away. On "returns." (13.36 s) a filled plan sheet titled `User` slides out of the green box, through the function's last `}`, to the right, labelled *the value returned*; on "true," (15.84 s) its `active` room shows `true`, and on "one." (18.16 s) its `sign_in_count` room shows `1`.
- s2 (19.12 s): on "twice:" (23.76 s) the caption *every name twice*; on "username" (24.80 s) a dimension line (two end ticks and a double arrow, as on a drawing) spans `username: username`, labelled `×2`; on "email" (27.12 s) the same over `email: email`.

**S1.6: Field init shorthand**
- When a variable has exactly the same name as the field, the repetition can go: write just `username` and just `email`.
  ```rust
  fn build_user(email: String, username: String) -> User {
      User {
          active: true,
          username,
          email,
          sign_in_count: 1,
      }
  }
  ```
- The field init shorthand: the `email` field takes its value from the variable named `email`. Same behaviour, less to type, less to get wrong.

*Voiceover (recorded, F08, 20.88 s; cues s1 5.20 · s2 15.52):*
> When a variable has exactly the same name as the field, you can skip the repetition. {s1} Write just username, and just email. This is the field init shorthand: the email field takes its value from the variable named email. {s2} The function behaves exactly as before; there's just less to type, and less to get wrong.

*Animation, slide S1-6 · Field init shorthand*
- On "same" (1.76 s) `username: username` and `email: email` sit lit gold with S1-5's dimension lines (callback); on "repetition." (4.08 s) the second copy of each name lifts onto a sheet of tracing paper.
- **The device: two tracings brought into register.** s1 (5.20 s): on "username," (6.00 s) the tracing slides left until its `username` lies exactly on the first; the `: ` between them closes up and the doubled line becomes `username,`. On "email." (7.84 s) the same for `email,`. On "shorthand:" (10.16 s) both lines box green, labelled *field init shorthand*.
- On "variable" (13.44 s) a thin blue line runs from the parameter `email` in the signature down to the `email,` line.
- s2 (15.52 s): on "before;" (17.44 s) the long version from S1-5 returns as a faint miniature beside the short one, and both return the same `User` sheet; on "type," (19.04 s) the caption *the same function, with less to type and less to get wrong*.

---

## S2. Update and move (~2.0 min) *[pp. 90–91]*

**S2.1: Copying most of another**
- A new instance that is mostly a copy of another: `user2` gets a new email, but its active flag, username and sign-in count come from `user1`.
  ```rust
  let user2 = User {
      active: user1.active,
      username: user1.username,
      email: String::from("another@example.com"),
      sign_in_count: user1.sign_in_count,
  };
  ```
- Three fields, each copied by hand; with more fields this would get long.

*Voiceover (recorded, F09, 18.56 s; cues s1 13.36):*
> Often you want a new instance that's mostly a copy of another, with a few changes. Here user two gets a new email, but its active flag, username and sign in count all come from user one. {s1} Three fields, each copied by hand. With more fields, this would get long.

*Animation, slide S2-1 · Copying most of another*
- On "copy" (2.72 s) the filled `user1` sheet sits small on the left, and a blank sheet titled `user2` opens on the right; the code card sets below them. On "email," (7.28 s) `user2`'s `email` room fills green with `"another@example.com"`.
- **The device: three rooms traced across by hand.** As each field is named, its line in the card lights gold and a pencil line traces that room's value from `user1`'s sheet across into `user2`'s: on "active" (8.60 s) `active`, on "username" (9.72 s) `username`, on "sign" (10.32 s) `sign_in_count`.
- s1 (13.36 s): on "hand." (15.36 s) the caption *three fields copied by hand*. On "more" (16.40 s) a few faint extra rooms (*illustration*) extend both sheets downward, each waiting for its own pencil line; on "long." (17.92 s) they run off the bottom of the frame.

**S2.2: Struct update syntax**
- Struct update syntax does the same in less code:
  ```rust
  let user2 = User {
      email: String::from("another@example.com"),
      ..user1
  };
  ```
- `..user1` means: every field you don't set explicitly takes its value from `user1`.
- The `..` part must come last; the fields you do set can go in any order, as many as you like.

*Voiceover (recorded, F10, 18.08 s; cues s1 3.92 · s2 11.04):*
> Struct update syntax does the same in less code. {s1} Dot dot user one means: every field you don't set explicitly takes its value from user one. {s2} The dot dot part must come last, but the fields you do set can go in any order, and there can be as many as you like.

*Animation, slide S2-2 · Struct update syntax*
- On "same" (1.92 s) the five-line long form from S2-1 folds up, its three `user1.…` lines collapsing into one; on "code." (2.88 s) the four-line short form stands in the card.
- **The device: a plan copier printing every room you didn't set.** s1 (3.92 s): on "Dot" (3.92 s) `..user1` boxes green. On "every" (6.32 s) `user1`'s sheet slides under the glass of a plan copier (*illustration*), with `user2`'s sheet beside it, its `email` room already filled and masked; a light bar under `scanlines` sweeps down `user1`'s sheet (about 3 s), and as it passes each room the same value prints into `user2`'s matching room, all but `email`. On "user" (9.76 s) the bar stops at the foot; caption *every other field: from user1*.
- s2 (11.04 s): on "last," (12.64 s) `..user1` settles on the last line before `};` with a small bump, as into its one fixed slot; caption *..user1 comes last*. On "order," (15.60 s) a second caption, dim: *the fields you set: any number, in any order*.

**S2.3: It moves, field by field**
- The update works like an assignment, and assignment moves. Field by field:
- `active` and `sign_in_count` are a `bool` and a `u64`. Types like these implement `Copy`, so their values are copied, and `user1` keeps its own.
- `username` is a `String`. Strings aren't `Copy`, so it's moved: `user2` owns that `String` now, and `user1`'s username is gone.
- `user1` as a whole can no longer be used; the fields that weren't moved are still there.

*Voiceover (recorded, F11, 34.80 s; cues s1 8.80 · s2 19.52 · s3 28.88):*
> But this isn't just copying. The update works like an assignment, and assignment moves. Look at it field by field. {s1} active and sign in count are a bool and a u-sixty-four. Types like these implement Copy, so their values are simply copied, and user one keeps its own. {s2} username is a String. Strings aren't Copy, so it's moved: user two now owns that String, and user one's username is gone. {s3} So user one as a whole can no longer be used. But the fields that weren't moved are still there.

*Animation, slide S2-3 · It moves, field by field*
- On "isn't" (0.48 s) two sheets stand side by side, `user1` left and `user2` right, each with four rooms labelled `active: bool`, `username: String`, `email: String`, `sign_in_count: u64`; on "assignment," (3.28 s) `user2`'s `email` room fills green, marked *new*.
- s1 (8.80 s): on "bool" (10.64 s) and "u-sixty-four." (11.44 s) the `active` and `sign_in_count` rooms of `user1` outline teal; on "copied," (16.40 s) teal arrows carry a duplicate of each value across into `user2`, the originals staying put. On "keeps" (18.08 s) `user1`'s two teal rooms pulse once.
- **The device: the architect's dashed line for *to be removed*.** s2 (19.52 s): on "String." (20.48 s) `user1`'s `username` room outlines red; on "moved:" (23.48 s) a red arrow carries its value across into `user2`'s `username` room, leaving the room empty. On "gone." (27.92 s) the empty room's walls redraw dashed and hatched, the drawing convention for demolition, labelled *moved*.
- s3 (28.88 s): on "whole" (30.00 s) `user1`'s outer border goes dashed too, with a red caption *user1 as a whole: can't be used*; on "weren't" (33.04 s) its `active`, `email` and `sign_in_count` rooms stay solid and take a green caption *still there*.

**S2.4: Your turn: which still compile?** *(pause beat)*
- Question: after `let user2 = User { email: String::from("…"), ..user1 };`, which still compile: `user1.email`, `user1.username`, `user1.active`?
- Answer: email and active compile (the email was never taken from `user1`; active was copied). Username doesn't:
  ```text
  error[E0382]: borrow of moved value: `user1.username`
    --> src/main.rs:20:20
     = note: move occurs because `user1.username` has type `String`,
             which does not implement the `Copy` trait
  ```

*Voiceover (recorded, F12, 32.11 s; cues s1 15.31; pause 11.31–15.31):*
> Your turn. After that update, which of these three still compile: user one dot email, user one dot username, and user one dot active? `<gap 4>` {s1} Email and active compile. The email was never taken from user one, because user two got a fresh one, and active was copied. Username doesn't: the compiler reports a borrow of a moved value, because that String now belongs to user two.

*Animation, slide S2-4 · Your turn: which still compile?*
- On "turn." (0.24 s) a gold question card sets with `let user2 = User { email: String::from("…"), ..user1 };` and *Which of these still compile?*; the three pills set under it as they are named: on "email," (6.16 s) `user1.email`, on "username," (8.08 s) `user1.username`, on "active?" (10.56 s) `user1.active`.
- Pause, 11.31–15.31 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: each pill set down on the room it names**, a callback to S2-3's sheets. s1 (15.31 s): on "Email" (15.31 s) S2-3's `user1` sheet, with its dashed `username` room, slides in small under the pills; `user1.email` drops onto the solid `email` room and takes a green ✓; on "active" (16.11 s) `user1.active` drops onto the solid `active` room, ✓.
- On "Username" (24.95 s) `user1.username` drops onto the dashed room and takes a red ✗. On "borrow" (27.47 s) the compiler message card (*cargo build · trimmed*) opens below with E0382; on "belongs" (30.51 s) its `= note:` line underlines.

**S2.5: When user1 survives**
- Give `user2` new `String`s for both the username and the email:
  ```rust
  let user2 = User {
      username: String::from("anotherusername"),
      email: String::from("another@example.com"),
      ..user1
  };
  ```
- Now the only fields taken from `user1` are `active` and `sign_in_count`, both copied. Nothing moves, so `user1` is still completely valid.

*Voiceover (recorded, F13, 17.52 s; cues s1 7.44):*
> Change one thing and the picture changes. Give user two new Strings for both the username and the email. {s1} Now the only fields taken from user one are active and sign in count, which are both copied. Nothing moves, so user one is still completely valid.

*Animation, slide S2-5 · When user1 survives*
- On "picture" (1.48 s) S2-3's two sheets return (callback) with their arrows, `user1`'s `username` room still dashed.
- On "Strings" (4.24 s) the code card sets, both `String::from` calls boxed green. On "username" (5.28 s) a fresh value enters `user2`'s `username` room from outside the frame, and the red arrow from `user1` lifts away; `user1`'s `username` room redraws solid, its value back. On "email." (6.32 s) `user2`'s `email` room fills the same way.
- s1 (7.44 s): on "active" (10.32 s) and "sign" (11.28 s) the two teal copy arrows pulse; they are now the only lines between the sheets.
- **The device: an unbroken line traced round `user1`.** On "Nothing" (13.92 s) a green pen runs once round `user1`'s outer wall, with no dashed break anywhere; on "valid." (16.88 s) it closes, a green ✓ sets, and the caption *nothing moves: user1 is still fully usable*.

---

## S3. Tuple and unit-like structs (~1.6 min) *[pp. 91–92]*

**S3.1: Tuple structs**
- A tuple struct: the keyword `struct`, a name, and then just the types, in parentheses.
  ```rust
  struct Color(i32, i32, i32);
  struct Point(i32, i32, i32);

  let black = Color(0, 0, 0);
  let origin = Point(0, 0, 0);
  ```
- `Color` and `Point` each hold three `i32` values, with no field names.
- Even so, `black` and `origin` have different types: each struct you define is its own type, whatever its fields are.

*Voiceover (recorded, F14, 25.36 s; cues s1 12.40 · s2 17.68):*
> Sometimes naming every field is overkill, but you still want a name for the whole. That's a tuple struct: the keyword struct, a name, and then just the types, in parentheses. {s1} Color and Point each hold three i-thirty-two values, with no field names. {s2} Even so, black and origin have different types. Each struct you define is its own type, whatever its fields are.

*Animation, slide S3-1 · Tuple structs*
- On "overkill," (2.08 s) a small sheet with three rooms, each labelled with a long name and a type (*illustration*), sits on the right; on "whole." (4.56 s) its title block lights and the room labels dim.
- **The device: the room names erased, leaving only the types.** On "tuple" (6.08 s) `struct Color(i32, i32, i32);` sets in the code card; on "types," (10.40 s) an eraser passes over the three room labels, taking each name and leaving `i32`; on "parentheses." (11.12 s) `(i32, i32, i32)` boxes teal in the card.
- s1 (12.40 s): on "Color" (12.40 s) the sheet's title block reads `Color`; on "Point" (12.96 s) `struct Point(i32, i32, i32);` sets and a second, identical sheet slides out from under the first, its title block `Point`. On "names." (16.80 s) caption *a name for the whole; only types for the parts*.
- s2 (17.68 s): on "black" (18.64 s) and "origin" (19.20 s) the two `let` lines set and each sheet's rooms fill gold `0`, `0`, `0`. On "different" (20.00 s) the two title blocks slide out of their sheets and meet in the middle, `Color` and `Point`, with a red `≠` between them, while the two filled room rows stay identical behind. On "own" (23.04 s) caption *each struct you define is its own type*.

**S3.2: Your turn: a Point where a Color goes?** *(pause beat)*
- Question: a function takes a `Color`. Can it be passed a `Point` made of the same three zeros?
  ```rust
  fn takes_color(c: Color) -> i32 { c.0 }
  takes_color(Point(0, 0, 0));
  ```
- Answer: no.
  ```text
  error[E0308]: mismatched types
   --> src/main.rs:9:17
    |
  9 |     takes_color(Point(0, 0, 0));
    |     ----------- ^^^^^^^^^^^^^^ expected `Color`, found `Point`
    |     |
    |     arguments to this function are incorrect
  ```
- The values inside are identical, but the types aren't, and that is the point of naming them.

*Voiceover (recorded, F15, 24.77 s; cues s1 9.25; pause 5.25–9.25):*
> A function takes a Color. Can you pass it a Point made of the same three zeros? `<gap 4>` {s1} No. The compiler reports mismatched types: expected Color, found Point. The values inside are identical, but the types aren't, and that's the point of naming them: a function that wants a color can't be handed a position by mistake.

*Animation, slide S3-2 · Your turn: a Point where a Color goes?*
- On "function" (0.24 s) a gold question card sets with `fn takes_color(c: Color) -> i32 { c.0 }`; on "Point" (2.96 s) `takes_color(Point(0, 0, 0));` sets under it, and on "zeros?" (4.56 s) *Does it compile?*
- Pause, 5.25–9.25 s: the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: rustc's own underline, drawn stroke by stroke.** s1 (9.25 s): on "No." (9.25 s) a red ✗ sets on the card. On "mismatched" (11.17 s) the compiler message card (*cargo build · trimmed*) opens with the header, the `-->` line and the source line; on "expected" (13.01 s) the `^^^^^^^^^^^^^^` draws left to right under `Point(0, 0, 0)` and its label `` expected `Color`, found `Point` `` types out after it.
- On "values" (15.77 s) the two `(0, 0, 0)` triples, in the question and in the message, light gold together; on "aren't," (18.21 s) `` `Color` `` and `` `Point` `` in the label light red. On "function" (21.27 s) the `-----------` draws under `takes_color` and its `|` drops to *arguments to this function are incorrect*.

**S3.3: Using a tuple struct**
- Otherwise a tuple struct works much like a tuple: a value is reached by its position, `.0`, `.1`, `.2`.
  ```rust
  let origin = Point(0, 0, 0);
  let a = origin.0;

  let Point(x, y, z) = origin;
  ```
- Destructuring into separate variables works too, with one difference: you name the type.

*Voiceover (recorded, F16, 18.00 s; cues s1 3.44 · s2 8.88):*
> Otherwise a tuple struct works much like a tuple. {s1} You reach a value by its position: origin dot zero, dot one, dot two. {s2} And you can destructure it into separate variables, with one difference: you name the type. Let Point of x, y, z equals origin.

*Animation, slide S3-3 · Using a tuple struct*
- On "tuple" (0.88 s) `let origin = Point(0, 0, 0);` sets in the code card, and S3-1's `Point` sheet (callback) sits beside it, its three `i32` rooms holding `0`, `0`, `0`.
- **The device: the drawing's grid numbers, then the rooms cut out by name.** s1 (3.44 s): on "position:" (4.92 s) three grid bubbles, the circled numbers architects run along a drawing's edge, appear above the rooms, reading `0`, `1`, `2` (*the drawing's grid numbers, not code*). On "zero," (6.48 s) bubble `0` and its room light and `let a = origin.0;` sets in the card; on "one," (7.36 s) bubble `1` and its room light; on "two." (8.08 s) bubble `2`. Caption *by position, like a tuple*.
- s2 (8.88 s): on "destructure" (9.40 s) the three rooms' outlines turn to cutting lines; on "name" (13.28 s) `let Point(x, y, z) = origin;` sets with `Point` boxed gold, and on "Point" (14.96 s) the boxed `Point` and the sheet's title block flash together. On "x," (15.76 s), "y," (16.00 s) and "z" (16.32 s) each room is cut free and drops into a small tile labelled `x`, `y`, `z`. Caption *destructuring names the type*.

**S3.4: Unit-like structs**
- A struct with no fields at all: the keyword, the name, a semicolon. `struct AlwaysEqual;`
- An instance is just its name, with no curly brackets and no parentheses: `let subject = AlwaysEqual;`
- Called unit-like because it behaves like the unit type `()`. It is for when you need a type to hang behaviour on but have no data to store.

*Voiceover (recorded, F17, 27.52 s; cues s1 6.40 · s2 11.28 · s3 18.00):*
> You can even define a struct with no fields at all: just the keyword, the name, and a semicolon. {s1} To make one, write its name: no curly brackets, no parentheses. {s2} These are called unit like structs, because they behave like the unit type, the empty pair of parentheses. {s3} Why bother? Sometimes you need a type to hang behaviour on, but there's no data to store. A test helper that compares equal to everything is one example.

*Animation, slide S3-4 · Unit-like structs*
- **The device: a sheet that is all title block.** On "fields" (1.92 s) a sheet opens with no rooms drawn; on "name," (4.32 s) its title block fills, `AlwaysEqual`, and grows until it covers the whole sheet: there is nothing else on it. On "semicolon." (5.44 s) `struct AlwaysEqual;` sets in the code card.
- s1 (6.40 s): on "name:" (7.84 s) `let subject = AlwaysEqual;` sets; on "curly" (8.72 s) a ghost `{ }` hovers after `AlwaysEqual` and strikes through, and on "parentheses." (9.92 s) a ghost `( )` does the same. Caption *no fields, no brackets*.
- s2 (11.28 s): on "unit" (12.08 s) a card *like the unit type* sets beside the sheet; on "empty" (15.68 s) a large `()` draws in it, its two arcs with nothing between them.
- s3 (18.00 s): on "behaviour" (20.96 s) a dim rail of empty hooks is ruled above the sheet, labelled *behaviour*; on "data" (22.56 s) the sheet's interior dims, *no data*. On "everything" (26.32 s) the green caption *a type to hang behaviour on, with no data to store*.

---

## S4. Owning the data (~1.2 min) *[pp. 92–93]*

**S4.1: Why String, not a string slice**
- `User`'s `username` and `email` are `String`s, not string slices, on purpose.
- A `String` is owned: each `User` owns its own text, valid for exactly as long as the `User` is.
- A string slice is a reference to text owned by something else; a struct holding one needs a guarantee that the text outlives the struct.

*Voiceover (recorded, F18, 24.56 s; cues s1 7.52 · s2 15.44):*
> Back to the user account. Its username and email are Strings, not string slices, and that's deliberate. {s1} A String is owned. Each User owns its own text, so the data is valid for exactly as long as the User is. {s2} A string slice is a reference to text owned by something else. If a struct holds one, something has to guarantee that text outlives the struct.

*Animation, slide S4-1 · Why String, not a string slice*
- On "account." (0.88 s) the `User` code card returns; on "Strings," (3.84 s) both `String`s box green; on "slices," (5.12 s) a faint `&str` hovers over each and fades.
- **The device: the site boundary, with the text inside it or beyond it.** s1 (7.52 s): on "owned." (8.56 s) a `User` sheet draws inside a dashed site boundary (*illustration*), its `username` and `email` rooms holding `"someusername123"` and `"someone@example.com"`, inside the walls. On "valid" (12.56 s) the boundary and the two values pulse together once; caption *owned: lives exactly as long as the instance*.
- s2 (15.44 s): on "reference" (16.88 s) a second plot draws below, *a struct with &str*, its `username` room holding only `&`: an arrow leaves the room, crosses the site boundary, and ends at a block of text on another plot, *text owned elsewhere*. On "outlives" (23.20 s) a red `?` sets where the arrow crosses the boundary; caption *borrowed: who keeps this alive?*

**S4.2: Try a reference**
- Swap the `String`s for string slices and build:
  ```rust
  struct User {
      active: bool,
      username: &str,
      email: &str,
      sign_in_count: u64,
  }
  ```
- The compiler wants a lifetime specifier, once for each reference field, and suggests one (shown for `username`; the same follows for `email`):
  ```text
  error[E0106]: missing lifetime specifier
   --> src/main.rs:3:15
    |
  3 |     username: &str,
    |               ^ expected named lifetime parameter
    |
  help: consider introducing a named lifetime parameter
    |
  1 ~ struct User<'a> {
  2 |     active: bool,
  3 ~     username: &'a str,
    |
  ```
- A lifetime is how you promise the compiler that the borrowed text lives long enough. Until you need one, give structs owned types like `String`.

*Voiceover (recorded, F19, 27.52 s; cues s1 4.40 · s2 15.44):*
> Try it. Swap the Strings for string slices and build. {s1} The compiler wants a lifetime specifier, once for each reference field, and suggests one: struct User with a lifetime parameter, and that lifetime on each reference. {s2} A lifetime is how you promise the compiler that the borrowed text lives long enough. That's a topic of its own. Until you need it, give your structs owned types like String, and the problem never comes up.

*Animation, slide S4-2 · Try a reference*
- On "Swap" (0.88 s) the two `String`s in the code card turn into `&str`, boxed red; on "build." (3.36 s) the compiler message card's title bar reads *cargo build · trimmed*.
- s1 (4.40 s): on "lifetime" (5.52 s) the card opens with `error[E0106]: missing lifetime specifier`; on "specifier," (6.08 s) the source line sets and its `^` drops under the `&`. On "once" (7.12 s) a dim last line *…and the same for email*. On "suggests" (9.24 s) the `help:` line sets; on "User" (10.80 s) `1 ~ struct User<'a> {` with `<'a>` in orange; on "reference." (14.40 s) `3 ~     username: &'a str,` with `'a` in orange.
- **The device: a lifetime as a span of time, with a season passing.** s2 (15.44 s): on "promise" (16.64 s) an orange bar labelled `'a` (*illustration*) runs under the struct and, longer, under the borrowed text block from S4-1 (callback). On "long" (19.28 s) `snowFall` drifts over the whole frame (about 2.5 s): time passes, and snow settles on both; the text's bar still reaches past the struct's when it stops.
- On "owned" (24.32 s) the snow is gone and a green caption sets: *until you need one, use owned types like String*.

**S4.3: Your turn: which fields need a lifetime?** *(pause beat)*
- Question: in this struct, which fields would need a lifetime?
  ```rust
  struct Item {
      active: bool,
      name: String,
      tag: &str,
      count: u64,
  }
  ```
- Answer: only `tag`, the only reference. A `bool` and a `u64` are plain values, and the `String` is owned, so none of them borrow anything.

*Voiceover (recorded, F20, 18.19 s; cues s1 8.59; pause 4.60–8.59):*
> One more. In this struct, which fields would need a lifetime? `<gap 4>` {s1} Only tag. It's the only reference. A bool and a u-sixty-four are plain values, and the String is owned, so none of them borrow anything.

*Animation, slide S4-3 · Your turn: which fields need a lifetime?*
- On "more." (0.40 s) the question card sets with `struct Item { … }`; on "lifetime?" (3.68 s) *Which fields would need a lifetime?* sets above it.
- Pause, 4.60–8.60 s: the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: one line leaving the plot**, a callback to S4-1's site boundary. s1 (8.59 s): on "Only" (8.59 s) a dashed site boundary draws round the struct; on "tag." (8.99 s) a red arrow leaves `tag: &str`, crosses the boundary and stops outside, labelled *a reference*.
- On "bool" (11.83 s) a green ✓ *a plain value* sets by `active`, and on "u-sixty-four" (12.35 s) by `count`; on "String" (14.99 s) a ✓ *owned* by `name`. On "anything." (17.31 s) the boundary pulses once, crossed only by `tag`'s arrow.

---

## S5. Outro (~0.7 min)

**S5.1: Three shapes**
- A struct comes in three shapes:
- with named fields, when the pieces need names: `struct User { email: String, … }`;
- a tuple struct, when the whole needs a name but the parts don't: `struct Point(i32, i32, i32);`;
- a unit-like struct, for a type with no data at all: `struct AlwaysEqual;`.

*Voiceover (recorded, F21, 13.68 s; cues s1 2.72 · s2 5.92 · s3 9.96):*
> So a struct comes in three shapes. {s1} With named fields, when the pieces need names. {s2} A tuple struct, when the whole needs a name but the parts don't. {s3} And a unit like struct, for a type with no data at all.

*Animation, slide S5-1 · Three shapes*
- On "three" (1.56 s) three empty sheets lie side by side.
- **The device: three sheets with less and less drawn on each.** s1 (2.72 s): on "named" (2.96 s) the first fills with S1-1's labelled rooms (callback) and `struct User { email: String, … }` under it; on "names." (4.96 s) caption *names for the whole and the parts*.
- s2 (5.92 s): on "tuple" (6.08 s) the second takes S3-1's three `i32` rooms with no names (callback) and `struct Point(i32, i32, i32);`; on "parts" (8.84 s) caption *a name for the whole*.
- s3 (9.96 s): on "unit" (10.24 s) the third shows only S3-4's title block (callback) and `struct AlwaysEqual;`; on "data" (12.56 s) caption *a name, and nothing more*.

**S5.2: Data with names**
- A struct names a group of values and each value in it. Build instances with key value pairs in any order, read and write them with a dot, copy from another with `..`, remembering that anything that isn't `Copy` moves; and for now, the struct owns its data.
- That's the data side; a type can also carry what it can do.

*Voiceover (recorded, F22, 26.08 s; cues s1 19.84):*
> To recap: a struct names a group of values and each value in it. You build instances with key value pairs in any order, read and write them with a dot, and copy from another with dot dot, remembering that anything that isn't Copy moves. And for now, the struct owns its data. {s1} That's the data side. A type can also carry what it can do, and that's where methods come in.

*Animation, slide S5-2 · Data with names*
- On "recap:" (0.24 s) the `User` sheet sits centred, with an empty *general notes* panel ruled down its right margin, four numbered lines (*illustration*).
- **The device: the recap written as the sheet's general notes.** Each note is written as it is said, a mono entry beside a coloured word: on "names" (2.00 s) *define* `struct Name { field: Type }`; on "build" (5.48 s) *build* `Name { field: value }` *any order*; on "copy" (11.04 s) *update* `..other` *non-Copy fields move*; on "owns" (18.00 s) *own* `String, not &str`.
- s1 (19.84 s): on "data" (20.40 s) the sheet's rooms dim slightly, finished; on "do," (23.68 s) an empty column is ruled beside the sheet, headed *what it can do*, with nothing under it; on "come" (25.44 s) the green line *data is half the story: a type can also carry what it can do*.

---

## Appendix A: Facts and corrections

**Toolchain.** Every program and message on screen was compiled with rustc/cargo 1.98.1 (edition 2024) in a scratch project, as recorded in the old outline's checks; nothing was run for this outline. Messages are trimmed only of the `Compiling …` line and dead-code warnings, and where the old deck cut a message further its card's title says *trimmed*.

**Real compiler output on screen (rustc 1.98.1):**

| Slide | Program | rustc's reply |
|---|---|---|
| S1.4 | `user1.email = …` on a `let user1` without `mut` | `error[E0594]: cannot assign to `` `user1.email` ``, as `` `user1` `` is not declared as mutable`, `^^^^^^^^^^^ cannot assign`, `help: consider changing this to be mutable` with `let mut user1 = User {` and `+++` |
| S2.4 | `user1.username` after `let user2 = User { email: …, ..user1 };` | `` error[E0382]: borrow of moved value: `user1.username` ``, `--> src/main.rs:20:20`, the `= note:` that `String` does not implement `Copy` (trimmed) |
| S3.2 | `takes_color(Point(0, 0, 0))` with `fn takes_color(c: Color) -> i32` | `error[E0308]: mismatched types`, `` expected `Color`, found `Point` ``, `arguments to this function are incorrect` (trimmed) |
| S4.2 | `username: &str` and `email: &str` in `User` | `error[E0106]: missing lifetime specifier` (twice; the `username` one shown), `^ expected named lifetime parameter`, `help: consider introducing a named lifetime parameter` with `struct User<'a>` and `&'a str` |

**From the old outline's checks that bear on this video's screen:**
1. **Confirmed unchanged on 1.98.1:** E0594 for a field of a non-`mut` instance; E0308 for a `Point` where a `Color` is expected; the E0106 lifetime messages and suggestions; the E0382 partial-move error naming `` `user1.username` ``; and that `user1.email` and `user1.active` stay usable after the update (the pause answer in S2.4).
2. **The line and column numbers** (`src/main.rs:15:5`, `20:20`, `9:17`, `3:15`) come from the scratch project the old deck compiled; they are shown as printed.
3. **The PDF's own E0106 excerpt shows the `email` error** (`4 ~ email: &'a str`); the old deck, and this video, show the `username` one as 1.98.1 prints it first, with a dim line for the second.
4. **Nothing in this half of the source was found wrong.** The Debug-spacing and missing-`Debug` corrections in the old outline concern the rectangles program, not this video.

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the plan sheets, rooms and title blocks (throughout); the zone markers on the title sheet (S0-2); the drawing pins and drafting table (S1-1); the callout leader and revision cloud (S1-3); the tracing paper (S1-6); the pencil lines and the extra rooms (S2-1); the plan copier (S2-2); the demolition dashes (S2-3, S2-4); the grid bubbles and cut tiles (S3-3); the hook rail (S3-4); the site boundaries (S4-1, S4-3); the `'a` time bars and snow (S4-2); the general-notes panel and the empty column (S5-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied u-sixty-four and i-thirty-two (and u-thirty-two and D-B-G, unused here); the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `u64` | "u-sixty-four" | F03, F11, F20 |
| `i32` | "i-thirty-two" | F14 |
| `user1`, `user2` | "user one", "user two" | F05, F06, F09–F13 |
| `user1.email` | "user one dot email" | F05, F06, F12 |
| `build_user` | "build user" | F07 |
| `sign_in_count` | "sign in count" | F01, F03, F07, F09, F11, F13 |
| `username: username` | "username colon username" | F07 |
| `..user1` | "Dot dot user one" | F10 |
| `origin.0` … `.2` | "origin dot zero, dot one, dot two" | F16 |
| `let Point(x, y, z) = origin;` | "Let Point of x, y, z equals origin" | F16 |
| `&str` | "string slice(s)" | F18, F19 |
| `mut` | "mut" | F06 |
| key: value | "key value pairs" | F04, F22 |
| unit-like | "unit like" | F17, F21 |
| `()` | "the empty pair of parentheses" | F17 |

## Appendix C: Build plan

A Remotion project in `products/name-the-parts/part1/video/`, from the current Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (timing, `stills.mjs`, `frame.mjs`, `meta.mjs`). Keep the palette as in §0.
2. **The shared Rust kit, `rust.tsx`,** used by all ten Rust videos: a Rust highlighter (keywords violet, types teal, literals and strings gold, functions and macros blue, lifetimes orange, comments dim; ligatures off); `RustCard` (the code card, with highlighted spans and line ghosts); `TermCard` (the terminal card, with a title bar); and `RustcMsg` (the compiler message card: header, `-->` and `|` gutters, carets and dashes with labels, `= note:`, `help:` with `+`/`~` suggestion lines, each part addressable so it can set on its own word). For this video, also `motifs.tsx`: `PlanSheet` (rooms with `name: type` labels and gold values, a title block, a dashed/hatched room state, a dashed outer border) and the countdown ring (the kit's `Ring`).
3. **Audio.** Copy `deck/audio/F01.mp3 … F22.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 22 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F22`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'21.52s'`, the word's start as written in this outline); a helper `at('template.', 21.52)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** F12 (11.311–15.308 s), F15 (5.251–9.248 s) and F20 (4.598–8.595 s) each have one 4.0 s gap. The countdown ring runs exactly over it; every other element in the scene is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `noise` (S0-1, F01): on the plan layer only, rising 8.88–10.4 s, holding to 15.2 s, clearing by 16.72 s;
   - `cornerPin` (S1-1, F03): on the plan sheet only, 21.52–22.9 s, from flat to a drafting-table trapezoid, then held;
   - `glow` (S1-3, F05): on the new email value only, 15.12–16.16 s;
   - `wave` (S1-4, F06): on the `user1` sheet only, 22.72–24.3 s, amplitude easing in and out;
   - `scanlines` (S2-2, F10): on the copier's glass region only, 6.32–9.76 s, the bar's position driven by the frame;
   - `snowFall` (S4-2, F19): whole frame, 19.28–21.8 s, fading over the last 0.4 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, code and messages exactly as in Appendix A); then render to `out/name-the-parts.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 8:41.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build deviations (Remotion storyboard, 2026-12-11).** Built with the shared Rust kit (`RustCard`, `CompilerMessage`) unchanged; this video's pieces are in `video/src/motifs.tsx` (`Sheet`, `QCard`, `Leader`, `Cloud`, `DimLine`, `Boundary`, `Pin`, `Bubble`, `Over`). Where the build differs from the slides above:
   - **Heavy effects, as checked on full-size frames:** all six used where planned. `noise` (F01) alone leaves the gold values legible, so the values also blur and grey in plain CSS under it; the grain is frozen from "Nothing". `cornerPin` (F03) tilts the sheet to a trapezoid, the pins are SVG at the mapped corners. `glow` (F05) radius 24, on the new value only. `wave` (F06) vertical, amplitude 0–16 px and back. `scanlines` (F10) runs on the copier's glass with a DOM light bar sweeping down; it does not print by itself, so the values appear in `user2`'s rooms as the bar passes their row. `snowFall` (F19) wraps the scene's content for 19.28–21.8 s; the snow "settling" on the `'a` bars is a DOM cap that grows during the window.
   - **Annotations kept off code rows:** the `×2` dimension lines (F07, F08) sit below the card over a restated `username: username` / `email: email`; the `&str` ghosts (F18) and the ghost `{ }`/`( )` (F17) hover beside the card; F04's values leave from just below each card; F08's blue parameter line is routed round the card's edge; F19's *…and the same for email* is a dim caption under the code card, not a line inside the rustc card.
   - **Plan layout:** the `User` sheets in F09, F11–F13 stack their rooms in one column so each copy/move arrow runs straight across to its twin. F09's extra rooms fade out above the progress bar instead of running past the frame's edge. F12's small `user1` sheet labels its rooms by name only, so the pills fit beside the labels.
   - **Colour limits of the shared kit:** the rustc painter draws `~` gutter marks blue; `<'a>` and `'a` in E0106 are set orange by an overlay, and E0594's `+++` green the same way; the code card would colour a lifetime teal (none appears in a code card here).
   - **Small additions:** one-line captions that restate the narration (F01 *nothing in the tuple says which is which*, *same four values: each one says what it is*; F09 *with more fields, this gets long*; F11 *bool and u64 implement Copy*; F12 *email: never taken …; active: copied*; F15 and F20 closing lines). F20's headline is the question itself.

## Appendix D: Decisions

- **Title.** *Name the Parts*, the old deck's title, kept: the recorded voice opens F02 with it.
- **Recorded lines that break a rule:** none that must change. Two point beyond the video and are left as recorded, with nothing on screen following them: F19 "That's a topic of its own" (lifetimes) and F22 "that's where methods come in". The voice names no person, no source, no section and no other video.
- **No new Rust.** Every snippet and message on screen is one the old deck showed. Where the voice says more than the old card did, the screen carries it without new code: F16's "dot one, dot two" are the drawing's grid numbers, not code lines (the card keeps the old deck's single `let a = origin.0;`); F17's "test helper" has no code.
- **On screen versus the old reveal.js deck:**
  - The old tuple card beside a named card (F01) becomes four numbered rooms that blur under `noise` and are lettered with names; the old five numbered circles (F02) become zone markers on a sheet's border.
  - The old boxed field names (F03) become rooms ruled as they are named, then the sheet pinned flat (`cornerPin`); the old two panels with `=` (F04) become values routed to rooms by name.
  - The old card with the replaced email (F05) becomes a callout leader, a revision cloud and `glow`; the old caption for all-or-nothing (F06) becomes the whole sheet flexing (`wave`).
  - The old green box and gold marks (F07) become the expression sliding out as a sheet and dimension lines over the repeats; the old fade from long to short form (F08) becomes two tracings brought into register.
  - The old gold marks on three lines (F09) become pencil traces; the old green box on `..user1` (F10) becomes a plan copier with `scanlines`; the old field-to-field arrows (F11) gain the demolition dashes; the old pills with ✓ ✗ ✓ (F12) are set down on those rooms.
  - The old `≠` between two boxes (F14) becomes two title blocks meeting; the old E0308 terminal (F15) draws its own carets and dashes; the old `origin.0` and destructuring lines (F16) gain grid bubbles and cut-out rooms; the old unit card (F17) becomes a sheet that is all title block.
  - The old owned and borrowed boxes (F18) become plots inside and outside a site boundary; the old E0106 terminal (F19) gains the `'a` bars and `snowFall`; the old ticks and cross (F20) become one arrow leaving the plot.
  - The old three cards (F21) become three sheets with less drawn on each; the old recap list (F22) becomes the sheet's general notes, and its *a type can also carry what it can do* line stays, with an empty column ruled for it.
- **Colours.** One palette for all ten Rust videos, from the Remotion kit. Two changes from the old deck: macros are blue with functions (the old deck drew them rose, which here is kept for errors only), and lifetimes are the kit's orange #e08a5b (the old deck used #f0845a). Strings stay gold, as the old deck drew them. The old deck's error rose, help blue and note dim become red, green and dim.
- **Old outline's open choices that touch this video:** the title stays *Name the Parts*; the builder function and the field init shorthand stay two frames (S1.5, S1.6), the shorthand shown as the repeated names closing up in place; the shorter runtime (8:27 against a planned 12 min) is kept, nothing cut.
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `noise` the meaning a position forgets, `cornerPin` the template laid down, `glow` the one field changed, `wave` mutability as the whole sheet's, `scanlines` the rest copied in one pass, `snowFall` the time a lifetime spans.
- **Device collisions avoided.** Earlier videos used classroom name tags, title deeds and keys, containers and placards, bead-strings, a film strip, and stamps; none is used. The second video of this pair (*Print It, Then Teach It*) draws from a driving school, and none of this video's devices (plan sheets, rooms, title blocks, zone markers, pins, tracing paper, a copier, dashed demolition, grid bubbles, site boundaries, a revision cloud, general notes) appears there.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 0 (cold open: a tuple forgets) | 88 |
| F02 | S0.2 | 0 (title, road map) | — |
| F03 | S1.1 | 1 (defining) | 88 |
| F04 | S1.2 | 1 (an instance) | 89 |
| F05 | S1.3 | 1 (dot notation) | 89 |
| F06 | S1.4 | 1 (all or nothing, E0594) | 89 |
| F07 | S1.5 | 1 (a builder function) | 89–90 |
| F08 | S1.6 | 1 (field init shorthand) | 90 |
| F09 | S2.1 | 2 (copying most of another) | 90 |
| F10 | S2.2 | 2 (struct update syntax) | 90–91 |
| F11 | S2.3 | 2 (it moves, field by field) | 91 |
| F12 | S2.4 | 2 (pause 1, E0382) | 91 |
| F13 | S2.5 | 2 (when `user1` survives) | 91 |
| F14 | S3.1 | 3 (tuple structs) | 91 |
| F15 | S3.2 | 3 (pause 2, E0308) | 91 |
| F16 | S3.3 | 3 (using them) | 91 |
| F17 | S3.4 | 3 (unit-like structs) | 91–92 |
| F18 | S4.1 | 4 (owning the data) | 92 |
| F19 | S4.2 | 4 (try `&str`, E0106) | 92–93 |
| F20 | S4.3 | 4 (pause 3) | 92–93 (extended) |
| F21 | S5.1 | 5 (three shapes) | — |
| F22 | S5.2 | 5 (close) | — |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the plan sheet, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | four numbered rooms whose values blur to grain, then lettered with names; two rooms swapping with their labels | `noise` |
| S0-2 | a sheet's border zone markers A–E, one stop each | — |
| S1-1 | a room ruled in for each field as it is named; the sheet laid flat and pinned at four corners | `cornerPin` |
| S1-2 | values travelling to the room whose name they carry, in two orders, landing alike | — |
| S1-3 | a callout leader to one room; a revision cloud round it and a new value lettered in | `glow` |
| S1-4 | a `mut` tag sliding off one room to the title block; the whole sheet flexing as one | `wave` |
| S1-5 | the struct expression sliding out through the closing brace as a filled sheet; dimension lines marking ×2 | — |
| S1-6 | two tracings brought into register, the doubled name closing to one (callback S1-5) | — |
| S2-1 | three rooms traced across by pencil; extra rooms running off the frame | — |
| S2-2 | a plan copier's light bar printing every unset room | `scanlines` |
| S2-3 | the moved room redrawn in the dashed, hatched convention for demolition | — |
| S2-4 | three pills set down on the rooms they name (pause ring; callback S2-3) | — |
| S2-5 | a fresh value replacing the move arrow; an unbroken green line traced round `user1` (callback S2-3) | — |
| S3-1 | room names erased leaving types; two title blocks meeting with `≠` over identical rooms | — |
| S3-2 | rustc's carets and dashes drawn stroke by stroke (pause ring) | — |
| S3-3 | the drawing's grid bubbles 0, 1, 2; rooms cut out into tiles `x`, `y`, `z` (callback S3-1) | — |
| S3-4 | a sheet that is all title block; ghost brackets struck; an empty `()`; a rail of empty hooks | — |
| S4-1 | text inside the site boundary versus an arrow across it to another plot | — |
| S4-2 | `'a` as a span of time under struct and text; a season of snow passing (callback S4-1) | `snowFall` |
| S4-3 | one arrow leaving the plot from `tag` (pause ring; callback S4-1) | — |
| S5-1 | three sheets with less drawn on each (callbacks S1-1, S3-1, S3-4) | — |
| S5-2 | the recap written as the sheet's general notes; an empty column ruled | — |
