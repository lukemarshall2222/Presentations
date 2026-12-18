// Every listing, message and output on screen, copied by script (mkcode.mjs) from ../../check: cases and recorded outputs, rustc/cargo 1.98.1.
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/m_vec/src/lib.rs (lines 3-3)
export const PATTERN_LINE = "( $( $x:expr ),* ) => {";
// check/cases/m_vec/src/main.rs (lines 2-2)
export const CALL123 = "let v: Vec<u32> = m_vec::vec![1, 2, 3];";
// check/cases/m_vec/src/lib.rs (lines 4-10)
export const VEC_BODY = "{\n    let mut temp_vec = Vec::new();\n    $(\n        temp_vec.push($x);\n    )*\n    temp_vec\n}";
// check/cases/m_macro_order/src/main.rs
export const MACRO_ORDER = "fn main() {\n    say_hi!();\n}\n\nmacro_rules! say_hi {\n    () => {\n        println!(\"hi\");\n    };\n}";
// check/cases/m_fn_order/src/main.rs
export const FN_ORDER = "fn main() {\n    say_hi();\n}\n\nfn say_hi() {\n    println!(\"hi\");\n}";
// check/expected/m_fn_order.txt stdout
export const FN_ORDER_OUT = "hi";
// check/expected/m_macro_order.txt stderr (lines 1-7)
export const MACRO_ORDER_ERR = "error: cannot find macro \`say_hi\` in this scope\n --> src/main.rs:2:5\n  |\n2 |     say_hi!();\n  |     ^^^^^^ consider moving the definition of \`say_hi\` before this call\n  |\nnote: a macro with the same name exists, but it appears later";
// check/cases/m_vec/src/lib.rs
export const VEC_DEF = "#[macro_export]\nmacro_rules! vec {\n    ( $( $x:expr ),* ) => {\n        {\n            let mut temp_vec = Vec::new();\n            $(\n                temp_vec.push($x);\n            )*\n            temp_vec\n        }\n    };\n}";
// check/expected/m_vec_expand.txt stdout
export const VEC_EXPAND = "fn main() {\n    let v: Vec<u32> =\n        {\n            let mut temp_vec = Vec::new();\n            temp_vec.push(1);\n            temp_vec.push(2);\n            temp_vec.push(3);\n            temp_vec\n        };\n}";
// check/expected/m_vec.txt stdout (lines 1-1)
export const VEC_OUT1 = "[1, 2, 3]";
// check/expected/m_vec.txt stdout (lines 2-2)
export const VEC_OUT2 = "[10, 20] [\"one\", \"two\", \"three\", \"four\", \"five\"] []";
// check/cases/m_vec/src/main.rs
export const VEC_MAIN = "fn main() {\n    let v: Vec<u32> = m_vec::vec![1, 2, 3];\n    println!(\"{v:?}\");\n    let two = m_vec::vec![10, 20];\n    let words = m_vec::vec![\"one\", \"two\", \"three\", \"four\", \"five\"];\n    let none: Vec<u8> = m_vec::vec![];\n    println!(\"{two:?} {words:?} {none:?}\");\n}";
// check/cases/m_vec_no_rule/src/main.rs (lines 2-2)
export const NO_RULE_CALL = "let v: Vec<u32> = m_vec_no_rule::vec![0; 3];";
// check/expected/m_vec_no_rule.txt stderr (lines 1-7)
export const NO_RULE_ERR = "error: no rules expected \`;\`\n --> src/main.rs:2:44\n  |\n2 |     let v: Vec<u32> = m_vec_no_rule::vec![0; 3];\n  |                                            ^ no rules expected this token in macro call\n  |\n  = note: while trying to match \`,\`";
// check/cases/m_hello/hello_macro/src/lib.rs
export const TRAIT = "pub trait HelloMacro {\n    fn hello_macro();\n}";
// check/cases/m_hello/pancakes/src/main.rs (lines 4-5)
export const DERIVE_PANCAKES = "#[derive(HelloMacro)]\nstruct Pancakes;";
// check/cases/m_hello/pancakes/src/main.rs (lines 8-8)
export const CALL_PANCAKES = "Pancakes::hello_macro();";
// check/cases/m_hello/pancakes/src/main.rs (lines 4-9)
export const USER_TAIL = "#[derive(HelloMacro)]\nstruct Pancakes;\n\nfn main() {\n    Pancakes::hello_macro();\n}";
// check/expected/m_hello.txt stdout
export const HELLO_OUT = "Hello, Macro! My name is Pancakes!";
// check/cases/m_manual/src/main.rs (lines 7-11)
export const MANUAL_IMPL = "impl HelloMacro for Pancakes {\n    fn hello_macro() {\n        println!(\"Hello, Macro! My name is Pancakes!\");\n    }\n}";
// check/expected/m_manual.txt stdout
export const MANUAL_OUT = "Hello, Macro! My name is Pancakes!";
// check/cases/m_type_name/src/main.rs (lines 1-5)
export const TYPE_NAME_TRAIT = "pub trait HelloMacro {\n    fn hello_macro() {\n        println!(\"Hello, Macro! My name is {}!\", std::any::type_name::<Self>());\n    }\n}";
// check/cases/m_type_name/src/main.rs (lines 9-9)
export const TYPE_NAME_IMPL = "impl HelloMacro for Pancakes {}";
// check/expected/m_type_name.txt stdout
export const TYPE_NAME_OUT = "Hello, Macro! My name is m_type_name::Pancakes!";
// check/cases/m_hello/hello_macro/hello_macro_derive/Cargo.toml (lines 6-11)
export const DERIVE_TOML = "[lib]\nproc-macro = true\n\n[dependencies]\nsyn = \"2.0\"\nquote = \"1.0\"";
// check/cases/m_hello/hello_macro/hello_macro_derive/src/lib.rs (lines 4-12)
export const OUTER_FN = "#[proc_macro_derive(HelloMacro)]\npub fn hello_macro_derive(input: TokenStream) -> TokenStream {\n    // Construct a representation of Rust code as a syntax tree\n    // that we can manipulate.\n    let ast = syn::parse(input).unwrap();\n\n    // Build the trait implementation.\n    impl_hello_macro(&ast)\n}";
// check/cases/m_hello/hello_macro/hello_macro_derive/src/lib.rs (lines 8-8)
export const UNWRAP_LINE = "let ast = syn::parse(input).unwrap();";
// check/cases/m_hello/hello_macro/hello_macro_derive/src/lib.rs (lines 5-5)
export const OUTER_SIG = "pub fn hello_macro_derive(input: TokenStream) -> TokenStream {";
// check/cases/m_hello/hello_macro/hello_macro_derive/src/lib.rs (lines 14-27)
export const INNER_FN = "fn impl_hello_macro(ast: &syn::DeriveInput) -> TokenStream {\n    let name = &ast.ident;\n    let generated = quote! {\n        impl HelloMacro for #name {\n            fn hello_macro() {\n                println!(\n                    \"Hello, Macro! My name is {}!\",\n                    stringify!(#name)\n                );\n            }\n        }\n    };\n    generated.into()\n}";
// check/expected/m_derive_input.txt stderr (lines 4-7)
export const DI_IDENT = "ident: Ident {\n    ident: \"Pancakes\",\n    span: #0 bytes(95..103),\n},";
// check/expected/m_derive_input.txt stderr (lines 14-20)
export const DI_DATA = "data: Data::Struct {\n    struct_token: Struct,\n    fields: Fields::Unit,\n    semi_token: Some(\n        Semi,\n    ),\n},";
// check/cases/m_stringify/src/main.rs (lines 2-2)
export const STRINGIFY_LINE = "println!(\"{}\", stringify!(1 + 2));";
// check/cases/m_stringify/src/main.rs (lines 3-3)
export const FORMAT_LINE = "println!(\"{}\", format!(\"{}\", 1 + 2));";
// check/expected/m_stringify.txt stdout (lines 1-1)
export const STR_OUT1 = "1 + 2";
// check/expected/m_stringify.txt stdout (lines 2-2)
export const STR_OUT2 = "3";
// check/cases/m_hello/pancakes/Cargo.toml
export const PANCAKES_TOML = "[package]\nname = \"pancakes\"\nversion = \"0.1.0\"\nedition = \"2024\"\n\n[dependencies]\nhello_macro = { path = \"../hello_macro\" }\nhello_macro_derive = { path = \"../hello_macro/hello_macro_derive\" }";
// check/cases/m_hello/pancakes/src/main.rs
export const PANCAKES_MAIN = "use hello_macro::HelloMacro;\nuse hello_macro_derive::HelloMacro;\n\n#[derive(HelloMacro)]\nstruct Pancakes;\n\nfn main() {\n    Pancakes::hello_macro();\n}";
// check/cases/m_hello_no_trait_in_scope/pancakes/src/main.rs
export const NO_TRAIT_MAIN = "use hello_macro_derive::HelloMacro;\n\n#[derive(HelloMacro)]\nstruct Pancakes;\n\nfn main() {}";
// check/expected/m_hello_no_trait_in_scope.txt stderr (lines 1-5)
export const E0404 = "error[E0404]: expected trait, found derive macro \`HelloMacro\`\n --> src/main.rs:3:10\n  |\n3 | #[derive(HelloMacro)]\n  |          ^^^^^^^^^^ not a trait";
// check/expected/m_hello_more.txt stdout
export const MORE_OUT = "Hello, Macro! My name is Pancakes!\nHello, Macro! My name is Waffle!\nHello, Macro! My name is Topping!";
// check/cases/m_route_sql/app/src/main.rs (lines 3-6)
export const ROUTE_USE = "#[route(GET, \"/\")]\nfn index() {\n    println!(\"the home page\");\n}";
// check/cases/m_route_sql/web/src/lib.rs (lines 3-4)
export const ROUTE_DEF = "#[proc_macro_attribute]\npub fn route(attr: TokenStream, item: TokenStream) -> TokenStream {";
// check/expected/m_route_sql.txt stderr (lines 1-1)
export const ROUTE_ATTR = "attr: GET, \"/\"";
// check/expected/m_route_sql.txt stderr (lines 2-2)
export const ROUTE_ITEM = "item: fn index() { println!(\"the home page\"); }";
// check/expected/m_derive_on_fn_std.txt stderr (lines 1-1)
export const E0774 = "error[E0774]: \`derive\` may only be applied to \`struct\`s, \`enum\`s and \`union\`s";
// check/expected/m_route_sql.txt stdout (lines 1-1)
export const ROUTE_HOME = "the home page";
// check/cases/m_derive_on_fn_std/src/main.rs (lines 1-1)
export const DERIVE_DEBUG = "#[derive(Debug)]";
// check/cases/m_route_sql/app/src/main.rs (lines 10-10)
export const SQL_CALL = "let query = sql!(SELECT * FROM posts WHERE id=1);";
// check/cases/m_route_sql/web/src/lib.rs (lines 10-11)
export const SQL_DEF = "#[proc_macro]\npub fn sql(input: TokenStream) -> TokenStream {";
// check/expected/m_route_sql.txt stdout (lines 2-2)
export const SQL_OUT = "SELECT * FROM posts WHERE id=1";
// check/cases/m_sql_bad/app/src/main.rs (lines 4-4)
export const SQL_BAD_CALL = "let query = sql!(SELEKT * FROM posts WHERE id=1);";
// check/expected/m_sql_bad.txt stderr (lines 1-5)
export const SQL_BAD_ERR = "error: a query must start with SELECT\n --> src/main.rs:4:17\n  |\n4 |     let query = sql!(SELEKT * FROM posts WHERE id=1);\n  |                 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^";
// check/cases/m_hello_more/pancakes/src/main.rs, minus line 23 (illustration: trimmed)
export const MORE_MAIN = "use hello_macro::HelloMacro;\nuse hello_macro_derive::HelloMacro;\n\n#[derive(HelloMacro)]\nstruct Pancakes;\n\n#[derive(HelloMacro)]\nstruct Waffle {\n    syrup: bool,\n}\n\n#[derive(HelloMacro)]\nenum Topping {\n    Syrup,\n    Lemon,\n}\n\nfn main() {\n    Pancakes::hello_macro();\n    Waffle::hello_macro();\n    Topping::hello_macro();\n}";
// ---------------------------------------------------------------- made up or trimmed (tagged on screen)
// S0001: the cold open's calls (standard macros, written for the example)
export const COLD_CALLS = ['println!("hello")', 'println!("hello {}", name)', 'vec![1, 2, 3]', 'vec!["one", "two", "three", "four", "five"]', 'vec![]', '#[derive(Debug)]'];
export const SIG_F = 'fn f(a: i32, b: i32)';
// S0101: a vec! call in a few lines, and the lines it opens into
export const FOLD_MAIN = ['fn main() {', '    let v: Vec<u32> = vec![1, 2, 3];', '    println!("{v:?}");', '}'];
export const FOLD_LINES = ['let mut temp_vec = Vec::new();', 'temp_vec.push(1);', 'temp_vec.push(2);', 'temp_vec.push(3);', 'temp_vec'];
// S0102: an impl block, as a token on the timeline
export const IMPL_CHIP = 'impl Trait for Type';
// S0201: a match and a macro with two arms each
export const MATCH_ILL = 'match n {\n    0 => "none",\n    _ => "some",\n}';
export const MACRO_ILL = 'macro_rules! vec {\n    () => { Vec::new() };\n    ( $( $x:expr ),* ) => { … };\n}';
// S0301: the outline of a procedural macro's definition (#[some_attribute] is a placeholder, so it doesn't compile)
export const PROC_SIG = 'use proc_macro::TokenStream;\n\n#[some_attribute]\npub fn some_name(input: TokenStream) -> TokenStream {\n}';
// S0402: more types, each with its own hand-written impl
export const MORE_TYPES = ['Waffle', 'Crepe'];
// S0402: the hand-written impl for another type (MANUAL_IMPL with the name changed)
export const manualFor = (t: string) => `impl HelloMacro for ${t} {\n    fn hello_macro() {\n        println!("Hello, Macro! My name is ${t}!");\n    }\n}`;
// S0409: the face of a generated impl block (the derive's output, shortened)
export const blockFace = (t: string) => `impl HelloMacro for ${t} { … }`;
export const ILLUS: Record<string, string> = {
  COLD_CALLS: 'cold open: standard macro calls, shown as call shapes (for example)',
  SIG_F: 'a two-argument function signature, the frame the calls are offered to (for example)',
  FOLD_MAIN: 'a main with one vec! call (illustration; the real expansion is VEC_EXPAND)',
  FOLD_LINES: 'the call folded out (illustration)',
  IMPL_CHIP: 'a generic impl block, shown as a chip on the timeline (illustration)',
  MATCH_ILL: 'a two-arm match (illustration, Appendix A.18)',
  MACRO_ILL: 'a two-arm macro_rules! (illustration, Appendix A.18)',
  PROC_SIG: 'the outline of a procedural macro definition; #[some_attribute] is a placeholder (illustration)',
  MORE_TYPES: 'Waffle and Crepe structs with hand-written impls (illustration)',
  MORE_MAIN: 'm_hello_more main.rs minus its last statement, which only silences dead-code warnings (for example)',
};

