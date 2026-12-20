// Every listing, message and output on screen, copied by script (gencode.py, in the builder's scratch folder) from
// ../../check (Lean v4.36.0-rc2) and ../check. Text that isn't in those files is in ILLUS with the reason, and tagged on screen.
// part3/check/cat_two/expected.txt stdout
export const CAT_TWO_OUT = ["It's time to find a warm spot", "and curl up!"];
// p3_cat.txt run 1 stdout
export const CAT_PURR_OUT = ["It's time to find a warm spot", "and purr", "and curl up!"];
// p3_cat.txt run 2 stderr
export const CAT_NOPE_ERR = ["cat: nope.txt: No such file or directory"];
// p3_feline_new.txt run 2
export const NEW_FILES = ["./.github/workflows/lean_action_ci.yml", "./.gitignore", "./lakefile.toml", "./lean-toolchain", "./Main.lean", "./README.md"];
// p3_feline_new.txt run 3
export const LAKEFILE = ["name = \"feline\"", "version = \"0.1.0\"", "defaultTargets = [\"feline\"]", "", "[[lean_exe]]", "name = \"feline\"", "root = \"Main\""];
// p3_feline_new.txt run 4
export const MAIN_TEMPLATE = ["def main : IO Unit :=", "  IO.println s!\"Hello, world!\""];
// p3_feline.txt run 1 (last line; output trimmed)
export const BUILD_LAST = ["Build completed successfully (5 jobs)."];
// p3_feline/feline/Main.lean:1
export const BUFSIZE = ["def bufsize : USize := 20 * 1024"];
// p3_stream/stream.lean:7
export const EVAL_BUFSIZE = ["#eval (20 * 1024 : USize)"];
// p3_stream.txt last line
export const EVAL_BUFSIZE_OUT = ["20480"];
// p3_feline/feline/Main.lean:3-10
export const DUMP = ["partial def dump (stream : IO.FS.Stream) : IO Unit := do", "  let buf ← stream.read bufsize", "  if buf.isEmpty then", "    pure ()", "  else", "    let stdout ← IO.getStdout", "    stdout.write buf", "    dump stream"];
// p3_blocks.txt (for example)
export const BLOCKS_BIG = ["big.txt:", "read 20480 bytes", "read 20480 bytes", "read 10240 bytes", "read 0 bytes"];
// p3_nopartial/dump.lean:3-10
export const DUMP_NOPARTIAL = ["def dump (stream : IO.FS.Stream) : IO Unit := do", "  let buf ← stream.read bufsize", "  if buf.isEmpty then", "    pure ()", "  else", "    let stdout ← IO.getStdout", "    stdout.write buf", "    dump stream"];
// p3_nopartial.txt (output trimmed)
export const NOPARTIAL_MSG = ["dump.lean:3:4: error: fail to show termination for", "  dump", "with errors", "failed to infer structural recursion:", "Not considering parameter stream of dump:", "  it is unchanged in the recursive calls"];
// p3_stream.txt (output trimmed to the fields)
export const STREAM_PRINT = ["structure IO.FS.Stream : Type", "number of parameters: 0", "fields:", "  IO.FS.Stream.flush : IO Unit", "  IO.FS.Stream.read : USize → IO ByteArray", "  IO.FS.Stream.write : ByteArray → IO Unit", "  IO.FS.Stream.getLine : IO String", "  IO.FS.Stream.putStr : String → IO Unit", "  IO.FS.Stream.isTty : BaseIO Bool"];
// p3_stream/stream.lean:3
export const CHECK_STDERR = ["#check IO.getStderr"];
// p3_stream.txt
export const CHECK_STDERR_OUT = ["IO.getStderr : BaseIO IO.FS.Stream"];
// p3_if_scope/scope.lean (for example)
export const IF_SCOPE = ["def dump (stream : IO.FS.Stream) : IO Unit := do", "  let buf ← stream.read 20480", "  if buf.isEmpty then", "    pure ()", "  else", "    let stdout ← IO.getStdout", "    stdout.write buf", "  stdout.flush"];
// p3_if_scope.txt
export const IF_SCOPE_MSG = ["scope.lean:8:2: error(lean.unknownIdentifier): Unknown identifier `stdout.flush`"];
// p3_feline.txt run 7
export const WC_OUT = ["2000000000"];
// p3_feline/feline/Main.lean:12-20
export const FILESTREAM = ["def fileStream (filename : System.FilePath) : IO (Option IO.FS.Stream) := do", "  let fileExists ← filename.pathExists", "  if not fileExists then", "    let stderr ← IO.getStderr", "    stderr.putStrLn s!\"File not found: {filename}\"", "    pure none", "  else", "    let handle ← IO.FS.Handle.mk filename IO.FS.Mode.read", "    pure (some (IO.FS.Stream.ofHandle handle))"];
// p3_stream.txt
export const HANDLE_MK_T = ["IO.FS.Handle.mk : System.FilePath → IO.FS.Mode → IO IO.FS.Handle"];
// p3_stream.txt
export const OFHANDLE_T = ["IO.FS.Stream.ofHandle : IO.FS.Handle → IO.FS.Stream"];
// p3_feline/feline/Main.lean:22-36
export const PROCESS = ["def process (exitCode : UInt32) (args : List String) : IO UInt32 := do", "  match args with", "  | [] => pure exitCode", "  | \"-\" :: args =>", "    let stdin ← IO.getStdin", "    dump stdin", "    process exitCode args", "  | filename :: args =>", "    let stream ← fileStream ⟨filename⟩", "    match stream with", "    | none =>", "      process 1 args", "    | some stream =>", "      dump stream", "      process exitCode args"];
// p3_stream.txt (#print System.FilePath, output trimmed)
export const FILEPATH_FIELD = ["System.FilePath.toString : String"];
// p3_main_types/Exit3.lean (for example)
export const EXIT3 = ["def main : IO UInt32 := do", "  IO.println \"exiting with 3\"", "  pure 3"];
// p3_main_types.txt run 1
export const EXIT3_OUT = ["exiting with 3"];
// p3_main_types/Args.lean (for example)
export const ARGS = ["def main (args : List String) : IO UInt32 := do", "  IO.println s!\"got {args.length} arguments: {args}\"", "  pure 0"];
// p3_main_types.txt run 2
export const ARGS_OUT = ["got 2 arguments: [one, two]"];
// p3_main_types/Wrong.lean (for example)
export const WRONG = ["def main : IO Nat := pure 3"];
// p3_main_types.txt run 3
export const WRONG_MSG = ["Wrong.lean:1:4: error: `main` function must have type `(List String →)? IO (UInt32 | Unit | PUnit)`"];
// p3_feline/feline/Main.lean:38-41
export const FELINE_MAIN = ["def main (args : List String) : IO UInt32 :=", "  match args with", "  | [] => process 0 [\"-\"]", "  | _ =>  process 0 args"];
// p3_feline.txt run 2
export const WORKS_OUT = ["It works!"];
// p3_feline.txt run 3
export const TWO_OUT = ["It's time to find a warm spot", "and curl up!"];
// p3_feline.txt run 4
export const PURR_OUT = ["It's time to find a warm spot", "and purr", "and curl up!"];
// p3_feline.txt run 5 stderr
export const NOPE_ERR = ["File not found: nope.txt"];
// p3_feline_nested/feline/Main.lean:3-9
export const DUMP_NESTED = ["partial def dump (stream : IO.FS.Stream) : IO Unit := do", "  let buf ← stream.read bufsize", "  if buf.isEmpty then", "    pure ()", "  else", "    (← IO.getStdout).write buf", "    dump stream"];
// p3_feline_nested/feline/Main.lean:11-17
export const FILESTREAM_NESTED = ["def fileStream (filename : System.FilePath) : IO (Option IO.FS.Stream) := do", "  if not (← filename.pathExists) then", "    (← IO.getStderr).putStrLn s!\"File not found: {filename}\"", "    pure none", "  else", "    let handle ← IO.FS.Handle.mk filename IO.FS.Mode.read", "    pure (some (IO.FS.Stream.ofHandle handle))"];
// p3_nested_if/test.lean:1-7
export const GETNUMS = ["def getNumA : IO Nat := do", "  (← IO.getStdout).putStrLn \"A\"", "  pure 5", "", "def getNumB : IO Nat := do", "  (← IO.getStdout).putStrLn \"B\"", "  pure 7"];
// p3_nested_if/test.lean:9-11
export const TEST_NESTED = ["def test : IO Unit := do", "  let a : Nat := if (← getNumA) == 5 then 0 else (← getNumB)", "  (← IO.getStdout).putStrLn s!\"The answer is {a}\""];
// p3_nested_if.txt
export const NESTED_IF_MSG = ["test.lean:10:50: error: Nested action `← getNumB` must be nested inside a `do` expression."];
// p3_nested_order/order.lean:9-13
export const TEST_WRITTEN = ["def test : IO Unit := do", "  let x ← getNumA", "  let y ← getNumB", "  let a : Nat := if x == 5 then 0 else y", "  (← IO.getStdout).putStrLn s!\"The answer is {a}\""];
// p3_nested_order.txt (#eval test)
export const OUT_ABC = ["A", "B", "The answer is 0"];
// p3_nested_order/order.lean:17-21 (for example)
export const TEST2 = ["def test2 : IO Unit := do", "  if (← getNumA) == 5 then", "    IO.println \"The answer is 0\"", "  else", "    IO.println s!\"The answer is {← getNumB}\""];
// p3_nested_order.txt (#eval test2)
export const OUT_TEST2 = ["A", "The answer is 0"];
// p3_layout/L1.lean
export const L1 = ["-- This version uses only whitespace-sensitive layout", "def main : IO Unit := do", "  let stdin ← IO.getStdin", "  let stdout ← IO.getStdout", "", "  stdout.putStrLn \"How would you like to be addressed?\"", "  let name := (← stdin.getLine).trimAscii", "  stdout.putStrLn s!\"Hello, {name}!\""];
// p3_layout/L2.lean
export const L2 = ["-- This version is as explicit as possible", "def main : IO Unit := do {", "  let stdin ← IO.getStdin;", "  let stdout ← IO.getStdout;", "", "  stdout.putStrLn \"How would you like to be addressed?\";", "  let name := (← stdin.getLine).trimAscii;", "  stdout.putStrLn s!\"Hello, {name}!\"", "}"];
// p3_layout/L3.lean
export const L3 = ["-- This version uses a semicolon to put two actions on the same line", "def main : IO Unit := do", "  let stdin ← IO.getStdin; let stdout ← IO.getStdout", "", "  stdout.putStrLn \"How would you like to be addressed?\"", "  let name := (← stdin.getLine).trimAscii", "  stdout.putStrLn s!\"Hello, {name}!\""];
// p3_layout.txt
export const LAYOUT_OUT = ["How would you like to be addressed?", "Hello, David!"];
// p3_partial_proof/len.lean:1-3 (for example)
export const LEN = ["def len : List Nat → Nat", "  | [] => 0", "  | _ :: xs => len xs + 1"];
// p3_partial_proof/len.lean:5-7 (for example)
export const LENP = ["partial def lenP : List Nat → Nat", "  | [] => 0", "  | _ :: xs => lenP xs + 1"];
// len.lean:9
export const EVAL_LEN = ["#eval len [1, 2, 3]"];
// len.lean:10
export const EVAL_LENP = ["#eval lenP [1, 2, 3]"];
// p3_partial_proof.txt
export const EVAL_OUT = ["3"];
// len.lean:12
export const RFL_LEN = ["example : len [1, 2, 3] = 3 := rfl"];
// len.lean:13
export const RFL_LENP = ["example : lenP [1, 2, 3] = 3 := rfl"];
// p3_partial_proof.txt
export const RFL_MSG = ["len.lean:13:32: error: Type mismatch", "  rfl", "has type", "  ?m.15 = ?m.15", "but is expected to have type", "  lenP [1, 2, 3] = 3"];
export const RECAP_DO = ["let line ← stdin.getLine", "let name := line.trimAscii", "pure name"];
export const CAT_FLAGS = ["-n", "-v", "-h"];
export const SIZE_T = ["size_t"];
export const LIFTED = ["let ✝ ← IO.getStdout"];
export const FD3 = ["fd 3"];
export const C_MAIN1 = ["int main(void)"];
export const C_MAIN2 = ["int main(int argc, char **argv)"];
export const INTO_STRING = ["into a string"];
export const HANDLE_NESTED = ["    pure (some (IO.FS.Stream.ofHandle (← IO.FS.Handle.mk filename IO.FS.Mode.read)))"];
export const LIFTED_A = ["let ✝ ← getNumA"];
export const LIFTED_B = ["let ✝ ← getNumB"];
export const LEN_STEPS = ["len [2, 3] + 1", "len [3] + 1 + 1", "len [] + 1 + 1 + 1", "0 + 1 + 1 + 1"];
export const ILLUS: Record<string, string> = {
 "RECAP_DO": "for example: three statements for the recap (outline S1-1), not compiled",
 "CAT_FLAGS": "sketch: three of the real cat's options",
 "SIZE_T": "sketch: C",
 "LIFTED": "illustration: Lean's lifted name isn't printable",
 "FD3": "illustration: a descriptor number",
 "C_MAIN1": "sketch: C",
 "C_MAIN2": "sketch: C",
 "INTO_STRING": "illustration: a stream of your own",
 "HANDLE_NESTED": "illustration: the handle nested too (outline S4-1 says it could be), not compiled",
 "LIFTED_A": "illustration: Lean's lifted name isn't printable",
 "LIFTED_B": "illustration: Lean's lifted name isn't printable",
 "LEN_STEPS": "illustration: len [1, 2, 3] unfolded by hand through the two arms"
};
