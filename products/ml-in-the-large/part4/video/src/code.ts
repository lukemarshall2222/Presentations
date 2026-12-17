// Listings for Part 4, copied character for character from OUTLINE.md (Part 4 code blocks, in order).
// Generated from the outline; do not retype.
export const INTERPRETER_SIG = `
signature INTERPRETER =
sig
  val interpret: string -> string
  val eval: bool ref
  and tc  : bool ref
end;
`;
export const GRAMMAR = `
exp ::= exp + exp | exp - exp | exp * exp | true | false | exp = exp
      | if exp then exp else exp | exp :: exp | [ exp1 , … , expn ]   (n ≥ 0)
      | let x = exp in exp | let rec x = exp in exp | x | fn x => exp
      | exp ( exp ) | n | ( exp )
`;
export const EXPRESSION_SIG = `
signature EXPRESSION =
sig
  datatype Expression =
      SUMexpr of Expression * Expression
    | DIFFexpr of Expression * Expression
    | PRODexpr of Expression * Expression
    | BOOLexpr of bool
    | EQexpr of Expression * Expression
    | CONDexpr of Expression * Expression * Expression
    | CONSexpr of Expression * Expression
    | LISTexpr of Expression list
    | DECLexpr of string * Expression * Expression
    | RECDECLexpr of string * Expression * Expression
    | IDENTexpr of string
    | LAMBDAexpr of string * Expression
    | APPLexpr of Expression * Expression
    | NUMBERexpr of int
end
`;
export const INTERPRETER_FCT = `
functor Interpreter
  (structure Ty: TYPE
   structure Value: VALUE
   structure Parser: PARSER
   structure TyCh: TYPECHECKER
   structure Evaluator: EVALUATOR
   sharing Parser.E = TyCh.Exp = Evaluator.Exp
   sharing TyCh.Type = Ty
   sharing Evaluator.Val = Value
  ): INTERPRETER =
struct
  val eval = ref true      (* toggle for evaluation *)
  and tc = ref true        (* toggle for type checking *)
  fun interpret(str) =
    let val abstsyn = Parser.parse str
        val typestr = if !tc then Ty.prType(TyCh.typecheck abstsyn)
                      else "(disabled)"
        val valuestr = if !eval then Value.printValue(Evaluator.evaluate abstsyn)
                       else "(disabled)"
    in valuestr ^ " : " ^ typestr
    end
    handle Evaluator.Unimplemented => "Evaluator not fully implemented"
         | TyCh.NotImplemented msg => "Typechecker not fully implemented " ^ msg
         | Value.Value => "Run-time error"
         | Parser.Syntax msg => "Syntax Error: " ^ msg
         | Parser.Lexical msg => "Lexical Error: " ^ msg
         | TyCh.TypeError(_, msg) => "Type Error: " ^ msg
end;
`;
export const TYPE_V1 = `
signature TYPE =
sig
  type Type
  exception Type
  val mkTypeInt: unit -> Type
  and unTypeInt: Type -> unit
  val mkTypeBool: unit -> Type
  and unTypeBool: Type -> unit
  val prType: Type -> string
end
`;
export const TYPECHECKER_V1 = `
functor TypeChecker(structure Ex: EXPRESSION
                    structure Ty: TYPE) =
struct
  structure Exp = Ex
  structure Type = Ty
  exception NotImplemented of string
  exception TypeError of Ex.Expression * string
  fun tc (exp: Ex.Expression): Ty.Type =
    case exp of
      Ex.BOOLexpr b => raise NotImplemented "(boolean constants)"
    | Ex.NUMBERexpr _ => Ty.mkTypeInt()
    | Ex.SUMexpr(e1, e2) => checkIntBin(e1, e2)
    | Ex.DIFFexpr _ => raise NotImplemented "(minus)"
    | Ex.PRODexpr _ => raise NotImplemented "(product)"
    | Ex.LISTexpr _ => raise NotImplemented "(lists)"
    | ...
  and checkIntBin(e1, e2) =
    let val t1 = tc e1
        val _ = Ty.unTypeInt t1 handle Ty.Type => raise TypeError(e1, "expected int")
        val t2 = tc e2
        val _ = Ty.unTypeInt t2 handle Ty.Type => raise TypeError(e2, "expected int")
    in Ty.mkTypeInt()
    end
  val typecheck = tc
end
`;
export const TYPE_FCT_V1 = `
functor Type(): TYPE =
struct
  datatype Type = INT | BOOL
  exception Type
  fun mkTypeInt() = INT
  and unTypeInt(INT) = () | unTypeInt(_) = raise Type
  fun mkTypeBool() = BOOL
  and unTypeBool(BOOL) = () | unTypeBool(_) = raise Type
  fun prType INT = "int" | prType BOOL = "bool"
end
`;
export const BUILD = `
structure Expression = Expression();
structure Parser = Parser(Expression);
structure Value = Value();
structure Evaluator = Evaluator(structure Expression = Expression
                                structure Value = Value);
structure Ty = Type();
structure TyCh = TypeChecker(structure Ex = Expression
                             structure Ty = Ty);
structure Interpreter = Interpreter(structure Ty = Ty
                                    structure Value = Value
                                    structure Parser = Parser
                                    structure TyCh = TyCh
                                    structure Evaluator = Evaluator);
open Interpreter;
`;
export const TYPE_UNIFY_V2 = `
signature TYPE =
sig
  eqtype tyvar
  val freshTyvar: unit -> tyvar
  ...
  val mkTypeTyvar: tyvar -> Type
  and unTypeTyvar: Type -> tyvar
  val mkTypeList: Type -> Type
  and unTypeList: Type -> Type
  type subst
  val Id: subst                        (* the identity substitution *)
  val mkSubst: tyvar * Type -> subst   (* make a singleton substitution *)
  val on: subst * Type -> Type         (* application *)
  val prType: Type -> string           (* printing *)
end

signature UNIFY =
sig
  structure Type: TYPE
  exception NotImplemented of string
  exception Unify
  val unify: Type.Type * Type.Type -> Type.subst
end;
`;
export const CONS_CASE = `
| Ex.LISTexpr [] =>
    let val new = Ty.freshTyvar ()
    in Ty.mkTypeList(Ty.mkTypeTyvar new)
    end
| Ex.CONSexpr(e1, e2) =>
    let val t1 = tc e1
        val t2 = tc e2
        val new = Ty.freshTyvar ()
        val newt = Ty.mkTypeTyvar new
        val t2' = Ty.mkTypeList newt
        val S1 = Unify.unify(t2, t2')
                 handle Unify.Unify => raise TypeError(e2, "expected list type")
        val S2 = Unify.unify(S1 on newt, S1 on t1)
                 handle Unify.Unify =>
                   raise TypeError(exp, "element and list have different types")
    in S2 on (S1 on t2)
    end
`;
export const TYPE_FCT_V2 = `
functor Type(): TYPE =
struct
  type tyvar = int
  val freshTyvar = let val r = ref 0 in fn () => (r := !r + 1; !r) end
  datatype Type = INT | BOOL | LIST of Type | TYVAR of tyvar
  ...
  type subst = Type -> Type
  fun Id x = x
  fun mkSubst(tv, ty) =
    let fun su(TYVAR tv') = if tv = tv' then ty else TYVAR tv'
          | su(INT) = INT
          | su(BOOL) = BOOL
          | su(LIST ty') = LIST(su ty')
    in su
    end
  fun on(S, t) = S(t)
  ...
end;
`;
export const IMPTYPE = `
functor ImpType(): TYPE =
struct
  datatype Type = INT | BOOL | LIST of Type | TYVAR of tyvar
  withtype tyvar = Type option ref
  fun freshTyvar() = ref NONE
  exception Type
  fun mkTypeInt() = INT
  and unTypeInt(INT) = ()
    | unTypeInt(TYVAR(ref (SOME t))) = unTypeInt t
    | unTypeInt _ = raise Type
  ...
  type subst = unit
  val Id = ()
  exception MkSubst
  fun mkSubst(tv, ty) =
    case tv of
      ref NONE => tv := SOME ty
    | ref (SOME t) => raise MkSubst
  fun on(S, t) = t
  fun prType ...
    | prType (TYVAR (ref NONE)) = "a?"
    | prType (TYVAR (ref (SOME t))) = prType t
end;
`;
export const TYPE_V4 = `
signature TYPE =
sig
  ...
  type TypeScheme
  val instance: TypeScheme -> Type
  val close: Type -> TypeScheme
end
`;
export const DECL_CASE = `
| Ex.DECLexpr(x, e1, e2) =>
    let val t1 = tc(TE, e1)
        val typeScheme = Ty.close(t1)
    in tc(TE.declare(x, typeScheme, TE), e2)
    end
| Ex.IDENTexpr x =>
    (Ty.instance(TE.retrieve(x, TE))
     handle TE.Retrieve _ =>
       raise TypeError(exp, "identifier " ^ x ^ " not declared"))
`;
export const SCHEME_CODE = `
datatype TypeScheme = FORALL of tyvar list * Type

fun instance(FORALL(tyvars, ty)) =
  let val old_to_new_tyvars = map (fn tv => (tv, freshTyvar())) tyvars
      exception Find
      fun find(tv, []) = raise Find
        | find(tv, (tv', new_tv)::rest) =
            if tv = tv' then new_tv else find(tv, rest)
      fun ty_instance INT = INT
        | ty_instance BOOL = BOOL
        | ty_instance (LIST t) = LIST(ty_instance t)
        | ty_instance (TYVAR tv) =
            TYVAR(find(tv, old_to_new_tyvars) handle Find => tv)
  in ty_instance ty
  end

fun close(ty) =
  let fun fv(INT) = []
        | fv(BOOL) = []
        | fv(LIST t) = fv(t)
        | fv(TYVAR tv) = [tv]
  in FORALL(fv ty, ty)
  end
`;
