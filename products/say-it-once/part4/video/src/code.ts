// Every listing, message and output on screen, copied by script (gencode.py, in the builder's scratch folder) from
// ../../check and ../check (Lean v4.36.0-rc2). Text that isn't in those files is listed in ILLUS with the reason,
// and tagged on screen. Messages keep only the text after "file:line:col: " where the scene says so (MSG()).

// check/cases/monad_simple.lean:2-4
export const CLASS = "class Monad (m : Type → Type) where\n  pure : α → m α\n  bind : m α → (α → m β) → m β";
// check/cases/monad_ftfs.lean:3-7
export const FTFS_BIND_BODY = "  lookup xs 0 >>= fun first =>\n  lookup xs 2 >>= fun third =>\n  lookup xs 4 >>= fun fifth =>\n  lookup xs 6 >>= fun seventh =>\n  pure (first, third, fifth, seventh)";
// check/cases/do_monads.lean:35-41
export const FTFS_DO = "def firstThirdFifthSeventh [Monad m] (lookup : List α → Nat → m α)\n    (xs : List α) : m (α × α × α × α) := do\n  let first ← lookup xs 0\n  let third ← lookup xs 2\n  let fifth ← lookup xs 4\n  let seventh ← lookup xs 6\n  pure (first, third, fifth, seventh)";
// check/cases/do_monads.lean:37-41
export const FTFS_DO_BODY = "  let first ← lookup xs 0\n  let third ← lookup xs 2\n  let fifth ← lookup xs 4\n  let seventh ← lookup xs 6\n  pure (first, third, fifth, seventh)";
// check/expected/do_monads.txt (stdout lines 4-4)
export const FTFS_OUT = "some (\"Peregrine falcon\", \"Golden eagle\", \"Spur-winged goose\", \"Anna's hummingbird\")";
// check/cases/recap_io.lean:2-7
export const RECAP_IO = "def main : IO Unit := do\n  let stdin ← IO.getStdin\n  IO.println \"Your name?\"\n  let line ← stdin.getLine\n  let name := line.trimAscii.copy\n  IO.println s!\"On your marks, {name}\"";
// check/expected/recap_io.txt (stdout lines 1-2)
export const RECAP_IO_OUT = "Your name?\nOn your marks, Ada";
// check/cases/recap_io.stdin
export const RECAP_IO_IN = "Ada";
// part4/check/cases/p4_extra.lean:17-21
export const INC_LET = "def incrementLet : State Nat Nat := do\n  let n ← get\n  let m := n + 1\n  set m\n  pure n";
// part4/check/cases/p4_extra.lean:24-27
export const INC_LET_BINDS_BODY = "  get >>= fun n =>\n  let m := n + 1\n  set m >>= fun () =>\n  pure n";
// part4/check/expected/p4_extra.txt (stdout lines 1-1)
export const INC_LET_OUT = "(6, 5)";
// check/cases/do_unit_error.lean:14-16
export const OOPS = "def oops : State Nat Nat := do\n  get\n  pure 0";
// check/expected/do_unit_error.txt (stdout lines 1-6), file:line:col prefix removed
export const OOPS_ERR = "error: Type mismatch\n  _root_.get\nhas type\n  State ?m.1 ?m.1\nbut is expected to have type\n  State Nat Unit";
// check/cases/do_translate.lean:17-20
export const INCREMENT = "def increment : State Nat Nat := do\n  let n ← get\n  set (n + 1)\n  pure n";
// check/cases/do_translate.lean:22-25
export const INCREMENT_BINDS = "def incrementBinds : State Nat Nat :=\n  get >>= fun n =>\n  set (n + 1) >>= fun () =>\n  pure n";
// check/expected/do_translate.txt (stdout lines 1-2)
export const INCREMENT_OUT = "(6, 5)\n(6, 5)";
// check/cases/do_monads.lean:55-64
export const NUMBER_DO = "def number (t : BinTree α) : BinTree (Nat × α) :=\n  let rec helper : BinTree α → State Nat (BinTree (Nat × α))\n    | BinTree.leaf => pure BinTree.leaf\n    | BinTree.branch left x right => do\n      let numberedLeft ← helper left\n      let n ← get\n      set (n + 1)\n      let numberedRight ← helper right\n      ok (BinTree.branch numberedLeft (n, x) numberedRight)\n  (helper t 0).snd";
// check/expected/do_monads.txt (stdout lines 5-11)
export const NUMBER_OUT = "BinTree.branch\n  (BinTree.branch\n    (BinTree.branch (BinTree.leaf) (0, \"a\") (BinTree.branch (BinTree.leaf) (1, \"b\") (BinTree.leaf)))\n    (2, \"c\")\n    (BinTree.leaf))\n  (3, \"d\")\n  (BinTree.branch (BinTree.leaf) (4, \"e\") (BinTree.leaf))";
// check/cases/do_monads.lean:68-73
export const MAPM_LONG = "def mapM [Monad m] (f : α → m β) : List α → m (List β)\n  | [] => pure []\n  | x :: xs => do\n    let hd ← f x\n    let tl ← mapM f xs\n    pure (hd :: tl)";
// check/cases/do_monads.lean:75-78
export const MAPM_SHORT = "def mapM' [Monad m] (f : α → m β) : List α → m (List β)\n  | [] => pure []\n  | x :: xs => do\n    pure ((← f x) :: (← mapM' f xs))";
// check/cases/do_monads.lean:80-94
export const INCREMENT_NUMBER = "def increment : State Nat Nat := do\n  let n ← get\n  set (n + 1)\n  pure n\n\ndef number' (t : BinTree α) : BinTree (Nat × α) :=\n  let rec helper : BinTree α → State Nat (BinTree (Nat × α))\n    | BinTree.leaf => pure BinTree.leaf\n    | BinTree.branch left x right => do\n      pure\n        (BinTree.branch\n          (← helper left)\n          ((← increment), x)\n          (← helper right))\n  (helper t 0).snd";
// check/cases/do_monads.lean:99-99
export const MAPM7 = "#eval (mapM' (fun (_ : String) => increment) [\"a\", \"b\", \"c\"]) 7";
// check/expected/do_monads.txt (stdout lines 21-21)
export const MAPM7_OUT = "(10, [7, 8, 9])";
// check/cases/io_print.lean:1-1
export const PRINT_NAT = "#print Nat";
// check/cases/io_print.lean:2-2
export const PRINT_LOWER = "#print String.toLower";
// check/cases/io_print.lean:3-3
export const PRINT_HEAD = "#print List.head?";
// check/expected/io_print.txt (stdout lines 1-5)
export const NAT_OUT = "inductive Nat : Type\nnumber of parameters: 0\nconstructors:\nNat.zero : Nat\nNat.succ : Nat → Nat";
// check/expected/io_print.txt (stdout lines 6-7)
export const LOWER_OUT = "def String.toLower : String → String :=\nfun s => String.map Char.toLower s";
// check/expected/io_print.txt (stdout lines 8-12)
export const HEAD_OUT = "def List.head?.{u} : {α : Type u} → List α → Option α :=\nfun {α} x =>\n  match x with\n  | [] => none\n  | a :: tail => some a";
// check/cases/io_print.lean:4-4
export const PRINT_IO = "#print IO";
// check/cases/io_print.lean:5-5
export const PRINT_IOERR = "#print IO.Error";
// check/expected/io_print.txt (stdout lines 13-14)
export const IO_OUT = "@[reducible] def IO : Type → Type :=\nEIO IO.Error";
// check/expected/io_print.txt (stdout lines 15-36)
export const IOERR_OUT = "inductive IO.Error : Type\nnumber of parameters: 0\nconstructors:\nIO.Error.alreadyExists : Option String → UInt32 → String → IO.Error\nIO.Error.otherError : UInt32 → String → IO.Error\nIO.Error.resourceBusy : UInt32 → String → IO.Error\nIO.Error.resourceVanished : UInt32 → String → IO.Error\nIO.Error.unsupportedOperation : UInt32 → String → IO.Error\nIO.Error.hardwareFault : UInt32 → String → IO.Error\nIO.Error.unsatisfiedConstraints : UInt32 → String → IO.Error\nIO.Error.illegalOperation : UInt32 → String → IO.Error\nIO.Error.protocolError : UInt32 → String → IO.Error\nIO.Error.timeExpired : UInt32 → String → IO.Error\nIO.Error.interrupted : String → UInt32 → String → IO.Error\nIO.Error.noFileOrDirectory : String → UInt32 → String → IO.Error\nIO.Error.invalidArgument : Option String → UInt32 → String → IO.Error\nIO.Error.permissionDenied : Option String → UInt32 → String → IO.Error\nIO.Error.resourceExhausted : Option String → UInt32 → String → IO.Error\nIO.Error.inappropriateType : Option String → UInt32 → String → IO.Error\nIO.Error.noSuchThing : Option String → UInt32 → String → IO.Error\nIO.Error.unexpectedEof : IO.Error\nIO.Error.userError : String → IO.Error";
// check/expected/io_print.txt (stdout lines 37-38)
export const EIO_OUT = "def EIO : Type → Type → Type :=\nfun ε α => EST ε IO.RealWorld α";
// check/expected/io_print.txt (stdout lines 39-40)
export const EST_OUT = "def EST : Type → Type → Type → Type :=\nfun ε σ α => Void σ → EST.Out ε σ α";
// check/expected/io_print.txt (stdout lines 41-45)
export const ESTOUT_OUT = "inductive EST.Out : Type → Type → Type → Type\nnumber of parameters: 3\nconstructors:\nEST.Out.ok : {ε σ α : Type} → α → Void σ → EST.Out ε σ α\nEST.Out.error : {ε σ α : Type} → ε → Void σ → EST.Out ε σ α";
// check/expected/io_print.txt (stdout lines 46-47)
export const ESTPURE_OUT = "protected def EST.pure : {α ε σ : Type} → α → EST ε σ α :=\nfun {α ε σ} a s => EST.Out.ok a s";
// check/expected/io_print.txt (stdout lines 48-52)
export const ESTBIND_OUT = "protected def EST.bind : {ε σ α β : Type} → EST ε σ α → (α → EST ε σ β) → EST ε σ β :=\nfun {ε σ α β} x f s =>\n  match x s with\n  | EST.Out.ok a s => f a s\n  | EST.Out.error e s => EST.Out.error e s";
// part4/check/cases/p4_extra.lean:32-36
export const EQUAL_LONG = "def equal? [BEq α] (x : α) (y : α) : Option α :=\n  if x == y then\n    some x\n  else\n    none";
// check/cases/conv_shared.lean:1-5
export const EQUAL_SHORT = "def equal? [BEq α] (x y : α) : Option α :=\n  if x == y then\n    some x\n  else\n    none";
// check/cases/conv_shared.lean:7-8
export const EQUAL_EVALS = "#eval equal? 3 3\n#eval equal? \"spruce\" \"pine\"";
// check/expected/conv_shared.txt (stdout lines 1-2)
export const EQUAL_OUT = "some 3\nnone";
// part4/check/cases/p4_extra.lean:45-47
export const MIRROR_LONG = "def BinTree.mirror : BinTree α → BinTree α\n  | BinTree.leaf => BinTree.leaf\n  | BinTree.branch l x r => BinTree.branch (BinTree.mirror r) x (BinTree.mirror l)";
// check/cases/conv_dot.lean:6-10
export const MIRROR_SHORT = "def BinTree.mirror : BinTree α → BinTree α\n  | .leaf => .leaf\n  | .branch l x r => .branch (mirror r) x (mirror l)\n\ndef BinTree.empty : BinTree α := .leaf";
// check/cases/conv_dot.lean:12-12
export const EMPTY_CHECK = "#check (.empty : BinTree Nat)";
// check/expected/conv_dot.txt (stdout lines 1-1)
export const EMPTY_OUT = "BinTree.empty : BinTree Nat";
// check/cases/conv_or.lean:1-9
export const WEEKDAY = "inductive Weekday where\n  | monday\n  | tuesday\n  | wednesday\n  | thursday\n  | friday\n  | saturday\n  | sunday\nderiving Repr";
// part4/check/cases/p4_extra.lean:63-67
export const WK1 = "def Weekday.isWeekend (day : Weekday) : Bool :=\n  match day with\n  | Weekday.saturday => true\n  | Weekday.sunday => true\n  | _ => false";
// part4/check/cases/p4_extra.lean:72-76
export const WK2 = "def Weekday.isWeekend (day : Weekday) : Bool :=\n  match day with\n  | .saturday => true\n  | .sunday => true\n  | _ => false";
// part4/check/cases/p4_extra.lean:81-84
export const WK3 = "def Weekday.isWeekend (day : Weekday) : Bool :=\n  match day with\n  | .saturday | .sunday => true\n  | _ => false";
// check/cases/conv_or.lean:11-13
export const WK4 = "def Weekday.isWeekend : Weekday → Bool\n  | .saturday | .sunday => true\n  | _ => false";
// check/cases/conv_or.lean:15-16
export const WK_EVALS = "#eval Weekday.saturday.isWeekend\n#eval Weekday.friday.isWeekend";
// check/expected/conv_or.txt (stdout lines 1-2)
export const WK_OUT = "true\nfalse";
// check/cases/conv_or.lean:18-19
export const CONDENSE = "def condense : α ⊕ α → α\n  | .inl x | .inr x => x";
// check/cases/conv_or.lean:23-24
export const STRINGY = "def stringy : Nat ⊕ Weekday → String\n  | .inl x | .inr x => s!\"It is {repr x}\"";
// check/cases/conv_or_error.lean:1-2
export const GETALPHA = "def getTheAlpha : (Nat × α) ⊕ (Nat × α) → α\n  | .inl (n, x) | .inr (n, y) => x";
// check/expected/conv_or_error.txt (stdout lines 1-1), file:line:col prefix removed
export const GETALPHA_ERR = "error(lean.unknownIdentifier): Unknown identifier `x`";
// check/cases/conv_or.lean:32-32
export const STR_DEF = "def str := \"Some string\"";
// check/cases/conv_or.lean:34-35
export const GETSTRING = "def getTheString : (Nat × String) ⊕ (Nat × β) → String\n  | .inl (n, str) | .inr (n, y) => str";
// check/cases/conv_or.lean:37-37
export const GETSTRING_L = "#eval getTheString (.inl (20, \"twenty\") : (Nat × String) ⊕ (Nat × String))";
// check/cases/conv_or.lean:38-38
export const GETSTRING_R = "#eval getTheString (.inr (20, \"twenty\"))";
// check/expected/conv_or.txt (stdout lines 36-37)
export const GETSTRING_OUT = "\"twenty\"\n\"Some string\"";
// OUTLINE.md, S1.2 / S1.3 code blocks
export const RULE1 = "do E";
// OUTLINE.md, S1.2 / S1.3 code blocks
export const RULE2 = "do let x ← E₁\n   Stmt\n   …\n   Eₙ";
// OUTLINE.md, S1.2 / S1.3 code blocks
export const RULE2_TR = "E₁ >>= fun x =>\n  do Stmt\n     …\n     Eₙ";
// OUTLINE.md, S1.2 / S1.3 code blocks
export const RULE3 = "do E₁\n   Stmt\n   …\n   Eₙ";
// OUTLINE.md, S1.2 / S1.3 code blocks
export const RULE4 = "do let x := E₁\n   Stmt\n   …\n   Eₙ";
export const RULE3_TR = "E₁ >>= fun () =>\n  do Stmt\n     …\n     Eₙ";
export const RULE4_TR = "let x := E₁\ndo Stmt\n   …\n   Eₙ";
export const RULES_SHORT = "do E|E\ndo let x ← E₁ …|E₁ >>= fun x => do …\ndo E₁ …|E₁ >>= fun () => do …\ndo let x := E₁ …|let x := E₁;do …";
export const LIFTED = "    let hd ← f x\n    let tl ← mapM' f xs\n    pure (hd :: tl)";
export const INC_LET_HEAD = "def incrementLet : State Nat Nat :=";
export const ILLUS: Record<string, string> = {
  RULE3_TR: "rule 3 laid out like rule 2 (the outline gives it inline: E₁ >>= fun () => do Stmt … Eₙ); tagged illustration",
  RULE4_TR: "rule 4 laid out (the outline gives it in words: let x := E₁ followed by do Stmt … Eₙ); tagged illustration",
  RULES_SHORT: "the four rules, one row each (left | right, ; = new line); tagged illustration",
  LIFTED: "what the two nested actions of mapM' become, drawn as lets (Lean names them itself); tagged illustration",
  INC_LET_HEAD: "incrementLet header once its do is gone; the translated version is checked as incrementLetBinds (part4/check/cases/p4_extra.lean); tagged for example",
};
