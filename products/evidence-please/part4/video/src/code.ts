// Every listing, message and output on screen, copied by script (gencode.py, in the builder's scratch folder,
// fpl2/sb/p4/) from ../../check (Lean 4.36.0-rc2) and OUTLINE.md's own code blocks. Text that isn't in those files is
// listed in ILLUS with the reason, and tagged on screen.
// cases/p4_hash/main.lean
export const BINTREE_HAND = "inductive BinTree (α : Type) where\n  | leaf : BinTree α\n  | branch : BinTree α → α → BinTree α → BinTree α\n\ndef eqBinTree [BEq α] : BinTree α → BinTree α → Bool\n  | BinTree.leaf, BinTree.leaf =>\n    true\n  | BinTree.branch l x r, BinTree.branch l2 x2 r2 =>\n    x == x2 && eqBinTree l l2 && eqBinTree r r2\n  | _, _ =>\n    false\n\ninstance [BEq α] : BEq (BinTree α) where\n  beq := eqBinTree\n\ndef hashBinTree [Hashable α] : BinTree α → UInt64\n  | BinTree.leaf =>\n    0\n  | BinTree.branch left x right =>\n    mixHash 1\n      (mixHash (hashBinTree left)\n        (mixHash (hash x)\n          (hashBinTree right)))\n\ninstance [Hashable α] : Hashable (BinTree α) where\n  hash := hashBinTree";
// cases/p4_extras/main.lean
export const DERIVE_BINTREE = "deriving instance BEq, Hashable for BinTree";
// /Users/mars2292/repos/presentations/products/evidence-please/OUTLINE.md (outline code block, the source's class)
export const HASHABLE_CLASS = "class Hashable (α : Type) where\n  hash : α → UInt64";
// expected/p4_hash.txt
export const MIXHASH_T = "mixHash : UInt64 → UInt64 → UInt64";
// cases/p4_hash/main.lean
export const HASH_POS = "def hashPos : Pos → UInt64\n  | Pos.one => 0\n  | Pos.succ n => mixHash 1 (hashPos n)\n\ninstance : Hashable Pos where\n  hash := hashPos\n\ninstance [Hashable α] : Hashable (NonEmptyList α) where\n  hash xs := mixHash (hash xs.head) (hash xs.tail)";
// cases/p4_hash/main.lean
export const EVAL_HASH1 = "#eval hash (1 : Pos)";
// cases/p4_hash/main.lean
export const EVAL_HASH2 = "#eval hash (2 : Pos)";
// expected/p4_hash.txt
export const HASH1_OUT = "0";
// expected/p4_hash.txt
export const HASH2_OUT = "7999773623304365860";
// cases/p4_deriving_clause/main.lean
export const SPIDER = "structure Spider where\n  name : String\n  legs : Nat\nderiving BEq, Hashable, Repr, Ord";
// cases/p4_deriving/main.lean
export const DERIVE_TWO = "deriving instance BEq, Hashable for Pos\nderiving instance BEq, Hashable for NonEmptyList";
// cases/p4_extras/main.lean
export const EVAL_EQ3 = "#eval (3 : Pos) == 3";
// cases/p4_extras/main.lean
export const EVAL_EQ4 = "#eval (3 : Pos) == 4";
// expected/p4_extras.txt
export const TRUE_FALSE = "true\nfalse";
// cases/p4_deriving_tostring/main.lean
export const DERIVE_TOSTRING = "deriving instance ToString for NonEmptyList";
// expected/p4_deriving_tostring.txt (file position dropped, as the editor shows it)
export const TOSTRING_ERR = "No deriving handlers have been implemented for class `ToString`";
// cases/p4_append/main.lean
export const APPEND_INST = "instance : Append (NonEmptyList α) where\n  append xs ys :=\n    { head := xs.head, tail := xs.tail ++ ys.head :: ys.tail }";
// cases/p4_append/main.lean
export const HAPPEND_INST = "instance : HAppend (NonEmptyList α) (List α) (NonEmptyList α) where\n  hAppend xs ys :=\n    { head := xs.head, tail := xs.tail ++ ys }";
// cases/p4_append/main.lean
export const EVAL_APPEND = "#eval idahoSpiders ++ idahoSpiders";
// cases/p4_append/main.lean
export const EVAL_HAPPEND = "#eval idahoSpiders ++ [\"Trapdoor Spider\"]";
// expected/p4_append.txt
export const APPEND_OUT = "{ head := \"Banded Garden Spider\",\n  tail := [\"Long-legged Sac Spider\",\n           \"Wolf Spider\",\n           \"Hobo Spider\",\n           \"Cat-faced Spider\",\n           \"Banded Garden Spider\",";
// expected/p4_append.txt
export const HAPPEND_OUT = "{ head := \"Banded Garden Spider\",\n  tail := [\"Long-legged Sac Spider\", \"Wolf Spider\", \"Hobo Spider\", \"Cat-faced Spider\", \"Trapdoor Spider\"] }";
// cases/p4_functor/main.lean
export const MAP3 = "#eval Functor.map (· + 5) [1, 2, 3]\n#eval Functor.map toString (some (List.cons 5 List.nil))\n#eval Functor.map List.reverse [[1, 2, 3], [4, 5, 6]]";
// cases/p4_functor/main.lean
export const OP3 = "#eval (· + 5) <$> [1, 2, 3]\n#eval toString <$> (some (List.cons 5 List.nil))\n#eval List.reverse <$> [[1, 2, 3], [4, 5, 6]]";
// expected/p4_functor.txt
export const MAP3_OUT = "[6, 7, 8]\nsome \"[5]\"\n[[3, 2, 1], [6, 5, 4]]";
// cases/p4_functor/main.lean
export const FUNCTOR_NEL = "instance : Functor NonEmptyList where\n  map f xs := { head := f xs.head, tail := f <$> xs.tail }";
// cases/p4_functor/main.lean
export const FUNCTOR_PPOINT = "instance : Functor PPoint where\n  map f p := { x := f p.x, y := f p.y }";
// cases/p4_course/main.lean
export const COURSE = "def course : List (PPoint Float) :=\n  [⟨0, 0⟩, ⟨3, 1⟩, ⟨5, 4⟩, ⟨2, 6⟩, ⟨0, 3⟩]";
// cases/p4_course/main.lean
export const EVAL_COURSE = "#eval (Functor.map (· * 1.5) ·) <$> course";
// cases/p4_course/main.lean
export const EVAL_COURSE_BAD = "#eval (fun p => ({ x := p.x * 1.5, y := p.x * 1.5 } : PPoint Float)) <$> course";
// expected/p4_course.txt
export const COURSE_OUT = "[{ x := 0.000000, y := 0.000000 },\n { x := 4.500000, y := 1.500000 },\n { x := 7.500000, y := 6.000000 },\n { x := 3.000000, y := 9.000000 },\n { x := 0.000000, y := 4.500000 }]";
// expected/p4_course.txt
export const COURSE_BAD_OUT = "[{ x := 0.000000, y := 0.000000 },\n { x := 4.500000, y := 4.500000 },\n { x := 7.500000, y := 7.500000 },\n { x := 3.000000, y := 3.000000 },\n { x := 0.000000, y := 0.000000 }]";
// /Users/mars2292/repos/presentations/products/evidence-please/OUTLINE.md (outline code block, the two rules)
export const RULES = "id <$> x  =  x\nmap (fun y => f (g y)) x  =  map f (map g x)";
// cases/p4_extras/main.lean
export const BOTHX = "def bothX (f : α → β) (p : PPoint α) : PPoint β := { x := f p.x, y := f p.x }";
// cases/p4_extras/main.lean
export const EVAL_BOTHX = "#eval bothX id { x := 3, y := 5 }";
// expected/p4_extras.txt
export const BOTHX_OUT = "{ x := 3, y := 3 }";
// cases/p4_functor_bad/main.lean
export const SWAPPED = "def swapped (f : α → β) (p : PPoint α) : PPoint β := { x := f p.y, y := f p.x }";
// expected/p4_functor_bad.txt
export const SWAPPED_OUT = "{ x := 5, y := 3 }";
// cases/p4_concat/main.lean
export const CONCAT = "def concat [Append α] (xs : NonEmptyList α) : α :=\n  let rec catList (start : α) : List α → α\n    | [] => start\n    | (z :: zs) => catList (start ++ z) zs\n  catList xs.head xs.tail";
// cases/p4_concat/main.lean
export const EVAL_CONCAT = "#eval concat { head := \"Wolf\", tail := [\" \", \"Spider\"] }";
// expected/p4_concat.txt
export const CONCAT_OUT = "\"Wolf Spider\"";
// /Users/mars2292/repos/presentations/products/evidence-please/OUTLINE.md (outline code block, the source's class)
export const FUNCTOR_CLASS = "class Functor (f : Type → Type) where\n  map : {α β : Type} → (α → β) → f α → f β\n\n  mapConst {α β : Type} (x : α) (coll : f β) : f α :=\n    map (fun _ => x) coll";
// cases/p4_extras/main.lean
export const EVAL_MAPCONST = "#eval Functor.mapConst 0 [7, 8, 9]";
// expected/p4_extras.txt
export const MAPCONST_OUT = "[0, 0, 0]";
// expected/p4_coe_path_check.txt
export const READFILE_T = "IO.FS.readFile : System.FilePath → IO String";
// cases/p4_coe_path/run.lean
export const FILEDUMPER = "def fileDumper : IO Unit := do\n  let stdin ← IO.getStdin\n  let stdout ← IO.getStdout\n  stdout.putStr \"Which file? \"\n  stdout.flush\n  let f := (← stdin.getLine).trimAscii.copy\n  stdout.putStrLn s!\"'The file {f}' contains:\"\n  stdout.putStrLn (← IO.FS.readFile f)";
// expected/p4_coe_path.txt
export const RUN_OUT = "Which file? 'The file critters.txt' contains:\nhedgehog\ndeer\nsnail";
// cases/p4_coe_pos_err/main.lean
export const EVAL_DROP = "#eval [1, 2, 3, 4].drop (2 : Pos)";
// expected/p4_coe_pos_err.txt (output trimmed: "in the application" lines dropped)
export const DROP_ERR = "Application type mismatch: The argument\n  2\nhas type\n  Pos\nbut is expected to have type\n  Nat";
// /Users/mars2292/repos/presentations/products/evidence-please/OUTLINE.md (outline code block, the source's class)
export const COE_CLASS = "class Coe (α : Type) (β : Type) where\n  coe : α → β";
// cases/p4_coe_pos/main.lean
export const COE_POS = "instance : Coe Pos Nat where\n  coe x := x.toNat";
// expected/p4_coe_pos.txt
export const DROP_OUT = "[3, 4]";
// cases/p4_coe_pos/main.lean
export const CHECK_DROP = "#check [1, 2, 3, 4].drop (2 : Pos)";
// expected/p4_coe_pos.txt
export const DROP_CHECK_OUT = "List.drop (Pos.toNat 2) [1, 2, 3, 4] : List Nat";
// cases/p4_coe_pos/main.lean
export const ONEINT = "def oneInt : Int := Pos.one";
// cases/p4_coe_circular/main.lean
export const CIRCULAR = "inductive A where\n  | a\n\ninductive B where\n  | b\n\ninstance : Coe A B where\n  coe _ := B.b\n\ninstance : Coe B A where\n  coe _ := A.a\n\ninstance : Coe Unit A where\n  coe _ := A.a\n\ndef coercedToB : B := ()";
// expected/p4_coe_circular.txt
export const B_OUT = "B.b";
// cases/p4_coe_option/main.lean
export const LAST_Q = "def List.last? : List α → Option α\n  | [] => none\n  | [x] => x\n  | _ :: x :: xs => last? (x :: xs)";
// cases/p4_coe_option/main.lean
export const PERHAPS = "def perhapsPerhapsPerhaps : Option (Option (Option String)) :=\n  \"Please don't tell me\"";
// expected/p4_coe_option.txt
export const PERHAPS_OUT = "some (some (some \"Please don't tell me\"))";
// cases/p4_coe_ofnat/main.lean
export const PERHAPS_NAT = "def perhapsPerhapsPerhapsNat : Option (Option (Option Nat)) :=\n  392";
// expected/p4_coe_ofnat.txt (output trimmed to its first two lines; code and position dropped)
export const OFNAT_ERR = "failed to synthesize instance of type class\n  OfNat (Option (Option (Option Nat))) 392";
// cases/p4_coe_ofnat_fix/main.lean
export const FIX1 = "def perhapsPerhapsPerhapsNat : Option (Option (Option Nat)) :=\n  (392 : Nat)";
// cases/p4_coe_ofnat_fix/main.lean
export const FIX2 = "def perhapsPerhapsPerhapsNat' : Option (Option (Option Nat)) :=\n  ↑(392 : Nat)";
// expected/p4_coe_ofnat_fix.txt
export const FIX_OUT = "some (some (some 392))";
// cases/p4_coe_nel/main.lean
export const COE_NEL = "instance : Coe (NonEmptyList α) (List α) where\n  coe\n    | { head := x, tail := xs } => x :: xs";
// cases/p4_coe_nel/main.lean
export const COEDEP_NEL = "instance : CoeDep (List α) (x :: xs) (NonEmptyList α) where\n  coe := { head := x, tail := xs }";
// cases/p4_coe_nel/main.lean
export const SOMEBIRDS = "def someBirds : NonEmptyList String := [\"Sparrow\", \"Duck\", \"Swan\"]";
// cases/p4_coe_nel/main.lean
export const EVAL_SOMEBIRDS = "#eval someBirds.head";
// expected/p4_coe_nel.txt
export const SOMEBIRDS_OUT = "\"Sparrow\"";
// cases/p4_coe_nel_empty/main.lean
export const NOBIRDS = "def noBirds : NonEmptyList String := []";
// expected/p4_coe_nel_empty.txt (file position dropped)
export const NOBIRDS_ERR = "Type mismatch\n  []\nhas type\n  List ?m.1\nbut is expected to have type\n  NonEmptyList String";
// cases/p4_coesort/main.lean
export const MONOID = "structure Monoid where\n  Carrier : Type\n  neutral : Carrier\n  op : Carrier → Carrier → Carrier";
// cases/p4_coesort/main.lean
export const MONOIDS = "def natMulMonoid : Monoid :=\n  { Carrier := Nat, neutral := 1, op := (· * ·) }\n\ndef natAddMonoid : Monoid :=\n  { Carrier := Nat, neutral := 0, op := (· + ·) }\n\ndef stringMonoid : Monoid :=\n  { Carrier := String, neutral := \"\", op := String.append }";
// cases/p4_coesort/main.lean
export const COESORT = "instance : CoeSort Monoid Type where\n  coe m := m.Carrier";
// cases/p4_coesort/main.lean
export const FOLDMAP = "def foldMap (M : Monoid) (f : α → M) (xs : List α) : M :=\n  let rec go (soFar : M) : List α → M\n    | [] => soFar\n    | y :: ys => go (M.op soFar (f y)) ys\n  go M.neutral xs";
// cases/p4_coesort/main.lean
export const EVAL_FOLD3 = "#eval foldMap natAddMonoid String.length [\"hedgehog\", \"deer\", \"snail\"]\n#eval foldMap natMulMonoid String.length [\"hedgehog\", \"deer\", \"snail\"]\n#eval foldMap stringMonoid (·.take 1 |>.copy) [\"hedgehog\", \"deer\", \"snail\"]";
// expected/p4_coesort.txt
export const FOLD_OUT = "17\n160\n\"hds\"";
// /Users/mars2292/repos/presentations/products/evidence-please/OUTLINE.md (outline code block, the library's instance as the source writes it)
export const COESORT_BOOL = "instance : CoeSort Bool Prop where\n  coe b := b = true";
// cases/p4_coesort/main.lean
export const CHECK_IF = "#check (if true then 1 else 2)";
// expected/p4_coesort.txt
export const CHECK_IF_OUT = "if true = true then 1 else 2 : Nat";
// cases/p4_coefun/main.lean
export const ADDER = "structure Adder where\n  howMuch : Nat\n\ndef add5 : Adder := ⟨5⟩";
// cases/p4_coefun/main.lean
export const EVAL_ADD5 = "#eval add5 3";
// expected/p4_coefun.txt (output trimmed: the Note dropped)
export const ADD5_ERR = "Function expected at\n  add5\nbut this term has type\n  Adder";
// /Users/mars2292/repos/presentations/products/evidence-please/OUTLINE.md (outline code block, the source's class)
export const COEFUN_CLASS = "class CoeFun (α : Type) (makeFunctionType : outParam (α → Type)) where\n  coe : (x : α) → makeFunctionType x";
// cases/p4_coefun2/main.lean
export const COEFUN_ADDER = "instance : CoeFun Adder (fun _ => Nat → Nat) where\n  coe a := (· + a.howMuch)";
// expected/p4_coefun2.txt
export const EIGHT = "8";
// cases/p4_coefun2/main.lean
export const JSON_T = "inductive JSON where\n  | true : JSON\n  | false : JSON\n  | null : JSON\n  | string : String → JSON\n  | number : Float → JSON\n  | object : List (String × JSON) → JSON\n  | array : List JSON → JSON";
// cases/p4_coefun2/main.lean
export const SERIALIZER = "structure Serializer where\n  Contents : Type\n  serialize : Contents → JSON";
// cases/p4_coefun2/main.lean
export const STR = "def Str : Serializer :=\n  { Contents := String,\n    serialize := JSON.string\n  }";
// cases/p4_coefun2/main.lean
export const COEFUN_SER = "instance : CoeFun Serializer (fun s => s.Contents → JSON) where\n  coe s := s.serialize";
// cases/p4_coefun2/main.lean
export const BUILD = "def buildResponse (title : String) (R : Serializer)\n    (record : R.Contents) : JSON :=\n  JSON.object [\n    (\"title\", JSON.string title),\n    (\"status\", JSON.number 200),\n    (\"record\", R record)\n  ]";
// cases/p4_coefun2/main.lean
export const EVAL_BUILD = "#eval buildResponse \"Functional Programming in Lean\" Str \"Programming is fun!\"";
// expected/p4_coefun2.txt
export const JSON_OUT = "JSON.object\n  [(\"title\", JSON.string \"Functional Programming in Lean\"),\n   (\"status\", JSON.number 200.000000),\n   (\"record\", JSON.string \"Programming is fun!\")]";
// cases/p4_coe_nel/main.lean
export const LAST_SPIDER = "def lastSpider : Option String :=\n  List.getLast? idahoSpiders";
// expected/p4_coe_nel.txt
export const LAST_OUT = "some \"Cat-faced Spider\"";
// cases/p4_coe_nel_noann/main.lean
export const LAST_SPIDER_NOANN = "def lastSpider :=\n  List.getLast? idahoSpiders";
// expected/p4_coe_nel_noann.txt (output trimmed: "in the application" lines dropped)
export const NOANN_ERR = "Application type mismatch: The argument\n  idahoSpiders\nhas type\n  NonEmptyList String\nbut is expected to have type\n  List ?m.3";
// cases/p4_coe_nel_field/main.lean
export const EVAL_FIELD = "#eval idahoSpiders.length";
// cases/p4_conveniences/main.lean
export const TREES = "def oak : Tree :=\n  ⟨\"Quercus robur\", [\"common oak\", \"European oak\"]⟩\n\ndef birch : Tree :=\n  { latinName := \"Betula pendula\",\n    commonNames := [\"silver birch\", \"warty birch\"]\n  }\n\ndef sloe : Tree where\n  latinName := \"Prunus spinosa\"\n  commonNames := [\"sloe\", \"blackthorn\"]";
// cases/p4_conveniences/main.lean
export const DISPLAY_CLASS = "class Display (α : Type) where\n  displayName : α → String";
// cases/p4_conveniences/main.lean
export const DISPLAY1 = "instance : Display Tree :=\n  ⟨Tree.latinName⟩";
// cases/p4_conveniences/main.lean
export const DISPLAY2 = "instance : Display Tree :=\n  { displayName := Tree.latinName }";
// cases/p4_conveniences/main.lean
export const DISPLAY3 = "instance : Display Tree where\n  displayName t := t.latinName";
// expected/p4_conveniences.txt
export const DISPLAY_OUT = "\"Quercus robur\"";
// cases/p4_conveniences/main.lean
export const EXAMPLES = "example : NonEmptyList String :=\n  { head := \"Sparrow\",\n    tail := [\"Duck\", \"Swan\", \"Magpie\", \"Eurasian coot\", \"Crow\"]\n  }\n\nexample (n : Nat) (k : Nat) : Bool :=\n  n + k == k + n";
// ---------------------------------------------------------------- illustrations and trimmed text
export const FIELD_ERR = "Invalid field `length`: The environment does not contain\n`NonEmptyList.length`, …";
export const APPEND_OUT_TRIM = "{ head := \"Banded Garden Spider\",\n  tail := [\"Long-legged Sac Spider\", …";
export const COURSE_OUT_TRIM = "[{ x := 0.000000, y := 0.000000 },\n { x := 4.500000, y := 1.500000 },";
export const EXAMPLE_COMMENT = "-- addition gives the same answer either way round";
export const DIFF_HAND = "";
export const JAVA_SKETCH = "byte b = 7;\nint i = b;";
export const KOTLIN_SKETCH = "val name: String = \"Ada\"\nval maybe: String? = name";
export const FOLDMAP_CARRIER = "def foldMap (M : Monoid) (f : α → M.Carrier) (xs : List α) : M.Carrier :=\n  let rec go (soFar : M.Carrier) : List α → M.Carrier\n    | [] => soFar\n    | y :: ys => go (M.op soFar (f y)) ys\n  go M.neutral xs";
export const RULE = "x == y  →  hash x == hash y";
export const ILLUS: Record<string, string> = {
  "FIELD_ERR": "output trimmed: the first line of expected/p4_coe_nel_field.txt, error code and position dropped, wrapped and cut",
  "APPEND_OUT_TRIM": "output trimmed: the first two lines of the ten-spider result, cut as the outline shows it",
  "COURSE_OUT_TRIM": "output trimmed: the first two points of expected/p4_course.txt (verify-code would find these, but it is shown as trimmed)",
  "EXAMPLE_COMMENT": "for example: a comment as the narration advises; not compiled (comments are ignored)",
  "DIFF_HAND": "sketch: the diff of a hand-written BEq/Hashable pair gaining a field; drawn as lines, not code",
  "JAVA_SKETCH": "sketch: a Java widening conversion, not compiled (grey, tagged sketch)",
  "KOTLIN_SKETCH": "sketch: a Kotlin non-null value where a nullable one is expected, not compiled (grey, tagged sketch)",
  "FOLDMAP_CARRIER": "illustration: foldMap as it would be written without CoeSort, M.Carrier in each type position; drawn before the .Carrier shrinks away, tagged illustration",
  "RULE": "the rule as the outline writes it; a statement, not Lean code"
};
