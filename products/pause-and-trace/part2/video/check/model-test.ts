// Checks src/model.ts against the results check/run_all.py and check/ml/answers.ml assert (and the clang runs).
// Run: npx esbuild check/model-test.ts --bundle --platform=node | node
import {p1, p3, p4, p5, ifTree, demo, ledger, floatBits, typeOf, SRC} from '../src/model';
let pass = 0, fail = 0;
const ok = (name: string, c: boolean, got?: unknown) => { if (c) pass++; else { fail++; console.log('FAIL', name, JSON.stringify(got)); } };
const P1 = p1(), P3 = p3(), P4 = p4(), P5 = p5(), T = ifTree(), D = demo(), LG = ledger();
// II
ok('II tree x int', T.x === 'int' && T.zero === 'int' && T.one === 'int' && T.no === 'string', T);
ok('II tree > bool', T.gt === 'bool', T.gt);
ok('II tree if rejected int/string', !T.whole.ok && T.whole.a === 'int' && T.whole.b === 'string', T.whole);
ok('II.2 float bits', floatBits(1).asInt === 1065353216 && floatBits(1).bits === '0 01111111 00000000000000000000000', floatBits(1));
ok('II.4 if rejected', !P1.rejectIf.ok && P1.rejectIf.a === 'int' && P1.rejectIf.b === 'string', P1.rejectIf);
ok('II.4 fn f rejected int/bool', !P1.rejectFn.ok && [P1.rejectFn.a, P1.rejectFn.b].sort().join() === 'bool,int', P1.rejectFn);
ok('II.4 let accepted', P1.acceptLet.ok && P1.acceptLet.t === 'int * bool', P1.acceptLet);
ok('II.4 let value', P1.acceptLetV === '(1,true)', P1.acceptLetV);
// XI
ok('XI inc', P3.inc === 'int -> int', P3.inc);
ok('XI app', P3.app === "int -> (int -> 'a) -> 'a", P3.app);
ok('XI alt occurs', !P3.alt.ok && P3.alt.err.kind === 'occurs', P3.alt);
ok('XI foo', P3.foo === "('a -> 'b) -> 'a list -> 'b list", P3.foo);
ok('XI foo inc', P3.fooInc === 'int list -> int list', P3.fooInc);
ok('XI bar', P3.bar === 'int list list -> int list list', P3.bar);
ok('XI bar run', P3.barRun === '[[2,3],[],[4]]' && P3.barRunT === 'int list list', [P3.barRun, P3.barRunT]);
ok('XI.1 id', D.id === "'a -> 'a", D.id);
ok('XI.1 instances', D.instances.every(i => i.ok) && !D.nonInstance, D);
ok('E demo fn x => x + 1', D.inc === 'int -> int', D.inc);
// XII
ok('XII accumulate', P4.accumulate === "('a -> 'b -> 'a) -> 'a -> 'b list -> 'a", P4.accumulate);
ok('XII ledger solves to it', LG.t === P4.accumulate, LG);
ok('XII ledger in V and E', LG.sym === '(V -> E -> V) -> V -> E list -> V', LG.sym);
ok('XII reverse', P4.reverse === "'a list -> 'a list", P4.reverse);
ok('XII reduce', P4.reduce === "('a * 'b -> 'b) -> 'a list -> 'b -> 'b" && P4.reduceDef === P4.reduce, [P4.reduce, P4.reduceDef]);
ok('XII example 5', P4.example === '5' && P4.exampleT === 'int', P4);
ok('XII laps 0 2 5', P4.laps.join() === '0,2,5', P4.laps);
ok('XII reverse steps', P4.revSteps.join(' ') === '[] [1] [2,1] [3,2,1]', P4.revSteps);
ok('XII build', P4.build[3] === '"f(a1, f(a2, f(a3, v)))"' && P4.build[3] === P4.defBuild, P4.build);
ok('XII minus 2', P4.minus === '2' && P4.minusDef === '2', [P4.minus, P4.minusDef]);
// XIII
ok('XIII example type', P5.example === 'item list', P5.example);
ok('XIII sumints type', P5.sumints === 'item list -> int', P5.sumints);
ok('XIII example value', P5.exampleV === '[Int 1,Bool true,Str "foo",Real 3.14]', P5.exampleV);
ok('XIII sum 1', P5.sum1 === '1', P5.sum1);
ok('XIII sum 42', P5.sum2 === '42', P5.sum2);
ok('XIII tree datatype', P5.tree === 'ok', P5.tree);
ok('XIII Ada tuple', P1.ada === 'string * int * bool', P1.ada);
ok('XIII Int n : int', typeOf(`${SRC.item}\nfun g (Int n) = n`).t === 'item -> int');
ok('recap datatype lesson', typeOf('datatype lesson = RulesPerNode | StrongIsNotStatic | StopAtRecords | MostGeneralTypes | TagsYouCantForget\nval it = MostGeneralTypes').t === 'lesson');
console.log(`${pass}/${pass + fail} pass`);
console.log(JSON.stringify({T, P3: {...P3, alt: {a: P3.alt.a, b: P3.alt.b}}, LG, build: P4.build, D}));
