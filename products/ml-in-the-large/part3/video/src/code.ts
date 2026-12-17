// Part 3 listings, copied from OUTLINE.md (P3). Decorated listings write each subscript as _{…}:
// _{n1} a name, _{(m1,s1,s2)} a list of bound names, _{unit→s2} a decorated type. plain() strips them.
// One change for today's Standard ML (as OUTLINE Appendix A.2 does for `sharing type code = int`): TranspSig and
// Symbol write `type stack = Stack.stack` and `type value = int`, since 1997 sharing may not name a defined type.
export const plain = (code: string) => code.replace(/_\{[^}]*\}/g, '');

// S0.2: two signature expressions
export const SIG_A = `sig
  type table
  exception Lookup
  val lookup: table * Identifier.sym -> Data.value
  val update: table * Identifier.sym * Data.value -> table
end`;
export const SIG_B = `sig
  type table
  exception Lookup
  val lookup: table * string -> real
  val update: table * string * real -> table
end`;
export const SHARING_LINE = 'sharing SymTbl.Sym = Lex.Sym';

// S1.1 / S2.1: three structures, plain and decorated
export const STACK_D = `structure Stack_{n1} =
struct
  type elt_{int} = int
  datatype stack_{t1} = ST of elt list ref
  val initStack_{t1} = ST(ref [])
end`;
export const USER1_D = `structure StackUser1_{n2} =
struct
  structure Stack1_{n1} = Stack
  ...
end`;
export const USER2_D = `structure StackUser2_{n38} =
struct
  structure Stack2_{n1} = Stack
  ...
  datatype stack_{t23} = ST of elt list ref
end`;

// S3.1: bound and free names
export const STACKSIG_D = `signature StackSig_{(m1,s1,s2)} =
sig_{m1}
  type elt_{s1}
  type stack_{s2}
  val new_{unit→s2} : unit -> stack
end`;
export const TRANSPSIG_D = `signature TranspSig_{(m1,s1)} =
sig_{m1}
  type elt_{s1}
  type stack_{t1} = Stack.stack
  val new_{unit→t1} : unit -> stack
end`;
export const SYMBOL_D = `signature Symbol_{(m1,s1)} =
sig_{m1}
  type symbol_{s1}
  type value_{int} = int
end`;

// S4.1: instances
export const STACKN_D = `structure Stack_{n1} =
struct
  type elt_{int} = int
  datatype stack_{t1} = ST of elt list ref
  fun new_{unit→t1}() = ST(ref [])
end`;
export const STACKSIGA_D = `signature StackSigA_{(m1,s1,s2)} =
sig_{m1}
  type elt_{s1}
  datatype stack_{s2} = ST of elt list ref
  val new_{unit→s2} : unit -> stack
end`;
export const ODDSTR_D = `structure OddStr_{n1} =
struct
  type elt_{int} = int
  val test_{bool} = false
end`;
export const WRONGSIG_D = `signature WrongSig_{(m1,s1)} =
sig_{m1}
  type elt_{s1}
  val test_{s1} : elt
end`;

// S4.2: matching (val depth and the 1 + are the outline's silent corrections)
export const TREE_D = `structure Tree_{n1} =
struct
  datatype 'a tree_{t1} = LEAF of 'a | NODE of 'a tree * 'a tree
  type intTree_{int t1} = int tree
  fun max(a: int, b: int) = if a > b then a else b
  fun depth_{'a t1→int}(LEAF _) = 1
    | depth(NODE(left, right)) = 1 + max(depth left, depth right)
end`;
export const TREESIG_D = `signature TreeSig_{(m1,s1,s2)} =
sig_{m1}
  type 'a tree_{s1}
  type intTree_{s2}
  val depth_{s2→int} : intTree -> int
end`;

// S5.2: two symbol structures
export const SYMSIG = `signature SymSig =
sig
  type sym
  type code = int
  val hash: sym -> int
  val mksym: string -> sym
  val nameof: sym -> string
end`;
export const SYM = `structure Sym : SymSig =
struct
  datatype sym = SYM of string * int
  type code = int
  fun convert(s: string): code = ...
  fun hash(SYM(s, n)) = n
  fun mksym(s) = SYM(s, convert s)
  fun nameof(SYM(s, _)) = s
end`;
export const CONCAT_NEW = '"a" ^ NewSym.mksym "d"';
export const CONCAT_SYM = '"a" ^ Sym.mksym "d"';

// S6: functors
export const STACKFCT = `functor StackFct() =
struct
  datatype stack = ST of int list ref
  val data = ST(ref [])
  ...
end

structure Stack1 = StackFct()
structure Stack2 = StackFct()`;
export const STACKFCT_D = `functor StackFct() =_{(m1,s1)}
struct_{m1}
  datatype stack_{s1} = ST of int list ref
  val data_{s1} = ST(ref [])
  ...
end

structure Stack1_{n7} = StackFct()
structure Stack2_{n8} = StackFct()`;
export const MYPER_D = `structure MyPervasives =
struct_{n1}
  datatype num_{t1} = NUM of int
  ...
end`;
export const STACKFCT2_D = `functor StackFct'() =_{(m2)}
struct_{m2}
  structure MyPer_{n1} = MyPervasives
  type stack_{t1 list ref} = MyPer.num list ref
  val data_{t1 list ref} : stack = ref []
end

structure Stack1'_{n8} = StackFct'()
structure Stack2'_{n9} = StackFct'()`;

// S7: functors with arguments
export const SYMSIG2_D = `signature SymSig_{(m1,s1)} =
sig_{m1}
  eqtype sym_{s1}
end`;
export const SYMDIR1_D = `functor SymDir(Sym: SymSig) =_{(m2,s2)}
struct_{m2}
  datatype dir_{s2} = DIR of Sym.sym -> int
  fun update ...
end`;
export const ACTUAL = `structure Actual = struct type sym = string end
structure Result = SymDir(Actual)`;
export const SYMDIR2_D = `functor SymDir(Sym: SymSig) =_{(m2)}
struct_{m2}
  type dir_{s1→int} = Sym.sym -> int
  fun update ...
end`;
export const FN_DIR = 'fn (d: Result.dir) => d "abc"';
