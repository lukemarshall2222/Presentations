// Every listing, message and output on screen, copied from ../../check/cases and ../../check/expected (Lean 4.36.0-rc2),
// or from OUTLINE.md's own code blocks where they are the source's simplified form.
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.

// ---- S0001, S0102, S0602: p3_hadd
export const HADD_EVALS = `#eval (3 : Pos) + (5 : Nat)
#eval (3 : Nat) + (5 : Pos)`;
export const HADD_EVAL1 = `#eval (3 : Pos) + (5 : Nat)`;
export const HADD_OUT = `8
8`;
// ---- S0101: p3_hadd lines 19-25
export const ADD_FNS = `def addNatPos : Nat → Pos → Pos
  | 0, p => p
  | n + 1, p => Pos.succ (addNatPos n p)

def addPosNat : Pos → Nat → Pos
  | p, 0 => p
  | p, n + 1 => Pos.succ (addPosNat p n)`;
// ---- S0102: p3_hadd lines 27-31
export const HADD_INSTS = `instance : HAdd Nat Pos Pos where
  hAdd := addNatPos

instance : HAdd Pos Nat Pos where
  hAdd := addPosNat`;
// ---- S0201: p3_hplus_stuck
export const HPLUS_CLASS = `class HPlus (α : Type) (β : Type) (γ : Type) where
  hPlus : α → β → γ`;
export const HPLUS_INSTS = `instance : HPlus Nat Pos Pos where
  hPlus := addNatPos

instance : HPlus Pos Nat Pos where
  hPlus := addPosNat`;
export const HPLUS_CALL = `#eval toString (HPlus.hPlus (3 : Pos) (5 : Nat))`;
export const STUCK_MSG = [
  'typeclass instance problem is stuck',
  '  HPlus Pos Nat ?m.6',
  '',
  'Note: Lean will not try to resolve this typeclass instance problem because the third type argument to `HPlus` is a metavariable.',
];
export const STUCK_LINE = `HPlus Pos Nat ?m.6`;
// ---- S0202: p3_hplus_stuck
export const HPLUS_ANNOT = `#eval (HPlus.hPlus (3 : Pos) (5 : Nat) : Pos)`;
export const OUT_8 = `8`;
// ---- S0203: p3_hplus_out
export const HPLUS_OUT_CLASS = `class HPlus (α : Type) (β : Type) (γ : outParam Type) where
  hPlus : α → β → γ`;
export const HPLUS_OUT_CALL = `#eval HPlus.hPlus (3 : Pos) (5 : Nat)`;
export const HPLUS_OUT_CHECK = `#check HPlus.hPlus (3 : Pos) (5 : Nat)`;
export const HPLUS_OUT_REPLY = `HPlus.hPlus 3 5 : Pos`;
// ---- S0302: p3_default
export const DEFAULT_INST = `instance [Add α] : HPlus α α α where
  hPlus := Add.add`;
export const DEFAULT_CALLS = `#eval HPlus.hPlus (3 : Nat) (5 : Nat)
#check HPlus.hPlus (5 : Nat) (3 : Nat)
#check HPlus.hPlus (5 : Nat)`;
export const DEFAULT_REPLIES = `8
HPlus.hPlus 5 3 : Nat
HPlus.hPlus 5 : ?m.2 → ?m.3`;
// ---- S0303: p3_default2
export const DEFAULT2_INST = `@[default_instance]
instance [Add α] : HPlus α α α where
  hPlus := Add.add`;
export const DEFAULT2_CHECK = `#check HPlus.hPlus (5 : Nat)`;
export const DEFAULT2_REPLY = `HPlus.hPlus 5 : Nat → Nat`;
// ---- S0304, S0305: p3_literal_default
export const FUN5 = `#check fun x => x + 5`;
export const FUN5_REPLY = `fun x => x + 5 : Nat → Nat`;
export const CHECK5 = `#check 5`;
export const CHECK5_REPLY = `5 : Nat`;
export const CHECK5INT = `#check (5 : Int)`;
export const CHECK5INT_REPLY = `5 : Int`;
export const BITAND = `#eval (12 : UInt8) &&& 10`;
// ---- S0401: the source's simplified class, from OUTLINE.md (the library's is in p3_getelem_class; Appendix A.7)
export const GETELEM_CLASS = `class GetElem
    (coll : Type)
    (idx : Type)
    (item : outParam Type)
    (inBounds : outParam (coll → idx → Prop)) where
  getElem : (c : coll) → (i : idx) → inBounds c i → item`;
// ---- S0402: p3_getelem
export const GETELEM_NEL = `instance : GetElem (NonEmptyList α) Nat α NonEmptyList.inBounds where
  getElem := NonEmptyList.get`;
export const NEL_EVALS = `#eval idahoSpiders[0]
#eval idahoSpiders[2]
#eval idahoSpiders[9]`;
export const NEL_R0 = `"Banded Garden Spider"`;
export const NEL_R2 = `"Wolf Spider"`;
export const NEL_GOAL = `⊢ idahoSpiders.inBounds 9`;
export const NEL_ERR1 = `failed to prove index is valid, possible solutions:`;
// ---- S0403: p3_getelem_pos
export const GETELEM_POS = `instance : GetElem (List α) Pos α
    (fun list n => list.length > n.toNat) where
  getElem (xs : List α) (i : Pos) ok := xs[i.toNat]`;
export const CRITTERS_DEF = `def woodlandCritters : List String :=
  ["hedgehog", "deer", "snail"]`;
export const CRIT_EVAL1 = `#eval woodlandCritters[(1 : Pos)]`;
export const CRIT_EVALS = `#eval woodlandCritters[(1 : Pos)]
#eval woodlandCritters[(2 : Pos)]
#eval woodlandCritters[(3 : Pos)]`;
export const CRIT_R1 = `"deer"`;
export const CRIT_R2 = `"snail"`;
export const CRIT_GOAL = `⊢ woodlandCritters.length > Pos.toNat 3`;
// ---- S0404: p3_getelem_bool
export const GETELEM_BOOL = `instance : GetElem (PPoint α) Bool α (fun _ _ => True) where
  getElem (p : PPoint α) (i : Bool) _ :=
    if not i then p.x else p.y`;
export const BOOL_P = `def p : PPoint Nat := { x := 3, y := 5 }`;
export const BOOL_EVALS = `#eval p[false]
#eval p[true]`;
export const BOOL_OUT = `3
5`;
// ---- S0501, S0502, S0503: p3_eq
export const EQ_EVALS = `#eval "Octopus" == "Cuttlefish"
#eval "Octopodes" == "Octo".append "podes"
#eval (fun (x : Nat) => 1 + x) == (Nat.succ ·)`;
export const EQ_FALSE = `false`;
export const EQ_TRUE = `true`;
export const BEQ_MSG = ['failed to synthesize instance of type class', '  BEq (Nat → Nat)'];
export const FUN_EQ_CHECK = `#check (fun (x : Nat) => 1 + x) = (Nat.succ ·)`;
export const FUN_EQ_REPLY = `(fun x => 1 + x) = fun x => x.succ : Prop`;
export const SAMEFUN = `theorem sameFun : (fun (x : Nat) => 1 + x) = (Nat.succ ·) :=
  funext fun x => Nat.add_comm 1 x`;
export const CHECK24 = `#check 2 < 4`;
export const CHECK24_REPLY = `2 < 4 : Prop`;
export const IF24 = `#eval if 2 < 4 then 1 else 2`;
export const OUT_1 = `1`;
export const IF_FUN = `#eval if (fun (x : Nat) => 1 + x) = (Nat.succ ·) then "yes" else "no"`;
export const DEC_FUN_MSG = ['failed to synthesize instance of type class', '  Decidable ((fun x => 1 + x) = fun x => x.succ)'];
// ---- S0504: p3_ord
export const LTLE_POS = `instance : LT Pos where
  lt x y := LT.lt x.toNat y.toNat

instance : LE Pos where
  le x y := LE.le x.toNat y.toNat`;
export const IF_POS = `#eval if (3 : Pos) < 5 then "less" else "not less"`;
export const DEC35_MSG = ['failed to synthesize instance of type class', '  Decidable (3 < 5)'];
// ---- S0505: p3_ord2, p3_ord_mismatch
export const DEC_INSTS = `instance {x : Pos} {y : Pos} : Decidable (x < y) :=
  (inferInstance : Decidable (x.toNat < y.toNat))

instance {x : Pos} {y : Pos} : Decidable (x ≤ y) :=
  (inferInstance : Decidable (x.toNat ≤ y.toNat))`;
export const IF_POS_LE = `#eval if (5 : Pos) ≤ 3 then "at most" else "more"`;
export const LESS_MORE = `"less"
"more"`;
export const DEC_BAD = `instance {x : Pos} {y : Pos} : Decidable (x ≤ y) :=
  (inferInstance : Decidable (x.toNat < y.toNat))`;
export const MISMATCH_MSG = ['Type mismatch', '  inferInstance', 'has type', '  Decidable (x.toNat < y.toNat)', 'but is expected to have type', '  Decidable (x ≤ y)'];
// ---- S0506: OUTLINE.md (Ordering, as the source shows it) and p3_ord2
export const ORDERING = `inductive Ordering where
  | lt
  | eq
  | gt`;
export const POS_COMP = `def Pos.comp : Pos → Pos → Ordering
  | Pos.one, Pos.one => Ordering.eq
  | Pos.one, Pos.succ _ => Ordering.lt
  | Pos.succ _, Pos.one => Ordering.gt
  | Pos.succ n, Pos.succ k => comp n k`;
export const ORD_INST = `instance : Ord Pos where
  compare := Pos.comp`;
export const COMPARES = `#eval compare (3 : Pos) 5
#eval compare (7 : Pos) 7
#eval compare (9 : Pos) 2`;
export const ORD_OUT = `Ordering.lt
Ordering.eq
Ordering.gt`;

export const ILLUS: Record<string, string> = {
  STUCK_MSG: 'p3_hplus_stuck: file position dropped (as the editor shows it), the Note cut after its first sentence and the Hint left out: tagged "output trimmed"',
  ADD_METHOD: "Add's method type, written out (the source's prose): tagged \"for example\"",
};
export const ADD_METHOD = `add : α → α → α`;
