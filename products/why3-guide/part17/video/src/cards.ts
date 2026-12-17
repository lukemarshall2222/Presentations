// Every code and output card of the outline, copied verbatim from OUTLINE.md's fenced blocks (extracted by script), by slide.
// check/part17-api.py type-checks the OCaml ones together.
export const CARDS = {
  S0101: [
    // ocaml:api
    String.raw`open Why3
let fmla_true  : Term.term = Term.t_true
let fmla_false : Term.term = Term.t_false
let fmla1 : Term.term = Term.t_or fmla_true fmla_false
open Format
let () = printf "@[formula 1 is:@ %a@]@." Pretty.print_term fmla1`,
  ],
  S0102: [
    // ocaml:api
    String.raw`let prop_var_A : Term.lsymbol =
  Term.create_psymbol (Ident.id_fresh "A") []
let prop_var_B : Term.lsymbol =
  Term.create_psymbol (Ident.id_fresh "B") []
let atom_A : Term.term = Term.ps_app prop_var_A []
let atom_B : Term.term = Term.ps_app prop_var_B []
let fmla2 : Term.term =
  Term.t_implies (Term.t_and atom_A atom_B) atom_A`,
  ],
  S0103: [
    // ocaml:api
    String.raw`let task1 : Task.task = None   (* the empty task *)
let goal_id1 : Decl.prsymbol = Decl.create_prsymbol (Ident.id_fresh "goal1")
let task1 = Task.add_prop_decl task1 Decl.Pgoal goal_id1 fmla1
let task2 = None
let task2 = Task.add_param_decl task2 prop_var_A
let task2 = Task.add_param_decl task2 prop_var_B
let goal_id2 = Decl.create_prsymbol (Ident.id_fresh "goal2")
let task2 = Task.add_prop_decl task2 Decl.Pgoal goal_id2 fmla2
let () = printf "@[task 2 is:@\n%a@]@." Pretty.print_task task2`,
    // text
    String.raw`task 1 is:
theory Task
  goal Goal1 : true \/ false
end
task 2 is:
theory Task
  predicate A
  predicate B
  goal Goal2 : A /\ B -> A
end`,
  ],
  S0201: [
    // ocaml:api
    String.raw`let config : Whyconf.config = Whyconf.init_config None
let main : Whyconf.main = Whyconf.get_main config
let limits =
  Call_provers.{ empty_limits with
                 limit_time = Whyconf.timelimit main;
                 limit_mem  = Whyconf.memlimit main }
let alt_ergo : Whyconf.config_prover =
  let fp = Whyconf.parse_filter_prover "Alt-Ergo" in
  let provers = Whyconf.filter_provers config fp in
  if Whyconf.Mprover.is_empty provers then failwith "Alt-Ergo not configured"
  else snd (Whyconf.Mprover.max_binding provers)`,
  ],
  S0202: [
    // ocaml:api
    String.raw`let env : Env.env = Env.create_env (Whyconf.loadpath main)
let alt_ergo_driver : Driver.driver =
  Driver.load_driver_for_prover main env alt_ergo
let result1 : Call_provers.prover_result =
  Call_provers.wait_on_call
    (Driver.prove_task ~limits ~config:main
       ~command:alt_ergo.Whyconf.command alt_ergo_driver task1)
let () = printf "@[On task 1, Alt-Ergo answers %a@]@."
    (Call_provers.print_prover_result ?json:None) result1`,
  ],
  S0203: [
    // ocaml-types
    String.raw`type resource_limits = {
  limit_time  : float;
  limit_mem   : int;
  limit_steps : int;
}`,
    // ocaml-types
    String.raw`type prover_result = {
  pr_answer : prover_answer;
  pr_status : Unix.process_status;
  pr_output : string;
  pr_time   : float;
  pr_steps  : int;  (* -1 if unknown *)
  pr_models : (prover_answer * model) list;
}`,
    // ocaml:api
    String.raw`let result2 : Call_provers.prover_result =
  Call_provers.wait_on_call
    (Driver.prove_task ~config:main ~command:alt_ergo.Whyconf.command
       ~limits:{ limits with Call_provers.limit_time = 10. }
       alt_ergo_driver task2)
let () = printf "@[On task 2, Alt-Ergo answers %a in %.2f seconds, %d steps@]@."
  Call_provers.print_prover_answer result2.Call_provers.pr_answer
  result2.Call_provers.pr_time result2.Call_provers.pr_steps`,
  ],
  S0204: [
    // ocaml-types
    String.raw`type prover_answer =
  | Valid
  | Invalid
  | Timeout
  | OutOfMemory
  | StepLimitExceeded
  | Unknown of string
  | Failure of string
  | HighFailure of string`,
  ],
  S0301: [
    // ocaml:api
    String.raw`let two  : Term.term = Term.t_nat_const 2
let four : Term.term = Term.t_nat_const 4
let int_theory : Theory.theory = Env.read_theory env ["int"] "Int"
let plus_symbol : Term.lsymbol =
  Theory.ns_find_ls int_theory.Theory.th_export ["infix +"]
let two_plus_two : Term.term = Term.t_app_infer plus_symbol [two;two]
let fmla3 : Term.term = Term.t_equ two_plus_two four
let task3 = None
let task3 = Task.use_export task3 int_theory
let goal_id3 = Decl.create_prsymbol (Ident.id_fresh "goal3")
let task3 = Task.add_prop_decl task3 Decl.Pgoal goal_id3 fmla3`,
  ],
  S0302: [
    // ocaml:api
    String.raw`let zero : Term.term = Term.t_nat_const 0
let mult_symbol : Term.lsymbol =
  Theory.ns_find_ls int_theory.Theory.th_export ["infix *"]
let ge_symbol : Term.lsymbol =
  Theory.ns_find_ls int_theory.Theory.th_export ["infix >="]
let var_x : Term.vsymbol =
  Term.create_vsymbol (Ident.id_fresh "x") Ty.ty_int
let x : Term.term = Term.t_var var_x
let x_times_x : Term.term = Term.t_app_infer mult_symbol [x;x]
let fmla4_aux : Term.term = Term.ps_app ge_symbol [x_times_x;zero]
let fmla4 : Term.term = Term.t_forall_close [var_x] [] fmla4_aux
let goal_id4 = Decl.create_prsymbol (Ident.id_fresh "goal4")`,
  ],
  S0303: [
    // ocaml:api
    String.raw`let my_theory : Theory.theory_uc =
  Theory.create_theory (Ident.id_fresh "My_theory")
let decl_goal1 : Decl.decl = Decl.create_prop_decl Decl.Pgoal goal_id1 fmla1
let my_theory = Theory.add_decl my_theory decl_goal1
let my_theory = Theory.add_param_decl my_theory prop_var_A
let my_theory = Theory.add_param_decl my_theory prop_var_B
let decl_goal2 : Decl.decl = Decl.create_prop_decl Decl.Pgoal goal_id2 fmla2
let my_theory = Theory.add_decl my_theory decl_goal2`,
    // ocaml:api
    String.raw`let use th1 th2 =   (* the equivalent of "use import th2" inside th1 *)
  let name = th2.Theory.th_name in
  Theory.close_scope
    (Theory.use_export (Theory.open_scope th1 name.Ident.id_string) th2)
    ~import:true
let my_theory = use my_theory int_theory
let my_theory = Theory.add_decl my_theory
    (Decl.create_prop_decl Decl.Pgoal goal_id3 fmla3)
let my_theory = Theory.add_decl my_theory
    (Decl.create_prop_decl Decl.Pgoal goal_id4 fmla4)
let my_theory : Theory.theory = Theory.close_theory my_theory`,
    // text
    String.raw`theory My_theory
  (* use BuiltIn *)
  goal goal1 : true \/ false
  predicate A
  predicate B
  goal goal2 : A /\ B -> A
  (* use int.Int *)
  goal goal3 : (2 + 2) = 4
  goal goal4 : forall x:int. (x * x) >= 0
end`,
  ],
  S0306: [
    // ocaml:api
    String.raw`let my_tasks : Task.task list =
  List.rev (Task.split_theory my_theory None None)
let () =
  List.iteri (fun i t ->
      let call =
        Driver.prove_task ~limits ~config:main
          ~command:alt_ergo.Whyconf.command alt_ergo_driver t in
      let r = Call_provers.wait_on_call call in
      printf "@[On task %d, Alt-Ergo answers %a@." (succ i)
        (Call_provers.print_prover_result ?json:None) r)
    my_tasks`,
  ],
  S0401: [
    // ocaml:api
    String.raw`open Term
let rec negate (t:term) : term =
  match t.t_node with
  | Ttrue -> t_false
  | Tfalse -> t_true
  | Tnot t -> t
  | Tbinop(Tand,t1,t2) -> t_or (negate t1) (negate t2)
  | Tbinop(Tor,t1,t2) -> t_and (negate t1) (negate t2)
  | Tquant(Tforall,tq) ->
     let vars,triggers,t' = t_open_quant tq in
     let tq' = t_close_quant vars triggers (negate t') in
     t_exists tq'`,
    // ocaml:api
    String.raw`  | Tquant(Texists,tq) ->
     let vars,triggers,t' = t_open_quant tq in
     let tq' = t_close_quant vars triggers (negate t') in
     t_forall tq'
  | _ -> t_not t
let rec traverse (t:term) : term =
  match t.t_node with
  | Tnot t -> t_map traverse (negate t)
  | _ -> t_map traverse t`,
  ],
  S0402: [
    // ocaml:api
    String.raw`let negate_goal pr t = [Decl.create_prop_decl Decl.Pgoal pr (traverse t)]
let negate_trans = Trans.goal negate_goal
let () = Trans.register_transform
           "push_negations_down" negate_trans
           ~desc:"In the current goal,@ push negations down,@ \
                  across logical connectives."`,
  ],
  S0405: [
    // ocaml:api
    String.raw`let rec traverse (t:term) : term =
  match t.t_node with
  | Tnot { t_node = Tnot t } -> traverse t
  | Tnot t -> t_map traverse (negate t)
  | _ -> t_map traverse t`,
  ],
  S0502: [
    // whyml
    String.raw`module M1
  use int.Int
  goal g : 2 + 2 = 4
end`,
    // ocaml:ptree
    String.raw`open Ptree  open Ptree_helpers
let mod_M1 =
  let use_int_Int = use ~import:false (["int";"Int"]) in
  let g =
    let two = tconst 2 in
    let four = tconst 4 in
    let add_int = qualid ["Int";Ident.op_infix "+"] in
    let two_plus_two = tapp add_int [two ; two] in
    let eq_int = qualid ["Int";Ident.op_infix "="] in
    let goal_term = tapp eq_int [two_plus_two ; four] in
    Dprop(Decl.Pgoal, ident "g", goal_term)
  in (ident "M1",None,[use_int_Int ; g])`,
  ],
  S0503: [
    // whyml
    String.raw`module M2
  let f (x:int) : int
    requires { x=6 }
    ensures { result=42 }
   = x*7
end`,
    // ocaml:ptree
    String.raw`let int_type = PTtyapp(qualid ["int"],[])
let mul_int  = qualid ["Int";Ident.op_infix "*"]
let eq_symb  = qualid [Ident.op_infix "="]
let mod_M2 =
  let use_int_Int = use ~import:false (["int";"Int"]) in
  let id_x = ident "x" in
  let result = ident "result" in
  let pre  = tapp eq_symb [tvar (Qident id_x); tconst 6] in
  let post = tapp eq_symb [tvar (Qident result); tconst 42] in`,
    // ocaml:ptree
    String.raw`  let spec = {
    sp_pre = [pre];
    sp_post = [Loc.dummy_position,[pat_var result,post]];
    sp_xpost = []; sp_reads = []; sp_writes = []; sp_alias = [];
    sp_variant = []; sp_checkrw = false; sp_diverge = false; sp_partial = false;
  } in
  let body = eapp mul_int [evar (Qident id_x); econst 7] in
  let f = Efun(one_binder ~pty:int_type "x", None, pat Pwild,
               Ity.MaskVisible, spec, body) in
  let f = Dlet(ident "f",false,Expr.RKnone, expr f) in
  (ident "M2",None,[use_int_Int ; f])
let mlw_file = Modules [mod_M1 ; mod_M2]`,
  ],
  S0504: [
    // ocaml:ptree
    String.raw`let ge_int         = qualid ["Int";Ident.op_infix ">="]
let array_int_type = PTtyapp(qualid ["Array";"array"],[int_type])
let length    = qualid ["Array";"length"]
let array_get = qualid ["Array"; Ident.op_get ""]
let array_set = qualid ["Array"; Ident.op_set ""]
let id_a = Qident (ident "a")`,
    // ocaml:ptree
    String.raw`let mlw_file_F =
  let uc = F.create () in
  let uc = F.begin_module uc "M5" in
  let uc = F.use uc ~import:false ["int";"Int"] in
  let uc = F.use uc ~import:false ["array";"Array"] in
  let uc = F.begin_let uc "f" (one_binder ~pty:array_int_type "a") in
  let uc = F.add_pre uc (tapp ge_int [tapp length [tvar id_a]; tconst 1]) in
  let uc = F.add_writes uc [tvar id_a] in
  let uc = F.add_post uc (tapp eq_symb [tapp array_get [tvar id_a; tconst 0]; tconst 42]) in
  let uc = F.add_body uc (eapp array_set [evar id_a; econst 0; econst 42]) in
  let uc = F.end_module uc in
  F.get_mlw_file uc`,
  ],
  S0505: [
    // ocaml:ptree
    String.raw`let () = printf "%a@." (Mlw_printer.pp_mlw_file ~attr:true) mlw_file
let _mods =
  try Typing.type_mlw_file env [] "myfile.mlw" mlw_file
  with Loc.Located (loc, e) ->
    let msg = asprintf "%a" Exn_printer.exn_printer e in
    printf "%a@."
      (Mlw_printer.with_marker ~msg loc (Mlw_printer.pp_mlw_file ~attr:true))
      mlw_file;
    exit 1`,
  ],
  S0506: [
    // ocaml:typed
    String.raw`let int_module : Pmodule.pmodule = Pmodule.read_module env ["int"] "Int"
let ge_int : Term.lsymbol =
  Theory.ns_find_ls (Pmodule.mod_theory int_module).Theory.th_export
    [Ident.op_infix ">="]
let ref_module : Pmodule.pmodule = Pmodule.read_module env ["ref"] "Ref"
let ref_ns : Pmodule.namespace = Pmodule.mod_export_intf ref_module
let ref_type : Ity.itysymbol = Pmodule.ns_find_its ref_ns ["ref"]
let ref_fun : Expr.rsymbol = Pmodule.ns_find_rs ref_ns ["ref"]
let get_fun : Expr.rsymbol = Pmodule.ns_find_rs ref_ns [Ident.op_prefix "!"]`,
  ],
  S0507: [
    // whyml
    String.raw`let f2 () : int
   requires { true }
   ensures { result >= 0 }
 = let x = ref 42 in !x`,
    // ocaml:typed
    String.raw`let d2 =
  let id = Ident.id_fresh "f2" in
  let result = Term.create_vsymbol (Ident.id_fresh "result") Ty.ty_int in
  let post = Ity.create_post result
      (Term.ps_app ge_int [Term.t_var result; Term.t_nat_const 0]) in
  let c0 = Expr.e_const (Constant.int_const_of_int 42) Ity.ity_int in
  let e = Expr.e_app ref_fun [c0] [] (Ity.ity_app ref_type [Ity.ity_int] []) in`,
    // ocaml:typed
    String.raw`  let letdef, var_x = Expr.let_var (Ident.id_fresh "x") e in
  let bang_x = Expr.e_app get_fun [Expr.e_var var_x] [] Ity.ity_int in
  let body = Expr.e_let letdef bang_x in
  let arg_unit = Ity.create_pvsymbol (Ident.id_fresh "unit") Ity.ity_unit in
  let def, _rs = Expr.let_sym id
      (Expr.c_fun [arg_unit] [] [post] Ity.Mxs.empty Ity.Mpv.empty body) in
  Pdecl.create_let_decl def`,
    // ocaml:typed
    String.raw`let mod2 =
  let uc = Pmodule.create_module env (Ident.id_fresh "MyModule") in
  let uc = Pmodule.use_export uc int_module in
  let uc = Pmodule.use_export uc ref_module in
  let uc = Pmodule.add_pdecl ~vc:true uc d2 in
  Pmodule.close_module uc
let my_tasks2 = List.rev (Task.split_theory (Pmodule.mod_theory mod2) None None)`,
  ],
  S0508: [
    // whyml
    String.raw`let f [@infer] (x:ref int) : unit
  requires { !x <= 100 }
  ensures  { !x = 100 }
= while (!x < 100) do
    variant { 100 - !x }
    incr x
  done`,
    // ocaml:ptree
    String.raw`let attr = ATstr (Ident.create_attribute "infer")
let id = { (ident "f") with id_ats = [attr] }
let inv_terms = ref []
let () =
  Infer_loop.register_hook (fun invs ->
      inv_terms := List.map snd invs)`,
  ],
  S0601: [
    // ocaml:ce
    String.raw`let make_attribute (name: string) : Ident.attribute =
  Ident.create_attribute ("model_trace:" ^ name)
let prop_var_A : Term.lsymbol =
  let loc = Loc.user_position "myfile.my_ext" 28 0 28 1 in
  let attrs = Ident.Sattr.singleton (make_attribute "my_A") in
  Term.create_psymbol (Ident.id_fresh ~attrs ~loc "A") []`,
    // ocaml:ce
    String.raw`let atom_A : Term.term = Term.ps_app prop_var_A []
let fmla2 : Term.term =   (* voluntarily wrong *)
  Term.t_implies atom_A (Term.t_and atom_A atom_B)
let fmla2 : Term.term =
  let locs = [Loc.user_position "myfile.my_ext" 42 28 42 91] in
  let attrs = Ident.Sattr.singleton Ity.annot_attr in
  Term.t_attr_set ~locs attrs fmla2`,
  ],
  S0602: [
    // ocaml:ce
    String.raw`let () = printf "@[A candidate counterexample is@\n%t@]@."
    (fun fmt ->
       match Check_ce.last_nonempty_model ~env ~known_map:(Task.task_known task2)
               result2.Call_provers.pr_models with
       | Some m -> Json_base.print_json fmt (Model_parser.json_model m)
       | None -> fprintf fmt "unavailable")`,
  ],
  S0701: [
    // text
    String.raw`$ echo "decl_eof: FUNCTION LET" | menhir --interpret-error parser_common.mly parser.mly
decl_eof: FUNCTION LET
##
## Ends in an error in state: 1113.
##
## pure_decl -> FUNCTION . function_decl list(with_logic_decl) [ … ]
##
<YOUR SYNTAX ERROR MESSAGE HERE>`,
  ],
} as const;
