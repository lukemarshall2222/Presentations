// Every listing, message and output on screen, copied from ../../check (cases and expected; Lean v4.36.0-rc2).
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.

// check/cases/p1_helloname/HelloName.lean
export const HELLONAME = `def main : IO Unit := do
  let stdin ← IO.getStdin
  let stdout ← IO.getStdout

  stdout.putStrLn "How would you like to be addressed?"
  let input ← stdin.getLine
  let name := input.dropEndWhile Char.isWhitespace

  stdout.putStrLn s!"Hello, {name}!"`;
// check/cases/p1_helloname/CMD:1 (without the redirect: the screen draws the interactive run)
export const HELLONAME_CMD_RAW = `lean --run HelloName.lean < david.txt`;
// check/expected/p1_helloname.txt (stdout 1)
export const HELLONAME_ASK = `How would you like to be addressed?`;
// check/cases/p1_helloname/david.txt (the line typed at the prompt)
export const DAVID = `David`;
// check/expected/p1_helloname.txt (stdout 2)
export const HELLONAME_HI = `Hello, David!`;

// check/expected/p1_types.txt, p1_steps.txt
export const SIG_SUCC = `Nat.succ : Nat → Nat`;
export const SIG_PRINTLN = `IO.println : String → IO Unit`;
export const SIG_GETLINE = `IO.FS.Stream.getLine : IO.FS.Stream → IO String`;
export const SIG_PUTSTRLN = `IO.FS.Stream.putStrLn : IO.FS.Stream → String → IO Unit`;

// check/cases/p1_types/types.lean, check/expected/p1_types.txt
export const EVAL12 = `#eval 1 + 2`;
export const THREE = `3`;

// check/cases/p2_twice/twice.lean
export const TWICE = `def twice (action : IO Unit) : IO Unit := do
  action
  action`;
export const TWICE_CHECK = `#check twice (IO.println "shy")`;
export const TWICE_EVAL = `#eval twice (IO.println "shy")`;
// check/expected/p2_twice.txt
export const TWICE_CHECK_OUT = `twice (IO.println "shy") : IO Unit`;
export const SHY = `shy`;

// check/cases/p2_eval/eval.lean
export const EVAL_CODE = `def rollDie : IO Nat := do
  IO.println "rolling..."
  pure 4

#eval rollDie

def askName : IO Unit := do
  let stdin ← IO.getStdin
  let input ← stdin.getLine
  IO.println s!"You typed: [{input}]"

#eval askName`;
// check/expected/p2_eval.txt
export const ROLLING = `rolling...`;
export const FOUR = `4`;
export const TYPED = `You typed: []`;

// check/cases/p2_ntimes/ntimes.lean
export const NTIMES = `def nTimes (action : IO Unit) : Nat → IO Unit
  | 0 => pure ()
  | n + 1 => do
    action
    nTimes action n`;
export const NTIMES_EVAL = `#eval nTimes (IO.println "Hello") 3`;
export const PURE_CHECK = `#check (pure () : IO Unit)`;
// check/expected/p2_ntimes.txt
export const HELLO3 = `Hello
Hello
Hello`;
export const PURE_CHECK_OUT = `pure () : IO Unit`;

// check/cases/p2_countdown/countdown.lean
export const COUNTDOWN = `def countdown : Nat → List (IO Unit)
  | 0 => [IO.println "Blast off!"]
  | n + 1 => IO.println s!"{n + 1}" :: countdown n

def from5 : List (IO Unit) := countdown 5`;
export const LENGTH_EVAL = `#eval from5.length`;
export const CD3_EVAL = `#eval countdown 3`;
// check/expected/p2_countdown.txt
export const SIX = `6`;
export const CD3_ERR = `countdown.lean:16:0: error: could not synthesize a \`Repr\` or \`ToString\` instance for type
  List (IO Unit)`;

// check/cases/p2_countdown_main/Countdown.lean
export const RUNACTIONS = `def runActions : List (IO Unit) → IO Unit
  | [] => pure ()
  | act :: actions => do
    act
    runActions actions

def main : IO Unit := runActions from5`;
export const COUNTDOWN_CMD = `lean --run Countdown.lean`;
// check/expected/p2_countdown_main.txt
export const COUNTDOWN_OUT = `5
4
3
2
1
Blast off!`;

// OUTLINE.md (2·S3.3), the do block runActions from5 becomes
export const TRACE_DO = `do IO.println "5"
   IO.println "4"
   IO.println "3"
   IO.println "2"
   IO.println "1"
   IO.println "Blast off!"
   pure ()`;
// the evaluation steps before it, written out by hand (as the source does)
export const TRACE_STEPS = ['main', 'runActions from5', 'runActions (countdown 5)', 'runActions [IO.println "5", …, IO.println "Blast off!"]'];

// check/cases/p2_english/Greetings.lean
export const ENGLISH = `def main : IO Unit := do
  let englishGreeting := IO.println "Hello!"
  IO.println "Bonjour!"
  englishGreeting`;
export const ENGLISH_CMD = `lean --run Greetings.lean`;
// check/expected/p2_english.txt
export const ENGLISH_OUT = `Bonjour!
Hello!`;

// check/cases/p2_greeting_new/CMD, check/expected/p2_greeting_new.txt
export const LAKE_NEW = `lake new greeting`;
export const FILES = `./.github/workflows/lean_action_ci.yml
./.gitignore
./Greeting.lean
./Greeting/Basic.lean
./lakefile.toml
./lean-toolchain
./Main.lean
./README.md`;
export const TOOLCHAIN = `leanprover/lean4:v4.36.0-rc2`;
export const GITIGNORE = `/.lake`;
export const BASIC = `def hello := "world"`;
export const GREETING_LEAN = `-- This module serves as the root of the \`Greeting\` library.
-- Import modules here that should be built as part of the library.
import Greeting.Basic`;
export const MAIN_LEAN = `import Greeting

def main : IO Unit :=
  IO.println s!"Hello, {hello}!"`;
export const LAKE_BUILD_RAW = `cd greeting && lake build`;
// lake build's stdout as recorded (check.py sorts nothing here; times are (T)); shown sorted by job, times as …
export const BUILD_RAW = `✔ [5/11] Built Greeting (T)
✔ [2/11] Built Greeting.Basic (T)
✔ [4/11] Built Greeting.Basic:c.o (T)
✔ [7/11] Built Greeting:c.o (T)
✔ [8/11] Built Main (T)
✔ [10/11] Built Main:c.o (T)
✔ [11/11] Built greeting:exe (T)
Build completed successfully (11 jobs).`;
export const BIN_RUN_RAW = `cd greeting && ./.lake/build/bin/greeting`;
export const HELLO_WORLD = `Hello, world!`;
export const LAKE_EXE_RAW = `cd greeting && lake exe greeting`;
export const LAKEFILE = `name = "greeting"
version = "0.1.0"
defaultTargets = ["greeting"]

[[lean_lib]]
name = "Greeting"

[[lean_exe]]
name = "greeting"
root = "Main"`;
// check/cases/p2_lake_more/CMD, check/expected/p2_lake_more.txt
export const LAKE_INIT_RAW = `mkdir hi && cd hi && lake init hi && find . -path ./.git -prune -o -type f -print | sort`;
export const BUILD_LIB_DONE = `Build completed successfully (6 jobs).`;
export const LS_BIN_RAW = `cd greeting && ls .lake/build/bin 2>&1`;
export const LIB_BUILD_RAW = `lake new greeting && cd greeting && lake build Greeting`;
export const LS_ERR = `ls: .lake/build/bin: No such file or directory`;

// check/cases/p2_smile, check/expected/p2_smile.txt
export const SMILE = `def Expression.happy : String := "a big smile"`;
export const MAIN_SMILE = `import Greeting
import Greeting.Smile

open Expression

def main : IO Unit :=
  IO.println s!"Hello, {hello}, with {happy}!"`;
export const SMILE_OUT = `Hello, world, with a big smile!`;
// check/cases/p2_smile_modname, check/expected/p2_smile_modname.txt
export const MODNAME_LINE = `IO.println s!"Hello, {hello}, with {Greeting.Smile.happy}!"`;
export const MODNAME_ERR = `error: Main.lean:5:38: Unknown identifier \`Greeting.Smile.happy\``;

// check/cases/p2_opennat/open.lean, check/expected/p2_opennat.txt
export const OPENNAT = `open Nat (toFloat)

#check toFloat
#eval toFloat 3
#eval succ 3`;
export const TOFLOAT_CHECK = `Nat.toFloat (n : Nat) : Float`;
export const TOFLOAT_OUT = `3.000000`;
export const SUCC_ERR = `open.lean:5:6: error(lean.unknownIdentifier): Unknown identifier \`succ\``;

// the terminal is drawn inside the project folder, so the check's `cd greeting && ` (and redirects) are left off
export const inDir = (c: string) => c.replace(/^.*cd greeting && /, '').replace(/ 2>&1$/, '').replace(/ < david\.txt$/, '');

export const ILLUS: Record<string, string> = {
  TRACE_STEPS: 'the evaluation of main written out step by step (Lean does not print it); tagged "illustration"',
};
