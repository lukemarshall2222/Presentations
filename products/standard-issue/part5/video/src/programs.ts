// The Standard ML programs Part 5 runs. Phrases are separated by ';;' (each is one top-level phrase).
// The scenes and check/engine-test.ts both run these, so every reply on screen comes from the engine.
export const PROGRAMS = {
  sig1: `signature SIG = sig type t val x : t -> t end`,
  abstype: `abstype 'a set = set of 'a list
with
  val empty_set = set([])
  fun union(set(l1), set(l2)) = set(l1@l2)
end;`,
  setAbs: `signature SET = sig
  type 'a set
  val empty_set : 'a set
  val union : 'a set * 'a set -> 'a set
end;;
structure Set :> SET = struct
  datatype 'a set = set of 'a list
  val empty_set = set []
  fun union(set l1, set l2) = set(l1 @ l2)
end`,
  complex: `signature COMPLEX = sig
  type complex
  exception Divide
  val rectangular : {real : real, imag : real} -> complex
  val plus : complex * complex -> complex
  val minus : complex * complex -> complex
  val times : complex * complex -> complex
  val divide : complex * complex -> complex
  val eq : complex * complex -> bool
  val real_part : complex -> real
  val imag_part : complex -> real
end;;
structure Rect :> COMPLEX = struct
  datatype complex = rect of real * real
  exception Divide
  fun rectangular {real = r, imag = i} = rect(r, i)
  fun plus(rect(a, b), rect(c, d)) = rect(a + c, b + d)
  fun minus(rect(a, b), rect(c, d)) = rect(a - c, b - d)
  fun times(rect(a, b), rect(c, d)) = rect(a*c - b*d, a*d + b*c)
  fun divide(rect(a, b), rect(c, d)) =
    let val n = c*c + d*d
    in if n <= 0.0 then raise Divide else rect((a*c + b*d) / n, (b*c - a*d) / n) end
  fun eq(rect(a, b), rect(c, d)) = not (a < c orelse c < a orelse b < d orelse d < b)
  fun real_part(rect(a, _)) = a
  fun imag_part(rect(_, b)) = b
end`,
  functors: `signature SIG = sig type t val eq : t * t -> bool end;;
functor F(P : SIG) : SIG = struct
  type t = P.t * P.t
  fun eq((x,y),(u,v)) = P.eq(x,u) andalso P.eq(y,v)
end;;
structure S : SIG = struct type t = int val eq : t*t->bool = op = end;;
structure SS : SIG = F(S);;
structure T : SIG = struct
  type t = string * int
  val eq : t * t -> bool = op =
  fun f(x:t) = (x,x)
end;;
structure TT : SIG = F(T);;
functor G(P : SIG) : SIG = F(F(P));;
functor I(P : SIG) : SIG = P;;
structure GS = G(S);;
structure S2 = struct type t = int val eq = op = fun f(x) = x end;;
structure IS = I(S2)`,
  sets: `signature ORD = sig
  type elem
  val eq : elem * elem -> bool
  val lt : elem * elem -> bool
end;;
signature SET = sig
  type set
  structure O : ORD
  val emptyset : set
  val singleton : O.elem -> set
  val member : O.elem * set -> bool
  val union : set * set -> set
  val intersect : set * set -> set
end;;
functor Set(O : ORD) : SET = struct
  datatype set = set of O.elem list
  structure O = O
  val emptyset = set []
  fun singleton(e) = set [e]
  fun member(e, set l) =
    let fun find [] = false
          | find (h::t) = if O.eq(e, h) then true else if O.lt(e, h) then false else find t
    in find l end
  fun union(set l, set l') =
    let fun merge([], l) = l
          | merge(l, []) = l
          | merge(l1 as h1::t1, l2 as h2::t2) =
              if O.eq(h1, h2) then h1 :: merge(t1, t2)
              else if O.lt(h1, h2) then h1 :: merge(t1, l2) else h2 :: merge(l1, t2)
    in set(merge(l, l')) end
  fun intersect(set l, set l') =
    let fun inter([], _) = []
          | inter(_, []) = []
          | inter(l1 as h1::t1, l2 as h2::t2) =
              if O.eq(h1, h2) then h1 :: inter(t1, t2)
              else if O.lt(h1, h2) then inter(t1, l2) else inter(l1, t2)
    in set(inter(l, l')) end
end;;
structure IntSet = Set(struct type elem = int fun eq(a, b) = a = b fun lt(a, b) = a < b end);;
val a = IntSet.union(IntSet.singleton 1, IntSet.union(IntSet.singleton 3, IntSet.singleton 5));;
val b = IntSet.union(IntSet.singleton 4, IntSet.union(IntSet.singleton 2, IntSet.singleton 3))`,
  parserSigs: `signature SYMBOL = sig
  type symbol
  val mksymbol : string -> symbol
  val eqsymbol : symbol * symbol -> bool
end;;
signature ABSTSYNTAX = sig
  structure Symbol : SYMBOL
  type term
  val idname : term -> Symbol.symbol
end;;
signature SYMBOLTABLE = sig
  structure Symbol : SYMBOL
  type entry
  type table
  val mktable : unit -> table
  val lookup : Symbol.symbol * table -> entry
end;;
signature PARSER = sig
  structure AbstSyntax : ABSTSYNTAX
  structure SymbolTable : SYMBOLTABLE
  val symtable : SymbolTable.table
  val parse : string -> AbstSyntax.term
end`,
  parserFuns: `functor SymbolFun() : SYMBOL = struct
  datatype symbol = Symbol of string
  fun mksymbol(s) = Symbol s
  fun eqsymbol(a, b) = a = b
end;;
functor AbstSyntaxFun(Symbol : SYMBOL) : ABSTSYNTAX = struct
  structure Symbol = Symbol
  datatype term = Id of Symbol.symbol
  fun idname(Id s) = s
end;;
functor SymbolTableFun(Symbol : SYMBOL) : SYMBOLTABLE = struct
  structure Symbol = Symbol
  type entry = int
  type table = (Symbol.symbol * int) list ref
  fun mktable() = ref []
  fun lookup(s, t) =
    let fun find [] = 0
          | find ((s', e)::rest) = if Symbol.eqsymbol(s, s') then e else find rest
    in find (!t) end
end`,
  // PARSER_PIECES without its sharing specification, then ParserFun: rejected
  parserFunNoSharing: `signature PARSER_PIECES0 = sig
  structure SymbolTable : SYMBOLTABLE
  structure AbstSyntax : ABSTSYNTAX
end;
functor ParserFun0(Pieces : PARSER_PIECES0) : PARSER = struct
  structure AbstSyntax = Pieces.AbstSyntax
  structure SymbolTable = Pieces.SymbolTable
  val symtable = SymbolTable.mktable()
  fun enter(t) = SymbolTable.lookup(AbstSyntax.idname(t), symtable)
  fun parse(str) = raise Fail str
end;`,
  piecesSig: `signature PARSER_PIECES = sig
  structure SymbolTable : SYMBOLTABLE
  structure AbstSyntax : ABSTSYNTAX
  sharing SymbolTable.Symbol = AbstSyntax.Symbol
end`,
  parserFun: `functor ParserFun(Pieces : PARSER_PIECES) : PARSER = struct
  structure AbstSyntax = Pieces.AbstSyntax
  structure SymbolTable = Pieces.SymbolTable
  val symtable = SymbolTable.mktable()
  fun enter(t) = SymbolTable.lookup(AbstSyntax.idname(t), symtable)
  fun parse(str) = raise Fail str
end;`,
  link: `structure Symbol = SymbolFun();;
structure Pieces = struct
  structure SymbolTable = SymbolTableFun(Symbol)
  structure AbstSyntax  = AbstSyntaxFun(Symbol)
end;;
structure Parser = ParserFun(Pieces)`,
  twoSymbols: `structure Pieces2 : PARSER_PIECES = struct
  structure SymbolTable = SymbolTableFun(SymbolFun())
  structure AbstSyntax  = AbstSyntaxFun(SymbolFun())
end;`,
  twoSymbolsUnchecked: `structure P2 = struct
  structure SymbolTable = SymbolTableFun(SymbolFun())
  structure AbstSyntax  = AbstSyntaxFun(SymbolFun())
end`,
  // Harper's Towers of Hanoi with printed moves (transcribed as in check/modules/cases/c01; SML '97 names)
  hanoi: `fun incl(m, n) = if m > n then [] else m :: incl(m+1, n);;
fun legal(_, []) = true
  | legal(d, h::_) = d < h;;
fun move_disk((f, d::fl), (t, tl), spare) =
      if not (legal(d, tl)) then raise Fail "Illegal move"
      else (print ("Move " ^ Int.toString d ^ " from " ^ f ^ " to " ^ t ^ "\\n");
            ((f, fl), (t, d::tl), spare));;
fun transfer(from, to, spare, 1) = move_disk(from, to, spare)
  | transfer(from, to, spare, n) =
      let val (f1, s1, t1) = transfer(from, spare, to, n-1)
          val (f2, t2, s2) = move_disk(f1, t1, s1)
          val (s3, t3, f3) = transfer(s2, t2, f2, n-1)
      in (f3, t3, s3) end;;
fun tower_of_hanoi(n) = transfer(("A", incl(1, n)), ("B", []), ("C", []), n)`,
  board: `fun printboard(place, n, s) =
  let fun present(pos, []) = false
        | present(pos, p::l) = pos = p orelse present(pos, l)
      fun printcolumn(i, j) =
        if j > n then ()
        else (TextIO.output(s, if present((i, j), place) then " Q " else " . ");
              printcolumn(i, j+1))
      fun printrow(i) =
        if i > n then ()
        else (printcolumn(i, 1); TextIO.output(s, "\\n"); printrow(i+1))
  in printrow(1) end`,
  // 5·S3.2: the four units written directly as structures, both containing the one Symbol
  handWired: `structure Symbol : SYMBOL = struct
  datatype symbol = Symbol of string
  fun mksymbol(s) = Symbol s
  fun eqsymbol(a, b) = a = b
end;;
structure AbstSyntax = struct
  structure Symbol = Symbol
  datatype term = Id of Symbol.symbol
  fun idname(Id s) = s
end;;
structure SymbolTable = struct
  structure Symbol = Symbol
  type entry = int
  type table = (Symbol.symbol * int) list ref
  fun mktable() = ref []
  fun lookup(s, t) =
    let fun find [] = 0
          | find ((s', e)::rest) = if Symbol.eqsymbol(s, s') then e else find rest
    in find (!t) end
end`,
  handEnter: `fun enter(t, symtable) = SymbolTable.lookup(AbstSyntax.idname(t), symtable);`,
  // ... and with a second structure matching SYMBOL
  handTwo: `structure Symbol2 : SYMBOL = struct
  datatype symbol = Symbol of string
  fun mksymbol(s) = Symbol s
  fun eqsymbol(a, b) = a = b
end;;
structure SymbolTable2 = struct
  structure Symbol = Symbol2
  type entry = int
  type table = (Symbol.symbol * int) list ref
  fun mktable() = ref []
  fun lookup(s, t) =
    let fun find [] = 0
          | find ((s', e)::rest) = if Symbol.eqsymbol(s, s') then e else find rest
    in find (!t) end
end`,
  handEnter2: `fun enter2(t, symtable) = SymbolTable2.lookup(AbstSyntax.idname(t), symtable);`,
  // 5·S3.4: the type-sharing form
  piecesSigT: `signature PARSER_PIECES_T = sig
  structure SymbolTable : SYMBOLTABLE
  structure AbstSyntax : ABSTSYNTAX
  sharing type SymbolTable.Symbol.symbol = AbstSyntax.Symbol.symbol
end`,
  parserFunT: `functor ParserFunT(Pieces : PARSER_PIECES_T) : PARSER = struct
  structure AbstSyntax = Pieces.AbstSyntax
  structure SymbolTable = Pieces.SymbolTable
  val symtable = SymbolTable.mktable()
  fun enter(t) = SymbolTable.lookup(AbstSyntax.idname(t), symtable)
  fun parse(str) = raise Fail str
end;`,
  // 5·S3.5: one datatype declaration evaluated twice
  twice: `datatype symbol = Symbol of string;; val a = Symbol "x";; datatype symbol = Symbol of string`,
};
