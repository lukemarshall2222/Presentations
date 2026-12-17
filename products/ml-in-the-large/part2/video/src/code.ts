// The Standard ML shown in Part 2, character for character as in OUTLINE.md (1997-legal: `where type` in place of
// sharing with string; checked by check/snippets.py). Six-line excerpts (S0001) are marked with `...` as the outline does.

export const OTABLE = `
signature OTable =
sig
  type table
  exception Lookup
  val lookup: table * Sym.sym -> Val.value
  val update: table * Sym.sym * Val.value -> table
end`;

export const TTABLE = `
signature TTable =
sig
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup
  val lookup: table * Sym.sym -> Val.value
  val update: table * Sym.sym * Val.value -> table
end`;

export const SYMTBL = `
structure SymTbl =
struct
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup

  fun find(sym, []) = raise Lookup
    | find(sym, (sym', v)::rest) =
        if sym = sym' then v else find(sym, rest)

  fun lookup(TBL map, s) =
    let val n = Sym.hash(s)
        val l = IntMap.apply(map, n)
    in find(s, l)
    end handle IntMap.NotFound => raise Lookup
  ...
end`;

export const SYMTBL_OT = `
structure SymTbl : OTable =
struct
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup
  fun find ...
  fun lookup ...
  ...
end`;

export const VIEWS = `
structure SymTbl : TTable =
struct
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup
  fun find ...
  fun lookup ...
  ...
end

structure SmallTbl : OTable = SymTbl`;

export const SYMTBLFCT = `
functor SymTblFct(
    structure IntMap: IntMapSig
    structure Val: ValSig
    structure Sym: SymSig):
  sig
    type table
    exception Lookup
    val lookup: table * Sym.sym -> Val.value
    val update: table * Sym.sym * Val.value -> table
  end =
struct
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup
  fun find ...
  fun lookup ...
  ...
end`;

export const INTMAPSIG = `
signature IntMapSig =
sig
  type 'a map
  exception NotFound
  val empty: 'a map
  val apply: 'a map * int -> 'a
  val update: 'a map * int * 'a -> 'a map
end`;
export const VALSIG = `signature ValSig = sig type value end`;
export const SYMSIG = `
signature SymSig =
sig
  eqtype sym
  val hash: sym -> int
end`;
export const UPDATE = `
(* in the body of SymTblFct: *)
val empty = TBL IntMap.empty
fun update(TBL map, s, v) =
  let val n = Sym.hash s
      val l = IntMap.apply(map, n) handle IntMap.NotFound => []
  in TBL(IntMap.update(map, n, (s, v)::l))
  end`;

export const MYTBL = `
structure MyTbl =
  SymTblFct(structure IntMap = FastIntMap
            structure Val = Data
            structure Sym = Identifier)`;
export const MYTBL_SIG = `
sig
  type table
  exception Lookup
  val lookup: table * Identifier.sym -> Data.value
  val update: table * Identifier.sym * Data.value -> table
end`;

export const SYMTBLSIG = `
signature SymTblSig =
sig
  structure Val: ValSig
  structure Sym: SymSig
  type table
  val lookup: table * Sym.sym -> Val.value
  val update: table * Sym.sym * Val.value -> table
end`;
export const SYMTBLFCT2 = `
functor SymTblFct(
    structure IntMap: IntMapSig
    structure Val: ValSig
    structure Sym: SymSig): SymTblSig =
struct
  structure Val = Val
  structure Sym = Sym
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  ...
end`;

export const LEXSIG = `
signature LexSig =
sig
  structure Sym: SymSig
  val getsym: unit -> Sym.sym
end`;
export const PARSE1 = `
functor ParseFct(
    structure SymTbl: SymTblSig
    structure Lex: LexSig) =
struct
  ...
    let val next = Lex.getsym()
    in SymTbl.update(table, next, "declared")
    end
  ...
end`;
export const PARSE2 = `
functor ParseFct(
    structure SymTbl: SymTblSig
                      where type Val.value = string
    structure Lex: LexSig
    sharing SymTbl.Sym = Lex.Sym) =
struct
  ...
    let val next = Lex.getsym()
    in SymTbl.update(table, next, "declared")
    end
  ...
end`;

export const BUILD = `
structure Val = ValFct()
structure Sym = SymFct()
structure TTable =
  SymTblFct(structure IntMap = IntMapFct()
            structure Val = Val
            structure Sym = Sym)
structure Lex = LexFct(Sym)
structure Parser =
  ParseFct(structure SymTbl = TTable
           structure Lex = Lex)`;
export const BROKEN = `
structure Val = ValFct()
structure TTable =
  SymTblFct(structure IntMap = IntMapFct()
            structure Val = Val
            structure Sym = SymFct())
structure Lex = LexFct(SymFct())
structure Parser =
  ParseFct(structure SymTbl = TTable
           structure Lex = Lex)`;

export const USES = `
use "symb.sig";
use "val.sig";
use "symtbl.sig";
use "lex.sig";
use "parse.sig";

functor ParseFct(
    structure SymTbl: SymTblSig where type Val.value = string
    structure Lex: LexSig
    sharing SymTbl.Sym = Lex.Sym): ParseSig =
struct
  ...
end`;

export const SMALLBIG = `
signature SmallTbl = sig ... end

signature BigTbl =
sig
  include SmallTbl
  datatype DebugInfo = ...
  val printInfo: unit -> unit
end`;

export const BAD1 = `
structure Parser =
struct
  structure Lex = Lex
  structure MyPervasives = MyPervasives
  structure ErrorReports = ErrorReports
  structure PrintFcns = PrintFcns
  structure Table = Table
  structure BigTable = BigTable
  structure Aux = Aux

  fun f(...) = ... Table.lookup ...
end`;
export const BAD2 = `
structure Parser =
struct
  structure Lex = Lex
  open MyPervasives ErrorReports PrintFcns
       Table BigTable Aux
  fun f(...) = ... lookup ...
end`;

export const lines = (s: string) => s.replace(/^\n/, '').split('\n');
