// Every listing, message and output on screen, copied from ../../check (Lean 4.36.0-rc2): cases/<name>/main.lean and
// expected/<name>.txt. Messages are shown as the editor shows them (no file position or error code) and cropped to the two
// lines discussed ("output trimmed" on screen). Text that isn't in those files is listed in ILLUS with the reason, and
// tagged on screen.

// ---------------------------------------------------------------- Pos (p2_pos, p2_pos_ops)
// check/cases/p2_pos/main.lean:1-3
export const POS_DECL = `inductive Pos : Type where
  | one : Pos
  | succ : Pos → Pos`;
// check/cases/p2_pos/main.lean:5
export const SEVEN_BAD = `def seven : Pos := 7`;
// check/expected/p2_pos.txt (first two lines of the message)
export const MSG_OFNAT7 = ['failed to synthesize instance of type class', '  OfNat Pos 7'];
// check/cases/p2_pos_ops/main.lean:5-10
export const SEVEN_OPS = `def seven : Pos :=
  Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ Pos.one)))))

def fourteen : Pos := seven + seven

def fortyNine : Pos := seven * seven`;
// check/expected/p2_pos_ops.txt (first two lines of each message)
export const MSG_HADD = ['failed to synthesize instance of type class', '  HAdd Pos Pos ?m.3'];
export const MSG_HMUL = ['failed to synthesize instance of type class', '  HMul Pos Pos ?m.3'];

// ---------------------------------------------------------------- Plus (p2_plus)
// check/cases/p2_plus/main.lean:8-9
export const PLUS_CLASS = `class Plus (α : Type) where
  plus : α → α → α`;
// check/cases/p2_plus/main.lean:11
export const CHECK_PLUS = `#check (Plus)`;
// check/expected/p2_plus.txt
export const PLUS_TYPE = `Plus : Type → Type`;
// OUTLINE.md S2.2 (the lines of check/cases/p2_plus/main.lean:13-29 the scene shows)
export const PLUS_INSTANCES = `instance : Plus Nat where
  plus := Nat.add

open Plus (plus)

#eval plus 5 3

def Pos.plus : Pos → Pos → Pos
  | Pos.one, k => Pos.succ k
  | Pos.succ n, k => Pos.succ (n.plus k)

instance : Plus Pos where
  plus := Pos.plus

def fourteen : Pos := plus seven seven`;
// check/expected/p2_plus.txt
export const EIGHT = `8`;
// check/cases/p2_plus/main.lean:31
export const PLUS_FLOAT = `#eval plus 5.2 917.25861`;
// check/expected/p2_plus.txt (first two lines of the message)
export const MSG_PLUS_FLOAT = ['failed to synthesize instance of type class', '  Plus Float'];

// ---------------------------------------------------------------- Add (p2_add, p2_close)
// check/cases/p2_add/main.lean:12-15
export const ADD_POS = `instance : Add Pos where
  add := Pos.plus

def fourteen : Pos := seven + seven`;
// check/expected/p2_close.txt
export const INST_HADD = `@instHAdd : {α : Type u_1} → [Add α] → HAdd α α α`;

// ---------------------------------------------------------------- ToString (p2_tostring)
// check/cases/p2_tostring/main.lean:8-17
export const POS_TO_STRING = `def posToString (atTop : Bool) (p : Pos) : String :=
  let paren s := if atTop then s else "(" ++ s ++ ")"
  match p with
  | Pos.one => "Pos.one"
  | Pos.succ n => paren s!"Pos.succ {posToString false n}"

instance : ToString Pos where
  toString := posToString true

#eval s!"There are {seven}"`;
// check/expected/p2_tostring.txt
export const THERE_ARE_LONG = `"There are Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ Pos.one)))))"`;
// check/cases/p2_tostring/main.lean:19-27
export const TO_NAT = `def Pos.toNat : Pos → Nat
  | Pos.one => 1
  | Pos.succ n => n.toNat + 1

instance : ToString Pos where
  toString x := toString (x.toNat)

#eval s!"There are {seven}"
#eval seven`;
// check/expected/p2_tostring.txt
export const THERE_ARE_7 = `"There are 7"`;
export const SEVEN_OUT = `7`;

// ---------------------------------------------------------------- Mul (p2_mul)
// check/cases/p2_mul/main.lean:22-31
export const MUL_POS = `def Pos.mul : Pos → Pos → Pos
  | Pos.one, k => k
  | Pos.succ n, k => n.mul k + k

instance : Mul Pos where
  mul := Pos.mul

#eval [seven * Pos.one,
       seven * seven,
       Pos.succ Pos.one * seven]`;
// check/expected/p2_mul.txt
export const MUL_OUT = `[7, 49, 14]`;

// ---------------------------------------------------------------- Zero, One, OfNat (OUTLINE S4.1, S4.2; p2_one)
// OUTLINE.md S4.1 (the library's Zero and One, as the source shows them; the instance is check/cases/p2_one/main.lean:15-18)
export const ZERO_ONE = `class Zero (α : Type) where
  zero : α

class One (α : Type) where
  one : α

instance : One Pos where
  one := Pos.one

#eval (1 : Pos)`;
// check/expected/p2_one.txt
export const ONE_OUT = `1`;
// OUTLINE.md S4.2 (the source's simplified OfNat)
export const OFNAT_CLASS = `class OfNat (α : Type) (_ : Nat) where
  ofNat : α`;

// ---------------------------------------------------------------- LT4 (p2_lt4)
// check/cases/p2_lt4/main.lean:1-5
export const LT4_DECL = `inductive LT4 where
  | zero
  | one
  | two
  | three`;
// check/cases/p2_lt4/main.lean:7-17
export const LT4_INSTANCES = `instance : OfNat LT4 0 where
  ofNat := LT4.zero

instance : OfNat LT4 1 where
  ofNat := LT4.one

instance : OfNat LT4 2 where
  ofNat := LT4.two

instance : OfNat LT4 3 where
  ofNat := LT4.three`;
// check/cases/p2_lt4/main.lean:19-21
export const LT4_EVALS = `#eval (3 : LT4)
#eval (0 : LT4)
#eval (4 : LT4)`;
// check/expected/p2_lt4.txt
export const LT4_THREE = `LT4.three`;
export const LT4_ZERO = `LT4.zero`;
export const MSG_LT4 = ['failed to synthesize instance of type class', '  OfNat LT4 4'];

// ---------------------------------------------------------------- OfNat Pos (n + 1) (p2_ofnat_pos)
// check/cases/p2_ofnat_pos/main.lean:15-22
export const OFNAT_POS = `instance : OfNat Pos (n + 1) where
  ofNat :=
    let rec natPlusOne : Nat → Pos
      | 0 => Pos.one
      | k + 1 => Pos.succ (natPlusOne k)
    natPlusOne n

def eight : Pos := 8`;
// check/cases/p2_ofnat_pos/main.lean:26
export const ZERO_BAD = `def zero : Pos := 0`;
// check/expected/p2_ofnat_pos.txt (first two lines of the message)
export const MSG_OFNAT0 = ['failed to synthesize instance of type class', '  OfNat Pos 0'];

// ---------------------------------------------------------------- polymorphism (p2_println, p2_sum, p2_ppoint)
// check/cases/p2_println/main.lean:1-2
export const CHECK_PRINTLN = `#check (IO.println)
#check @IO.println`;
// check/expected/p2_println.txt
export const PRINTLN_TYPE = `IO.println : ?m.1 → IO Unit`;
export const PRINTLN_FULL = `@IO.println : {α : Type u_1} → [ToString α] → α → IO Unit`;
export const ADD_ADD = `@Add.add : {α : Type u_1} → [self : Add α] → α → α → α`;
export const OFNAT_OFNAT = `@OfNat.ofNat : {α : Type u_1} → (x : Nat) → [self : OfNat α x] → α`;
// check/cases/p2_sum/main.lean:22-32
export const SUM = `def List.sumOfContents [Add α] [Zero α] : List α → α
  | [] => 0
  | x :: xs => x + xs.sumOfContents

def fourNats : List Nat := [1, 2, 3, 4]

#eval fourNats.sumOfContents

def fourPos : List Pos := [1, 2, 3, 4]

#eval fourPos.sumOfContents`;
// check/expected/p2_sum.txt
export const SUM_OUT = `10`;
export const MSG_ZERO_POS = ['failed to synthesize instance of type class', '  Zero Pos'];
// check/cases/p2_ppoint/main.lean:1-6
export const PPOINT = `structure PPoint (α : Type) where
  x : α
  y : α

instance [Add α] : Add (PPoint α) where
  add p1 p2 := { x := p1.x + p2.x, y := p1.y + p2.y }`;
// check/cases/p2_ppoint/main.lean:8
export const PPOINT_SUM = `#eval ({ x := 1, y := 2 } : PPoint Nat) + { x := 30, y := 40 }`;
// check/expected/p2_ppoint.txt
export const PPOINT_OUT = `{ x := 31, y := 42 }`;

// ---------------------------------------------------------------- the two search traces (p2_search_trace), read by world.tsx
// check/expected/p2_search_trace.txt (the Add (PPoint Nat) search)
export const TRACE_ADD = `[Meta.synthInstance] ✅️ Add (PPoint Nat)
  [Meta.synthInstance] ✅️ new goal Add (PPoint Nat)
    [Meta.synthInstance.instances] #[@Lean.Grind.AddCommMonoid.toAdd, @Lean.Grind.Semiring.toAdd, @instAddPPoint]
  [Meta.synthInstance.apply] ✅️ apply @instAddPPoint to Add (PPoint Nat)
    [Meta.synthInstance.tryResolve] ✅️ Add (PPoint Nat) ≟ Add (PPoint Nat)
    [Meta.synthInstance] ✅️ new goal Add Nat
      [Meta.synthInstance.instances] #[@Lean.Grind.AddCommMonoid.toAdd, @Lean.Grind.Semiring.toAdd, instAddNat]
  [Meta.synthInstance.apply] ✅️ apply instAddNat to Add Nat
    [Meta.synthInstance.tryResolve] ✅️ Add Nat ≟ Add Nat
    [Meta.synthInstance.answer] ✅️ Add Nat
  [Meta.synthInstance.resume] ✅️ propagating Add Nat to subgoal Add Nat of Add (PPoint Nat)
    [Meta.synthInstance.resume] size: 1
    [Meta.synthInstance.answer] ✅️ Add (PPoint Nat)
  [Meta.synthInstance] result instAddPPoint`;
// check/expected/p2_search_trace.txt (the Zero Pos search)
export const TRACE_ZERO = `[Meta.synthInstance] ❌️ Zero Pos
  [Meta.synthInstance] ✅️ new goal Zero Pos
    [Meta.synthInstance.instances] #[@Lean.Grind.AddCommMonoid.toZero, @Zero.ofOfNat0]
  [Meta.synthInstance.apply] ✅️ apply @Zero.ofOfNat0 to Zero Pos
    [Meta.synthInstance.tryResolve] ✅️ Zero Pos ≟ Zero Pos
    [Meta.synthInstance] ✅️ new goal OfNat Pos 0
      [Meta.synthInstance.instances] #[@Lean.Grind.Semiring.ofNat, @Zero.toOfNat0, @instOfNatPosHAddNatOfNat]
  [Meta.synthInstance.apply] ❌️ apply @instOfNatPosHAddNatOfNat to OfNat Pos 0
    [Meta.synthInstance.tryResolve] ❌️ OfNat Pos 0 ≟ OfNat Pos (?m.6 + 1)
  [Meta.synthInstance.apply] ✅️ apply @Zero.toOfNat0 to OfNat Pos 0
    [Meta.synthInstance.tryResolve] ✅️ OfNat Pos 0 ≟ OfNat Pos 0
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.Semiring.ofNat to OfNat Pos 0
    [Meta.synthInstance.tryResolve] ✅️ OfNat Pos 0 ≟ OfNat Pos 0
    [Meta.synthInstance] ✅️ new goal Lean.Grind.Semiring Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.Ring.toSemiring, @Lean.Grind.CommSemiring.toSemiring]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.CommSemiring.toSemiring to Lean.Grind.Semiring Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.Semiring Pos ≟ Lean.Grind.Semiring Pos
    [Meta.synthInstance] ✅️ new goal Lean.Grind.CommSemiring Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.CommRing.toCommSemiring]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.CommRing.toCommSemiring to Lean.Grind.CommSemiring Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.CommSemiring Pos ≟ Lean.Grind.CommSemiring Pos
    [Meta.synthInstance] ✅️ new goal Lean.Grind.CommRing Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.Field.toCommRing]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.Field.toCommRing to Lean.Grind.CommRing Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.CommRing Pos ≟ Lean.Grind.CommRing Pos
    [Meta.synthInstance] ✅️ no instances for Lean.Grind.Field Pos
      [Meta.synthInstance.instances] #[]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.Ring.toSemiring to Lean.Grind.Semiring Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.Semiring Pos ≟ Lean.Grind.Semiring Pos
    [Meta.synthInstance] ✅️ new goal Lean.Grind.Ring Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.CommRing.toRing]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.CommRing.toRing to Lean.Grind.Ring Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.Ring Pos ≟ Lean.Grind.Ring Pos
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.AddCommMonoid.toZero to Zero Pos
    [Meta.synthInstance.tryResolve] ✅️ Zero Pos ≟ Zero Pos
    [Meta.synthInstance] ✅️ new goal Lean.Grind.AddCommMonoid Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.AddCommGroup.toAddCommMonoid, @Lean.Grind.NatModule.toAddCommMonoid]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.NatModule.toAddCommMonoid to Lean.Grind.AddCommMonoid Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.AddCommMonoid Pos ≟ Lean.Grind.AddCommMonoid Pos
    [Meta.synthInstance] ✅️ new goal Lean.Grind.NatModule Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.IntModule.toNatModule, @Lean.Grind.Semiring.toNatModule]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.Semiring.toNatModule to Lean.Grind.NatModule Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.NatModule Pos ≟ Lean.Grind.NatModule Pos
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.IntModule.toNatModule to Lean.Grind.NatModule Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.NatModule Pos ≟ Lean.Grind.NatModule Pos
    [Meta.synthInstance] ✅️ new goal Lean.Grind.IntModule Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.Ring.toIntModule]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.Ring.toIntModule to Lean.Grind.IntModule Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.IntModule Pos ≟ Lean.Grind.IntModule Pos
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.AddCommGroup.toAddCommMonoid to Lean.Grind.AddCommMonoid Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.AddCommMonoid Pos ≟ Lean.Grind.AddCommMonoid Pos
    [Meta.synthInstance] ✅️ new goal Lean.Grind.AddCommGroup Pos
      [Meta.synthInstance.instances] #[@Lean.Grind.IntModule.toAddCommGroup, @Lean.Grind.Ring.toAddCommGroup]
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.Ring.toAddCommGroup to Lean.Grind.AddCommGroup Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.AddCommGroup Pos ≟ Lean.Grind.AddCommGroup Pos
  [Meta.synthInstance.apply] ✅️ apply @Lean.Grind.IntModule.toAddCommGroup to Lean.Grind.AddCommGroup Pos
    [Meta.synthInstance.tryResolve] ✅️ Lean.Grind.AddCommGroup Pos ≟ Lean.Grind.AddCommGroup Pos
  [Meta.synthInstance] result <not-available>`;

// ---------------------------------------------------------------- close (p2_close, for example)
// check/cases/p2_close/main.lean:34-35
export const CLOSE_EVALS = `#eval (7 : Pos) + 7
#eval (8 : Pos) * 2`;
// check/expected/p2_close.txt
export const CLOSE_14 = `14`;
export const CLOSE_16 = `16`;

// ---------------------------------------------------------------- drawn, not compiled
export const SK_PLUS = ['int a + int b', 'double a + double b', 'BigNumber a + BigNumber b'];
export const SK_SIZE = ['size(String s)', 'size(byte[] b)', 'size(File f)'];
export const SK_ASSERT = `assert n != 0`;
export const SK_POSITION = `Main.java:1:1: error`;
export const UNIF_CALL = `IO.println 5`;
export const PLUS_STRUCT = `structure Plus (α : Type) where
  plus : α → α → α`;
export const PLUS_NAT_VALUE = `{ plus := Nat.add }`;
export const ILLUS: Record<string, string> = {
  SK_PLUS: 'other-language sketch (S0001), grey, tagged sketch',
  SK_SIZE: 'other-language sketch (S0001), grey, tagged sketch',
  SK_ASSERT: 'other-language sketch (S0101), tagged sketch',
  SK_POSITION: 'a compiler message position, sketch (S0101)',
  UNIF_CALL: 'a call drawn to show unification (S0503), tagged for example',
  PLUS_STRUCT: 'the structure a class declaration makes, drawn (S0503), tagged behind the scenes',
  PLUS_NAT_VALUE: 'the instance as a structure value, drawn (S0503), tagged behind the scenes',
};
