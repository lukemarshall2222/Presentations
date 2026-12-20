// Every listing, message and output on screen, copied by script (gencode.py, in the builder's scratch folder) from
// ../../check/cases and ../../check/expected (Lean 4.36.0-rc2). Messages lose their "main.lean:L:C: error:" prefix, as the
// editor shows them. Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/p1_index/main.lean:1-2
export const WOODLAND = "def woodlandCritters : List String :=\n  [\"hedgehog\", \"deer\", \"snail\"]";
// p1_index:4
export const HEDGE = "def hedgehog := woodlandCritters[0]";
// p1_index:6
export const SNAIL = "def snail := woodlandCritters[2]";
// p1_index:11
export const OOPS = "def oops := woodlandCritters[3]";
// expected/p1_index stdout 1
export const OUT_HEDGE = "\"hedgehog\"";
// expected/p1_index stdout 2
export const OUT_SNAIL = "\"snail\"";
// expected/p1_index stdout 3 (position dropped)
export const INDEX_ERR1 = "failed to prove index is valid, possible solutions:";
// expected/p1_index stdout 8
export const INDEX_GOAL = "⊢ 3 < woodlandCritters.length";
// p1_rfl:1
export const RFL_TWO = "def onePlusOneIsTwo : 1 + 1 = 2 := rfl";
// p1_rfl:3
export const RFL_FIFTEEN = "def onePlusOneIsFifteen : 1 + 1 = 15 := rfl";
// expected/p1_rfl stdout 4-9
export const RFL_ERR1 = "Type mismatch\n  rfl\nhas type\n  ?m.16 = ?m.16\nbut is expected to have type\n  1 + 1 = 15";
// expected/p1_rfl stdout 10-13
export const RFL_ERR2 = "Not a definitional equality: the left-hand side\n  1 + 1\nis not definitionally equal to the right-hand side\n  15";
// p1_rfl:5
export const CHECK_PROP = "#check (1 + 1 = 2)";
// expected/p1_rfl stdout 14
export const CHECK_PROP_OUT = "1 + 1 = 2 : Prop";
// expected/p1_rfl stdout 1 (trimmed: the linter note dropped)
export const DEFPROP_WARN = "Definition `onePlusOneIsTwo` is a proposition; use `theorem` instead of `def`";
// p1_theorem:1
export const THM_DEF = "def OnePlusOneIsTwo : Prop := 1 + 1 = 2";
// p1_theorem:3
export const THM = "theorem onePlusOneIsTwo : OnePlusOneIsTwo := rfl";
// OUTLINE.md S2.1 (p1_theorem:5-7 with trace_state removed and the name unprimed)
export const THM_DECIDE = "theorem onePlusOneIsTwo : 1 + 1 = 2 := by\n  decide";
// expected/p1_theorem stdout 1
export const GOAL_112 = "⊢ 1 + 1 = 2";
// p1_simp:2
export const SIMP_EX = "example (n : Nat) : 0 + n = n := by simp";
// p1_connectives:5-6
export const ADD_APPEND_P = "theorem addAndAppend' : 1 + 1 = 2 ∧ \"Str\".append \"ing\" = \"String\" :=\n  And.intro rfl rfl";
// OUTLINE.md S3.1 (p1_connectives:1-3 without trace_state)
export const ADD_APPEND_D = "theorem addAndAppend : 1 + 1 = 2 ∧ \"Str\".append \"ing\" = \"String\" := by\n  decide";
// expected/p1_connectives stdout 2
export const AND_INTRO = "@And.intro : ∀ {a b : Prop}, a → b → a ∧ b";
// expected/p1_connectives stdout 3
export const OR_INL = "@Or.inl : ∀ {a b : Prop}, a → a ∨ b";
// expected/p1_connectives stdout 4
export const OR_INR = "@Or.inr : ∀ {a b : Prop}, b → a ∨ b";
// p1_connectives:12-15
export const AND_OR = "theorem andImpliesOr : A ∧ B → A ∨ B :=\n  fun andEvidence =>\n    match andEvidence with\n    | And.intro a b => Or.inl a";
// expected/p1_connectives stdout 5 (first line)
export const UNUSED_WARN = "Variable name `b` is not explicitly referenced.";
// p1_connectives:17-21
export const FIVE_DECIDE = "theorem onePlusOneOrLessThan : 1 + 1 = 2 ∨ 3 < 5 := by decide\ntheorem notTwoEqualFive : ¬(1 + 1 = 5) := by decide\ntheorem trueIsTrue : True := by decide\ntheorem trueOrFalse : True ∨ False := by decide\ntheorem falseImpliesTrue : False → True := by decide";
// expected/p1_connectives stdout 11
export const TRUE_INTRO = "True.intro : True";
// OUTLINE.md S3.4 (p1_rfl_lt:2-6 without a3)
export const RFL_LT = "theorem a1 : 2 + 3 = 5 := rfl\ntheorem a2 : 15 - 8 = 7 := rfl\ntheorem a4 : 5 < 18 := rfl\ntheorem a5 : 5 < 18 := by decide";
// expected/p1_rfl_lt stdout 1 (trailing space dropped)
export const RFL_LT_ERR = "Not a definitional equality: the conclusion should be an equality, but is `(Nat.succ 5).le 18`";
// p1_third:4
export const THIRD_BAD = "def third (xs : List α) : α := xs[2]";
// expected/p1_third stdout 6-8
export const THIRD_ERR_FACTS = "α : Type ?u.3\nxs : List α\n⊢ 2 < xs.length";
// p1_third_ok:4
export const THIRD_OK = "def third (xs : List α) (ok : xs.length > 2) : α := xs[2]";
// p1_third_ok:6
export const THIRD_CALL = "#eval third woodlandCritters (by decide)";
// expected/p1_third_ok stdout 1
export const OUT_SNAIL2 = "\"snail\"";
// p1_third_ok:13
export const CHECK_LEN = "#check (woodlandCritters.length > 2)";
// expected/p1_third_ok stdout 5
export const CHECK_LEN_OUT = "woodlandCritters.length > 2 : Prop";
// p1_rabbit:3
export const RABBIT_CALL = "#eval third [\"rabbit\"] (by decide)";
// expected/p1_rabbit stdout 1-3
export const RABBIT_ERR = "Tactic `decide` proved that the proposition\n  [\"rabbit\"].length > 2\nis false";
// p1_third_ok:8-12
export const THIRD_OPTION = "def thirdOption (xs : List α) : Option α := xs[2]?\n\n#eval thirdOption woodlandCritters\n#eval thirdOption [\"only\", \"two\"]\n#eval woodlandCritters[1]!";
// expected/p1_third_ok stdout 2-4
export const THIRD_OPTION_OUT = "some \"snail\"\nnone\n\"deer\"";
// p1_unfold:1-7
export const UNFOLD = "def OnePlusOneIsTwo : Prop := 1 + 1 = 2\n\ntheorem onePlusOneIsStillTwo : OnePlusOneIsTwo := by\n  simp\n\ntheorem onePlusOneIsStillTwo' : OnePlusOneIsTwo := by\n  decide";
// expected/p1_unfold stdout 1
export const SIMP_ERR = "`simp` made no progress";
// expected/p1_unfold stdout 2-3 (hint trimmed)
export const DEC_ERR = "failed to synthesize\n  Decidable OnePlusOneIsTwo";
// p1_unfold_abbrev:2
export const ABBREV_LINE = "abbrev OnePlusOneIsTwo : Prop := 1 + 1 = 2";
// p1_inhabited:1
export const UNSAFE = "def unsafeThird (xs : List α) : α := xs[2]!";
// expected/p1_inhabited stdout 1-2 (hint trimmed)
export const INHAB_ERR = "failed to synthesize instance of type class\n  Inhabited α";
// p1_inhabited_fix:2
export const UNSAFE_FIX = "def unsafeThird [Inhabited α] (xs : List α) : α := xs[2]!";
// expected/p1_inhabited_fix stdout 1
export const UNSAFE_FIX_OUT = "\"snail\"";
// p1_inhabited_fix:3
export const UNSAFE_FIX_CALL = "#eval unsafeThird [\"hedgehog\", \"deer\", \"snail\"]";
// expected/p1_simp stdout 1
export const SYNTH_LIST = "instInhabitedList";
// p1_space:4
export const SPACE = "#eval woodlandCritters [1]";
// expected/p1_space stdout 1-7
export const SPACE_ERR = "Function expected at\n  woodlandCritters\nbut this term has type\n  List String\n\nNote: Expected a function because this term is being applied to the argument\n  [1]";
// p1_array:1-6
export const ARRAY = "def northernTrees : Array String :=\n  #[\"sloe\", \"birch\", \"elm\", \"oak\"]\n\n#eval northernTrees.size\n#eval northernTrees[2]\n#eval northernTrees[8]";
// expected/p1_array stdout 1-2
export const ARRAY_OUT = "4\n\"elm\"";
// expected/p1_array stdout 3
export const ARRAY_ERR1 = "failed to prove index is valid, possible solutions:";
// expected/p1_array stdout 8
export const ARRAY_GOAL = "⊢ 8 < northernTrees.size";
// p1_nel:1-3
export const NEL = "structure NonEmptyList (α : Type) : Type where\n  head : α\n  tail : List α";
// p1_nel:5-13
export const IDAHO = "def idahoSpiders : NonEmptyList String := {\n  head := \"Banded Garden Spider\",\n  tail := [\n    \"Long-legged Sac Spider\",\n    \"Wolf Spider\",\n    \"Hobo Spider\",\n    \"Cat-faced Spider\"\n  ]\n}";
// p1_nel:15-18
export const GET_LONG = "def NonEmptyList.get? : NonEmptyList α → Nat → Option α\n  | xs, 0 => some xs.head\n  | {head := _, tail := []}, _ + 1 => none\n  | {head := _, tail := h :: t}, n + 1 => get? {head := h, tail := t} n";
// p1_nel2:15-17
export const GET_SHORT = "def NonEmptyList.get? : NonEmptyList α → Nat → Option α\n  | xs, 0 => some xs.head\n  | xs, n + 1 => xs.tail[n]?";
// p1_nel:20-22
export const GET_CALLS = "#eval idahoSpiders.get? 0\n#eval idahoSpiders.get? 4\n#eval idahoSpiders.get? 5";
// expected/p1_nel stdout 1-3
export const GET_OUT = "some \"Banded Garden Spider\"\nsome \"Cat-faced Spider\"\nnone";
// p1_nel2:19-20
export const INBOUNDS = "abbrev NonEmptyList.inBounds (xs : NonEmptyList α) (i : Nat) : Prop :=\n  i ≤ xs.tail.length";
// p1_nel2:22
export const THM_THREE = "theorem atLeastThreeSpiders : idahoSpiders.inBounds 2 := by decide";
// p1_nel2:24
export const THM_SIX = "theorem notSixSpiders : ¬idahoSpiders.inBounds 5 := by decide";
// p1_nel2:26-30
export const GET = "def NonEmptyList.get (xs : NonEmptyList α)\n    (i : Nat) (ok : xs.inBounds i) : α :=\n  match i with\n  | 0 => xs.head\n  | n + 1 => xs.tail[n]";
// p1_nel2:33
export const GET4 = "#eval idahoSpiders.get 4 (by decide)";
// expected/p1_nel2 stdout 2
export const GET4_OUT = "\"Cat-faced Spider\"";
// part1/check/expected/p1x_simp_term.txt 1-2 (theorem simpEx, #print)
export const SIMP_TERM = "theorem simpEx : ∀ (n : Nat), 0 + n = n :=\nfun n => of_eq_true (Eq.trans (congrFun' (congrArg Eq (Nat.zero_add n)) n) (eq_self n))";
// SIMP_TERM line-wrapped to fit its box (ILLUS)
export const SIMP_TERM_W = "theorem simpEx : ∀ (n : Nat), 0 + n = n :=\nfun n =>\n  of_eq_true\n    (Eq.trans (congrFun' (congrArg Eq (Nat.zero_add n)) n)\n      (eq_self n))";
// drawn rewrite steps for SIMP_EX (ILLUS)
export const SIMP_STEPS = "⊢ 0 + n = n\n⊢ n = n\nTrue";
// the goal of part1/check/cases/p1x_grind, drawn (ILLUS)
export const GRIND_GOAL = "⊢ x + 0 < x + 1";
// drawn fact in the goal panel, from THIRD_OK (ILLUS)
export const OK_FACT = "ok : xs.length > 2";
// goal-splitting sketch (ILLUS)
export const SKETCH_GOALS = "⊢ goal\n⊢ goal 1\n⊢ goal 2";
// instance table rows, a drawing (ILLUS)
export const INHABITED_ROWS = "Inhabited Nat ↦ 0\nInhabited String ↦ \"\"\nInhabited (List α) ↦ []\nInhabited α ↦ from the caller";
// captions of the get? arm pictures (ILLUS)
export const GET_PICS = "some xs.head\nnone\nn + 1  →  n";
// the changed copy of northernTrees, drawn as cells (ILLUS)
export const COPY_ASH = "#[\"sloe\", \"birch\", \"ash\", \"oak\"]";
// the three lookup forms as labels (ILLUS)
export const LOOKUP_FORMS = "xs[i]\nxs[i]?\nxs[i]!";

// Made up or trimmed, tagged on screen.
export const ILLUS: Record<string, string> = {
  SIMP_TERM_W: 'S0202: the printed proof term, line-wrapped to fit, and blurred; tagged "for example"',
  SIMP_STEPS: 'S0202: the goal as simp rewrites it, drawn; tagged "for example"',
  GRIND_GOAL: 'S0202: the goal of the grind example (compiled in part1/check/cases/p1x_grind); tagged "for example"',
  OK_FACT: 'S0402: the fact ok adds to the goal panel, drawn; panel tagged "sketch"',
  SKETCH_GOALS: 'S0201, S0701: goals splitting and emptying, a sketch; tagged "illustration"',
  INHABITED_ROWS: 'S0502: the instance table, a drawing; tagged "illustration"',
  GET_PICS: 'S0602: captions under the arm pictures; spiders tagged "sketch"',
  COPY_ASH: 'S0601: a changed copy, drawn; tagged "illustration"',
  LOOKUP_FORMS: 'S0404: the three lookup forms as labels (xs[i]! appears in THIRD_OPTION)',
};
