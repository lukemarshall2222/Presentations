// Checks src/model.ts and src/prolog.ts against the results the outline's checks assert
// (check/semantics_check.py, check/mgu.py, check/prolog_check.py, check/ml/answers.ml).
// Run: npx esbuild check/model-test.ts --bundle --platform=node | node
import * as M from '../src/model';
let pass = 0, fail = 0;
const ok = (name: string, c: boolean, got?: unknown) => { if (c) pass++; else { fail++; console.log('FAIL', name, JSON.stringify(got)); } };
const J = (x: unknown) => JSON.stringify(x);
// VIII
ok('VIII f(3,5) = 11', M.f(3, 5) === 11);
ok('VIII trace', J(M.F35.map(r => [r.v, r.w, r.x, r.y])) === J([[3,5,1,0],[2,4,1,3],[2,2,2,3],[2,1,4,3],[1,0,4,11]]), M.F35);
let all = true; for (let v = 0; v < 25; v++) for (let w = 0; w < 60; w++) { const t = M.loopTrace(v, w); all &&= t[t.length - 1].y === M.f(v, w); }
ok('VIII loop = f on 0..24 x 0..59', all);
// IX
ok('IX costs n=10', J(M.COST10.cps) === J({cons: 55, closure: 55}) && J(M.COST10.rev) === J({cons: 10, closure: 0}), M.COST10);
for (const n of [1, 4, 30]) { const c = M.cpsCosts(n); ok(`IX costs n=${n}`, c.cps.cons === n * (n + 1) / 2 && c.cps.closure === n + n * (n - 1) / 2 && c.rev.cons === n && c.rev.closure === 0, c); }
ok('IX brigade', J(M.BRIGADE) === J({made: [1, 2], handed: [[3], [2, 3], [1, 2, 3]], result: [1, 2, 3]}), M.BRIGADE);
ok('IX fib 10 = 89', M.FIB10 === 89); ok('IX fibc = fib 0..15', M.FIB_AGREE);
// X
ok('X sumtree = 10', M.sumtree(M.TREE) === 10 && M.SUMCPS.sum === 10);
// XIV
ok('XIV eager calls 2,1,0,-1,-2', J(M.EAGER.calls.slice(0, 5)) === J([2, 1, 0, -1, -2]) && M.EAGER.ended === 'stack', M.EAGER);
ok('XIV thunk fix fact 2 = 2', M.LAZY2 === 2);
// XV.2, XVI
ok('XV.2 f(X)=X fails occurs', M.U_FX.kind === 'cycle', M.U_FX);
ok('XVI.1 mgu', J(Object.fromEntries(M.U1.mgu!)) === J({X: 'g(h(Z))', Y: 'h(Z)', W: 'a'}), M.U1);
ok('XVI.1 instances', J(M.U1.instances) === J(['f(g(h(Z)), g(g(h(Z))))', 'g(a)']), M.U1.instances);
ok('XVI.2 clash', M.U2.kind === 'clash', M.U2); ok('XVI.3 occurs', M.U3.kind === 'cycle', M.U3);
// XV.1, XV.3
ok('XV.1 patterns', J(M.PAT) === J({b3: 'true', b2: 'false', bT: 'T = [_1,_2]', caba: 'X = a, Y = b', cabc: 'false', clong: 'X = a, Y = b', cZ: 'X = f(c), Y = b, Z = c', a0: 'true', a1: 'false'}), M.PAT);
ok('XV.3 isEvenLength', J(M.EVENQ) === J({'[]': true, '[1,[2]]': true, '1': false, '[1,2,3]': false, '[a,b,c,d]': true}), M.EVENQ);
// XVII
ok('XVII answers', J(M.ADDSTO_ANS) === J(['[1,2,2]', '[1,4]', '[2,3]', '[3,2]']) && M.ADDSTO_DONE, M.ADDSTO_ANS);
ok('XVII paths agree', J(M.ADD_PATHS.map(p => '[' + p.map(i => M.ADD_LIST[i]).join(',') + ']')) === J(M.ADDSTO_ANS), M.ADD_PATHS);
// XVIII
ok('XVIII candidates', J(M.CAND2) === J(['[1,2]', '[1,3]', '[1,4]', '[2,3]', '[2,4]', '[3,4]']) && J(M.CAND2_OK) === J([true, true, false, true, true, true]), [M.CAND2, M.CAND2_OK]);
ok('XVIII k=2', J(M.CLQ2) === J({ans: ['[1,2]', '[1,3]', '[2,3]', '[2,4]', '[3,4]'], done: true}), M.CLQ2);
ok('XVIII k=3', J(M.CLQ3) === J({ans: ['[1,2,3]', '[2,3,4]'], done: true}), M.CLQ3);
ok('XVIII k=4', J(M.CLQ4) === J({ans: [], done: true})); ok('XVIII [1,2,3]', J(M.CLQ123.ans) === J(['true'])); ok('XVIII [2,1,3]', M.CLQ213.ans.length === 0);
// XIX
const EXP = ['[(1,red),(2,green),(3,blue),(4,red)]', '[(1,red),(2,blue),(3,green),(4,red)]', '[(1,blue),(2,green),(3,red),(4,blue)]', '[(1,blue),(2,red),(3,green),(4,blue)]', '[(1,green),(2,blue),(3,red),(4,green)]', '[(1,green),(2,red),(3,blue),(4,green)]'];
ok('XIX generate and test', J(M.COL1.ans) === J(EXP) && M.COL1.done, M.COL1); ok('XIX two colours', M.COL1_2.ans.length === 0 && M.COL1_2.done);
ok('XIX pruned', J(M.COL2.ans) === J(EXP) && M.COL2.done, M.COL2); ok('XIX pruned two colours', M.COL2_2.ans.length === 0 && M.COL2_2.done);
ok('XIX 81 candidates', M.CAND81.length === 81); ok('XIX 6 pass the test', M.CAND81_OK.filter(Boolean).length === 6);
ok('XIX grid order: node 1 fastest', M.CAND81[0][1] === 'red' && M.CAND81[1][1] === 'blue' && M.CAND81[1][4] === 'red');
ok('XIX survivors of pruning = the six, in order', J(M.CAND81.filter((_, i) => M.PRUNE[i] === 0).map(M.showCol)) === J(EXP));
ok('XIX survivors = the tested ones', J(M.PRUNE.map(p => p === 0)) === J(M.CAND81_OK));
ok('XIX forward order starts (1,red),(2,blue), same six', M.COLF.ans[0].startsWith('[(1,red),(2,blue)') && J([...M.COLF.ans].sort()) === J([...EXP].sort()), M.COLF.ans);
ok('toolkit I: p(X), X > 1 gives 2 after p(1) fails', M.SMALL.first === '2' && J(M.SMALL_OK) === J([false, true, true]));
ok('recap: nine lessons, then false', M.LESSON_ANS.length === 9 && M.LESSON_DONE && M.LESSON_ANS[0] === M.LESSONS[0]);
console.log(`${pass}/${pass + fail} pass`);
console.log('prune depths by row:', Array.from({length: 9}, (_, r) => M.PRUNE.slice(r * 9, r * 9 + 9).join('')).join(' '));
console.log('steps U1:', J(M.U1.steps), J(M.U2), J(M.U3), J(M.U_FX));
console.log('todo:', J(M.SUMCPS.ev));
