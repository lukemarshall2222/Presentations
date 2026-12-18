// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   macro_rules! "macro rules"; #[macro_export] "macro export"; $x:expr "dollar x, colon, expr"; $x "dollar x";
//   temp_vec.push($x) "temp vec push dollar x"; TokenStream "token stream"; proc_macro "proc macro";
//   proc_macro_derive "proc macro derive"; proc-macro = true "proc macro equals true"; syn "sin" (written so, to be said so);
//   quote! "quote"; #name "hash name"; stringify! "stringify"; DeriveInput "derive input"; ident "ident" (listen: EYE-dent);
//   ast.ident "ast dot ident"; crates.io "crates dot io"; Cargo.toml "Cargo dot toml"; SQL "S Q L"; SELEKT shown, never read;
//   HelloMacro "Hello Macro" (CamelCase split); hello_macro "hello macro"; hello_macro_derive "hello macro derive";
//   Pancakes::hello_macro "Pancakes colon colon hello macro"; type_name "type name"; #[route(GET, "/")] "route, get, slash".
//   Also: println! "print line" (not in Appendix B; "println" is a voice trap); say_hi "say hi"; foo_derive "foo derive";
//   vec![1, 2, 3] "vec of one, two, three"; vec![0; 3] "vec of zero, semicolon, three"; $( ) "dollar, brackets"; $( ),* "dollar, brackets, star".
//   No sentence starts with "Impl"; "parse" is never spoken.
import { P1 } from './script/p1.mjs';
export const TITLE = "Code That Writes Code";
export const SLUG = 'code-that-writes-code';
export const CHAPTERS = ['Cold open', 'Macros and functions', 'Macros by example', 'Macros by program', 'A custom derive', 'Two more kinds', 'Close'];
export const SCENES = [...P1];
