// Every listing, message and output on screen, copied by script (gencode.py, in the builder's scratch folder) from
// ../../check and ../check (rustc/cargo 1.98.1). Text that isn't in those files is listed in ILLUS with the reason,
// and tagged on screen.
// check/cases/d_all/src/main.rs:1-5
export const RING_ALL = `#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Default)]
struct Ring {
    series: char,
    number: u32,
}`;
// check/cases/d_eq_by_hand/src/main.rs:1-4
export const RING = `struct Ring {
    series: char,
    number: u32,
}`;
// check/cases/d_eq/src/main.rs:14
export const DERIVE_PEQ = `#[derive(PartialEq)]`;
// check/cases/d_eq_by_hand/src/main.rs:6-10
export const EQ_BY_HAND = `impl PartialEq for Ring {
    fn eq(&self, other: &Ring) -> bool {
        self.series == other.series && self.number == other.number
    }
}`;
// check/expected/d_eq_by_hand.txt (stdout 1)
export const EQ_BY_HAND_OUT = `true false`;
// check/cases/d_display_derive/src/main.rs:1
export const DISPLAY_DERIVE = `#[derive(Display)]`;
// check/expected/d_display_derive.txt (stderr 1)
export const DISPLAY_ERR = `error: cannot find derive macro \`Display\` in this scope`;
// check/cases/d_display_impl/src/main.rs:16-20
export const DISPLAY_IMPL = `impl fmt::Display for Catch {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "a {} with a {} mm wing", self.species, self.wing_mm)
    }
}`;
// check/cases/d_display_impl/src/main.rs:28
export const PRINT_DISPLAY = `println!("{}", robin);`;
// check/expected/d_display_impl.txt (stdout 1)
export const DISPLAY_OUT = `a robin with a 72.5 mm wing`;
// check/expected/d_display_impl.txt (stdout 2)
export const DEBUG_CATCH_OUT = `Catch { ring: Ring { series: 'K', number: 40211 }, species: "robin", wing_mm: 72.5 }`;
// check/expected/d_debug_missing.txt (stderr 1)
export const DEBUG_MISSING_1 = `error[E0277]: \`Ring\` doesn't implement \`Debug\``;
// check/expected/d_debug_missing.txt (stderr 10)
export const DEBUG_MISSING_HELP = `help: consider annotating \`Ring\` with \`#[derive(Debug)]\``;
// check/cases/d_debug/src/main.rs:16
export const PRINT_DEBUG = `println!("{:?}", ring);`;
// check/cases/d_debug/src/main.rs:19
export const PRINT_PRETTY = `println!("{:#?}", robin);`;
// check/expected/d_debug.txt (stdout 1)
export const DEBUG_RING_OUT = `Ring { series: 'K', number: 40211 }`;
// check/expected/d_debug.txt (stdout 2-9)
export const DEBUG_PRETTY = `Catch {
    ring: Ring {
        series: 'K',
        number: 40211,
    },
    species: "robin",
    wing_mm: 72.5,
}`;
// check/cases/d_assert_eq_fail/src/main.rs:8-10
export const ASSERT_MAIN = `let on_bird = Ring { series: 'K', number: 40211 };
let in_log = Ring { series: 'K', number: 40217 };
assert_eq!(on_bird, in_log);`;
// check/cases/d_assert_eq_fail/src/main.rs:1
export const DERIVE_DEBUG_PEQ = `#[derive(Debug, PartialEq)]`;
// check/expected/d_assert_eq_fail.txt (stderr 3-5)
export const ASSERT_PANIC = `assertion \`left == right\` failed
  left: Ring { series: 'K', number: 40211 }
 right: Ring { series: 'K', number: 40217 }`;
// check/expected/d_assert_eq_no_debug.txt (stderr 1-5)
export const ASSERT_NO_DEBUG = `error[E0277]: \`Ring\` doesn't implement \`Debug\`
  --> src/main.rs:10:5
   |
10 |     assert_eq!(on_bird, in_log);
   |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^ the trait \`Debug\` is not implemented for \`Ring\``;
// check/cases/d_eq/src/main.rs:31-34
export const EQ_PRINTS = `println!("{}", morning == evening);
println!("{}", morning.ring == evening.ring);
println!("{}", Age::Adult == Age::Adult);
println!("{}", Age::Adult == Age::Juvenile);`;
// check/expected/d_eq.txt (stdout 1-4)
export const EQ_OUT = `false
true
true
false`;
// check/cases/d_nan/src/main.rs:2
export const NAN_LET = `let x = 0.0_f32 / 0.0;`;
// check/cases/d_nan/src/main.rs:3-4
export const NAN_PRINTS = `println!("{}", x.is_nan());
println!("{}", x == x);`;
// check/expected/d_nan.txt (stdout 1-2)
export const NAN_OUT = `true
false`;
// check/expected/d_eq_f32.txt (stderr 1-8)
export const EQ_F32_ERR = `error[E0277]: the trait bound \`f32: Eq\` is not satisfied
 --> src/main.rs:4:5
  |
1 | #[derive(Debug, PartialEq, Eq)]
  |                            -- in this derive macro expansion
...
4 |     wing_mm: f32,
  |     ^^^^^^^^^^^^ the trait \`Eq\` is not implemented for \`f32\``;
// check/cases/d_nan/src/main.rs:5-7
export const NAN_CMP = `println!("{:?}", 1.0_f32.partial_cmp(&2.0));
println!("{:?}", 1.0_f32.partial_cmp(&x));
println!("{} {}", x < 1.0, x > 1.0);`;
// check/expected/d_nan.txt (stdout 3-5)
export const NAN_CMP_OUT = `Some(Less)
None
false false`;
// check/cases/d_ord_fields/src/main.rs:1-5
export const MEASURE = `#[derive(Debug, PartialEq, PartialOrd)]
struct Measure {
    wing_mm: u32,
    weight_g: u32,
}`;
// check/cases/d_ord_fields_swapped/src/main.rs:1-5
export const MEASURE_SWAPPED = `#[derive(Debug, PartialEq, PartialOrd)]
struct Measure {
    weight_g: u32,
    wing_mm: u32,
}`;
// check/cases/d_ord_fields/src/main.rs:8-11
export const ORD_MAIN = `let a = Measure { wing_mm: 70, weight_g: 18 };
let b = Measure { wing_mm: 68, weight_g: 25 };
println!("{}", a < b);
println!("{:?}", a.partial_cmp(&b));`;
// check/expected/d_ord_fields.txt (stdout 1-2)
export const ORD_OUT = `false
Some(Greater)`;
// check/expected/d_ord_fields_swapped.txt (stdout 1-2)
export const ORD_OUT_SWAPPED = `true
Some(Less)`;
// check/cases/d_ord_enum/src/main.rs:1-5
export const AGE_ENUM = `#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]
enum Age {
    Juvenile,
    Adult,
}`;
// check/cases/d_ord_enum_swapped/src/main.rs:1-5
export const AGE_ENUM_SWAPPED = `#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]
enum Age {
    Adult,
    Juvenile,
}`;
// check/cases/d_ord_enum/src/main.rs:8-11
export const AGE_MAIN = `println!("{}", Age::Juvenile < Age::Adult);
let mut ages = vec![Age::Adult, Age::Juvenile, Age::Adult];
ages.sort();
println!("{:?}", ages);`;
// check/expected/d_ord_enum.txt (stdout 1-2)
export const AGE_OUT = `true
[Juvenile, Adult, Adult]`;
// check/expected/d_ord_enum_swapped.txt (stdout 1-2)
export const AGE_OUT_SWAPPED = `false
[Adult, Adult, Juvenile]`;
// check/cases/d_btreeset/src/main.rs:10-14
export const BTREE_INSERTS = `let mut seen = BTreeSet::new();
seen.insert(Ring { series: 'L', number: 102 });
seen.insert(Ring { series: 'K', number: 40217 });
seen.insert(Ring { series: 'K', number: 40211 });
seen.insert(Ring { series: 'K', number: 40211 });`;
// check/expected/d_btreeset.txt (stdout 1-3)
export const BTREE_OUT = `Ring { series: 'K', number: 40211 }
Ring { series: 'K', number: 40217 }
Ring { series: 'L', number: 102 }`;
// check/cases/d_sort_f64/src/main.rs:2-3
export const SORT_F64 = `let mut wings: Vec<f64> = vec![72.5, 68.0, 75.5];
wings.sort();`;
// check/expected/d_sort_f64.txt (stderr 1-5)
export const SORT_F64_ERR = `error[E0277]: the trait bound \`f64: Ord\` is not satisfied
 --> src/main.rs:3:11
  |
3 |     wings.sort();
  |           ^^^^ the trait \`Ord\` is not implemented for \`f64\``;
// check/expected/d_clone_field_missing.txt (stderr 1-8)
export const CLONE_FIELD_ERR = `error[E0277]: the trait bound \`Ring: Clone\` is not satisfied
 --> src/main.rs:9:5
  |
7 | #[derive(Debug, Clone)]
  |                 ----- in this derive macro expansion
8 | struct Catch {
9 |     ring: Ring,
  |     ^^^^^^^^^^ the trait \`Clone\` is not implemented for \`Ring\``;
// check/cases/d_clone_to_vec/src/main.rs:19
export const TO_VEC = `let report = today[..].to_vec();`;
// check/expected/d_clone_to_vec.txt (stdout 1)
export const TO_VEC_OUT = `2 in the report, 2 still in today`;
// check/expected/d_clone_to_vec_missing.txt (stderr 1)
export const TO_VEC_MISSING_1 = `error[E0277]: the trait bound \`Catch: Clone\` is not satisfied`;
// check/cases/d_copy_move/src/main.rs:1-5
export const COPY_RING = `#[derive(Debug, Clone, Copy)]
struct Ring {
    series: char,
    number: u32,
}`;
// check/expected/d_copy_string.txt (stderr 1-10)
export const COPY_STRING_ERR = `error[E0204]: the trait \`Copy\` cannot be implemented for this type
  --> src/main.rs:8:8
   |
 7 | #[derive(Debug, Clone, Copy)]
   |                        ---- in this derive macro expansion
 8 | struct Catch {
   |        ^^^^^
 9 |     ring: Ring,
10 |     species: String,
   |     --------------- this field does not implement \`Copy\``;
// check/expected/d_copy_no_clone.txt (stderr 1)
export const COPY_NO_CLONE_1 = `error[E0277]: the trait bound \`Ring: Clone\` is not satisfied`;
// check/cases/d_copy_move/src/main.rs:9-10
export const LET_PRINT = `let in_log = on_bird;
println!("{:?}", on_bird);`;
// check/expected/d_copy_move.txt (stdout 1-2)
export const COPY_MOVE_OUT = `Ring { series: 'K', number: 40211 }
Ring { series: 'K', number: 40211 }`;
// check/expected/p1_move_catch.txt (stderr 1)
export const MOVE_CATCH_1 = `error[E0382]: borrow of moved value: \`on_bird\``;
// check/expected/p1_move_catch.txt (stderr 6-9)
export const MOVE_CATCH_LINES = `16 |     let in_log = on_bird;
   |                  ------- value moved here
17 |     println!("{:?}", on_bird);
   |                      ^^^^^^^ value borrowed here after move`;
// check/cases/p1_clone_catch/src/main.rs:16
export const CLONE_LINE = `let in_log = on_bird.clone();`;
// check/expected/p1_clone_catch.txt (stdout 1-2)
export const CLONE_CATCH_OUT = `Catch { ring: Ring { series: 'K', number: 40211 }, species: "robin", wing_mm: 72.5 }
Catch { ring: Ring { series: 'K', number: 40211 }, species: "robin", wing_mm: 72.5 }`;
// check/expected/p1_hash_rings.txt (stdout 1)
export const HASH_A = `a95becf5ef4ef12e`;
// check/expected/p1_hash_rings.txt (stdout 3)
export const HASH_C = `ff86d8dc319847b0`;
// check/expected/d_hash_fixed.txt (stdout 3)
export const HASH_SHORT = `6aeb0bc21c272173`;
// check/expected/d_hash_fixed.txt (stdout 4)
export const HASH_LONG = `af3d80c46beb12bb`;
// check/cases/d_hash_fixed/src/main.rs:21
export const SHORT_STR = `let short = "robin";`;
// check/cases/d_hash_fixed/src/main.rs:22
export const LONG_STR = `let long = "a robin caught at the east net at dawn, wing 72.5 mm, weight 18 g, moulting";`;
// check/expected/d_hash_fixed.txt (stdout 1-2)
export const HASH_EQ_OUT = `true
false`;
// check/cases/d_hashmap/src/main.rs:10-14
export const HASHMAP_CODE = `let mut species = HashMap::new();
species.insert(Ring { series: 'K', number: 40211 }, "robin");
species.insert(Ring { series: 'L', number: 102 }, "blackbird");
println!("{:?}", species.get(&Ring { series: 'K', number: 40211 }));
println!("{:?}", species.get(&Ring { series: 'K', number: 40217 }));`;
// check/expected/d_hashmap.txt (stdout 1-2)
export const HASHMAP_OUT = `Some("robin")
None`;
// check/expected/d_hashmap_no_hash.txt (stderr 1)
export const NO_HASH_1 = `error[E0277]: the trait bound \`Ring: Hash\` is not satisfied`;
// check/expected/d_hashmap_no_eq.txt (stderr 1)
export const NO_EQ_1 = `error[E0277]: the trait bound \`Ring: Eq\` is not satisfied`;
// check/expected/d_default.txt (stdout 1)
export const DEFAULT_OUT1 = `Catch { ring: Ring { series: '\\0', number: 0 }, species: "", wing_mm: 0.0, recaptured: false }`;
// check/expected/d_default.txt (stdout 2)
export const DEFAULT_OUT2 = `Catch { ring: Ring { series: '\\0', number: 0 }, species: "robin", wing_mm: 72.5, recaptured: false }`;
// check/cases/d_default/src/main.rs:18-22
export const DEFAULT_UPDATE = `let robin = Catch {
    species: String::from("robin"),
    wing_mm: 72.5,
    ..Default::default()
};`;
// check/expected/d_default_field_missing.txt (stderr 1)
export const DEFAULT_FIELD_MISSING_1 = `error[E0277]: the trait bound \`Ring: Default\` is not satisfied`;
// check/cases/d_default/src/main.rs:25-26
export const UNWRAP = `let weight: Option<u32> = None;
println!("{}", weight.unwrap_or_default());`;
// check/expected/d_default.txt (stdout 3)
export const UNWRAP_OUT = `0`;
// check/expected/d_default_enum_missing.txt (stderr 1)
export const E0665_1 = `error[E0665]: \`#[derive(Default)]\` on enum with no \`#[default]\``;
// check/cases/d_default_enum/src/main.rs:1-6
export const AGE_DEFAULT_ENUM = `#[derive(Debug, Default)]
enum Age {
    #[default]
    Juvenile,
    Adult,
}`;
// check/expected/d_default_enum.txt (stdout 1)
export const AGE_DEFAULT_OUT = `Juvenile`;
export const ILLUS: Record<string, string> = {};
