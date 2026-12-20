// Every listing, message and output on screen, copied by script (gencode.py, in the builder's scratch folder) from
// ../../check (Lean v4.36.0-rc2). Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/p1_types/types.lean:9
export const EVAL_12 = "#eval 1 + 2";
// check/expected/p1_types.txt:9
export const EVAL_12_OUT = "3";
// check/cases/p1_types/types.lean:8
export const CHECK_SUCC = "#check (Nat.succ)";
// check/expected/p1_types.txt:8
export const SUCC_TYPE = "Nat.succ : Nat → Nat";
// check/cases/p1_types/types.lean:10
export const EVAL_SUCC4 = "#eval Nat.succ 4";
// check/expected/p1_types.txt:10
export const EVAL_SUCC4_OUT = "5";
// check/cases/p1_hello/Hello.lean:1
export const HELLO = "def main : IO Unit := IO.println \"Hello, world!\"";
// check/cases/p1_hello/CMD:1
export const HELLO_CMD = "lean --run Hello.lean";
// check/expected/p1_hello.txt:3
export const HELLO_OUT = "Hello, world!";
// check/cases/p1_types/types.lean:3
export const CHECK_MAIN = "#check main";
// check/expected/p1_types.txt:3
export const MAIN_TYPE = "main : IO Unit";
// check/cases/p1_types/types.lean:7
export const CHECK_UNIT = "#check ()";
// check/expected/p1_types.txt:7
export const UNIT_TYPE = "() : Unit";
// check/cases/p1_types/types.lean:4
export const CHECK_PRINTLN = "#check (IO.println : String → IO Unit)";
// check/expected/p1_types.txt:4
export const PRINTLN_TYPE = "IO.println : String → IO Unit";
// check/cases/p1_types/types.lean:6
export const CHECK_PRINTLN_HELLO = "#check IO.println \"Hello, world!\"";
// check/expected/p1_types.txt:6
export const PRINTLN_HELLO_TYPE = "IO.println \"Hello, world!\" : IO Unit";
// check/expected/p1_world.txt:3-8
export const WORLD_PRINT = "@[reducible] def IO : Type → Type :=\nEIO IO.Error\ndef EIO : Type → Type → Type :=\nfun ε α => EST ε IO.RealWorld α\ndef EST : Type → Type → Type → Type :=\nfun ε σ α => Void σ → EST.Out ε σ α";
// check/cases/p1_helloname/HelloName.lean:1-9
export const HELLONAME = "def main : IO Unit := do\n  let stdin ← IO.getStdin\n  let stdout ← IO.getStdout\n\n  stdout.putStrLn \"How would you like to be addressed?\"\n  let input ← stdin.getLine\n  let name := input.dropEndWhile Char.isWhitespace\n\n  stdout.putStrLn s!\"Hello, {name}!\"";
// check/expected/p1_helloname.txt:3
export const QUESTION = "How would you like to be addressed?";
// check/expected/p1_helloname.txt:4
export const GREET_DAVID = "Hello, David!";
// check/expected/p1_helloname.txt:10
export const GREET_ADA = "Hello, Ada Lovelace!";
// check/cases/p1_assign_mistake/Mistake.lean:6
export const ASSIGN_LINE = "  let input := stdin.getLine";
// check/expected/p1_assign_mistake.txt:3-6
export const ASSIGN_MSG = "Mistake.lean:7:20: error(lean.invalidField): Invalid field `dropEndWhile`: The environment does not contain `Function.dropEndWhile`, so it is not possible to project the field `dropEndWhile` from an expression\n  input\nof type\n  Void IO.RealWorld → EST.Out IO.Error IO.RealWorld String";
// check/expected/p1_arrow_mistake.txt:3-8
export const ARROW_MSG = "Mistake.lean:7:13: error: Type mismatch\n  input.dropEndWhile Char.isWhitespace\nhas type\n  String.Slice\nbut is expected to have type\n  IO ?m.8";
// check/cases/p1_steps/steps.lean:1
export const CHECK_GETSTDIN = "#check IO.getStdin";
// check/expected/p1_steps.txt:3
export const GETSTDIN_TYPE = "IO.getStdin : BaseIO IO.FS.Stream";
// check/cases/p1_steps/steps.lean:2
export const CHECK_GETSTDOUT = "#check IO.getStdout";
// check/expected/p1_steps.txt:4
export const GETSTDOUT_TYPE = "IO.getStdout : BaseIO IO.FS.Stream";
// check/cases/p1_steps/steps.lean:3
export const CHECK_PUTSTRLN = "#check (IO.FS.Stream.putStrLn)";
// check/expected/p1_steps.txt:5
export const PUTSTRLN_TYPE = "IO.FS.Stream.putStrLn : IO.FS.Stream → String → IO Unit";
// check/cases/p1_steps/steps.lean:4
export const CHECK_GETLINE = "#check (IO.FS.Stream.getLine)";
// check/expected/p1_steps.txt:6
export const GETLINE_TYPE = "IO.FS.Stream.getLine : IO.FS.Stream → IO String";
// check/cases/p1_steps/steps.lean:5
export const DROP_BANG = "#eval \"Hello!!!\".dropEndWhile (· == '!')";
// check/expected/p1_steps.txt:7
export const DROP_BANG_OUT = "Hello";
// check/cases/p1_steps/steps.lean:6
export const DROP_DOTS = "#eval \"Hello...   \".dropEndWhile (fun c => not (c.isAlphanum))";
// check/expected/p1_steps.txt:8
export const DROP_DOTS_OUT = "Hello";
// check/cases/p1_steps/steps.lean:7
export const DROP_DAVID = "#eval \"David\\n\".dropEndWhile Char.isWhitespace";
// check/expected/p1_steps.txt:9
export const DROP_DAVID_OUT = "David";
// check/cases/p1_steps/steps.lean:8
export const INTERP = "#eval s!\"Hello, {\"David\"}!\"";
// check/expected/p1_steps.txt:10
export const INTERP_OUT = "\"Hello, David!\"";

// ---------------------------------------------------------------- not in the check files (tagged on screen)
// The check feeds the name from a file (`< david.txt`); on screen it's typed at a prompt: "illustration of an interactive run".
export const SESSION_CMD = 'lean --run HelloName.lean';
export const TYPED_DAVID = 'David';
export const TYPED_ADA = 'Ada Lovelace';
// Accessor notation written out by hand (S0502).
export const ACCESSOR = 'IO.FS.Stream.putStrLn stdout "How would you like to be addressed?"';
// The line getLine returns when David is typed, written as a Lean string (S0303, S0503, S0601).
export const DAVID_NL = '"David\\n"';
// Words, not Lean (S0301).
export const READ_NOTES = 'read notes.txt';

export const ILLUS: Record<string, string> = {
  SESSION_CMD: 'illustration of an interactive run: the check runs `lean --run HelloName.lean < david.txt`',
  TYPED_DAVID: 'the typed line, drawn in (the check feeds it from david.txt, so it is not in the output)',
  TYPED_ADA: 'the typed line, drawn in (ada.txt holds it with trailing spaces)',
  ACCESSOR: 'accessor notation written out, illustration',
  DAVID_NL: 'the value getLine returns, written as a Lean string, illustration',
  READ_NOTES: 'words, not Lean, illustration',
};
