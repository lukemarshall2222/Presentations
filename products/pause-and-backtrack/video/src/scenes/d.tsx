// Chapter 4: Problem 3, same goals, other order (P3-Q1 … P3-W3). Both trees come from check.py's member model.
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {QCard, QStrip, Answer, Banner, Pane, SvgBox, ez, lin, clamp01, lerp, K} from '../motifs';
import {V, LST, queryText, paneText, TreeNode} from '../values';
import {runLine} from './b';

const RING = {x: 1760, y: 190};
const W1 = V.trees.w1.nodes, W2 = V.trees.w2.nodes;
const MEMNOTES = ['rule 1', 'rule 2'];

// ================================================================ S0401 P3-Q1
export const S0401: React.FC = () => (
  <>
    <QCard k={3} s={42} ty={120} paras={[
      {at: 'mem', pre: LST.member, notes: MEMNOTES, s: 44, gap: 34},
      {at: 'query', runs: ['With this definition of ', {t: 'member', mono: true, b: true}, ', draw the Prolog search tree for the query'], gap: 22},
      {at: 'query', d: 50, pre: '?- ' + V.trees.w1.q + '.', s: 44},
    ]} />
    <Ring {...RING} />
  </>
);

// ================================================================ S0402 P3-W1: a finite tree (a mountain stream)
export const S0402: React.FC = () => {
  const S = useS();
  const spine = W1.filter(n => n.kind === 'goal');                       // root + four member goals
  const SX = 150, BX = 190, Y0 = 212, DY = 128, BH = 58;
  const yj = (j: number) => Y0 + j * DY;
  const spineAt: [K, number][] = [[0, 2], ['m1', 0], ['m2', 0], ['m3', 0], ['m4', 0]];
  // failures in tree order: three rule-1 failures, then both rules at member(a, [])
  const fails = W1.filter(n => n.kind === 'fail');
  const failAt: [K, number][] = [['f1', 0], ['f2', 0], ['f3', 0], ['neither', 0], ['neither', 14]];
  const failRow = (k: number) => (k < 3 ? k + 1 : 4);
  const failY = (k: number) => yj(failRow(k)) + BH / 2 + (k === 4 ? 66 : 0);
  // the stream runs down the spine as far as the newest goal, then into the basin
  const reach = spineAt.reduce((r, [k, d], j) => (S.on(k, d) ? j + ez(S, k, 18, d) * 0 : r), 0);
  const deepest = spineAt.filter(([k, d]) => S.on(k, d)).length - 1;
  const flow = deepest <= 0 ? 0 : yj(deepest) + BH / 2 * ez(S, spineAt[deepest][0], 16);
  const basin = ez(S, 'neither', 18), done = ez(S, 'done', 14);
  void reach;
  const STONE = 870;
  return (
    <>
      <QStrip k={3} shrink text={<>Draw the search tree for <span style={{fontFamily: MONO}}>?- {V.trees.w1.q}.</span></>} />
      <SvgBox>
        {/* the stream (illustration), faint, behind the tree */}
        {flow > 0 ? <line x1={BX} y1={yj(0) + BH} x2={BX} y2={flow} stroke={rgba(C.water, 0.32)} strokeWidth={30} strokeLinecap="round" /> : null}
        {basin > 0 ? <ellipse cx={BX} cy={yj(4) + BH + 70} rx={120 * basin} ry={34 * basin} fill={rgba(C.water, 0.32)} stroke={rgba(C.water, 0.5)} strokeWidth={2} /> : null}
        {basin > 0 ? <text x={BX + 140} y={yj(4) + BH + 80} fill={rgba(C.water, 0.9)} fontFamily={FONT} fontWeight={600} fontSize={20} opacity={basin}>basin, no outlet</text> : null}
        {/* edges down the spine */}
        {spine.slice(1).map((n, j) => {
          const [k, d] = spineAt[j + 1]; const p = ez(S, k, 14, d - 6);
          return p > 0 ? <g key={j}>
            <line x1={BX} y1={yj(j) + BH} x2={BX} y2={lerp(yj(j) + BH, yj(j + 1), p)} stroke={C.slate} strokeWidth={3} />
            <text x={BX + 18} y={yj(j) + BH + 44} fill={C.teal} fontFamily={MONO} fontWeight={600} fontSize={22} opacity={p}>{n.rule ? `rule ${n.rule}: ` : ''}{n.edge}</text>
          </g> : null;
        })}
        {/* failed branches: a gully to a grey stone */}
        {fails.map((n, k) => {
          const [ck, d] = failAt[k]; const p = ez(S, ck, 16, d);
          if (p <= 0) return null;
          const y = failY(k), x0 = SX + 520, x1 = lerp(x0, STONE, p);
          const dry = k >= 3;
          return <g key={k}>
            {!dry ? <line x1={x0} y1={y} x2={x1} y2={y} stroke={rgba(C.water, 0.3)} strokeWidth={18} strokeLinecap="round" /> : null}
            <line x1={x0 - (k === 4 ? 0 : 0)} y1={y} x2={x1} y2={y} stroke={dry ? '#7a5a3c' : C.slate} strokeWidth={3} strokeDasharray={dry ? '6 6' : undefined} />
            <text x={x0 + 14} y={y - 12} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={21} opacity={p}>rule {n.rule}{dry ? ' (dry)' : ''}</text>
            {p > 0.9 ? <g>
              <rect x={STONE} y={y - 24} width={300} height={48} rx={22} fill="#77746c" stroke="#4d4b45" strokeWidth={3} />
              <text x={STONE + 150} y={y + 9} fill="#f1efe8" fontFamily={MONO} fontWeight={700} fontSize={23} textAnchor="middle">✗ {n.reason}</text>
            </g> : null}
          </g>;
        })}
      </SvgBox>
      {/* the goal nodes */}
      {spine.map((n, j) => {
        const [k, d] = spineAt[j]; if (!S.on(k, d)) return null;
        const p = S.sp(k, d);
        return <div key={j} style={{position: 'absolute', left: SX, top: yj(j), height: BH, padding: '0 20px', display: 'flex', alignItems: 'center', boxSizing: 'border-box', borderRadius: 14, background: C.panel2, border: `2.5px solid ${j === 0 ? C.amber : rgba(C.blue, 0.8)}`, fontFamily: MONO, fontSize: 26, fontWeight: 600, color: C.text, whiteSpace: 'pre', opacity: clamp01(p * 1.6), transform: `translateY(${(1 - p) * 20}px)`}}>{n.goals}</div>;
      })}
      <Pane x={1250} y={214} w={570} s={23} lines={[{t: queryText('q31'), at: 2}, {t: paneText('q31')[0], at: 'done', kind: 'end', c: C.red}]} />
      <Illus x={1520} y={890} t="stream: illustration" />
      <Answer x={1250} y={400} w={570} at="done" d={10} s={28}>One spine of four <span style={{fontFamily: MONO}}>member</span> goals, a failed branch off each; then <span style={{fontFamily: MONO}}>false.</span></Answer>
      {done > 0 ? <div style={{position: 'absolute', left: 1250, top: 600, width: 570, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: done}}>Every branch ends at a stone; none goes on, so the tree is finite.</div> : null}
    </>
  );
};

// ================================================================ S0403 P3-Q2
export const S0403: React.FC = () => (
  <>
    <QCard k={3} s={42} ty={120} paras={[
      {at: 2, pre: LST.member, notes: MEMNOTES, s: 44, gap: 34, inst: true},
      {at: 'q', runs: ['Now draw the search tree for the same two goals in the other order:'], gap: 22},
      {at: 'q', d: 50, pre: '?- ' + V.trees.w2.q + '.', s: 44},
    ]} />
    <Ring {...RING} />
  </>
);

// ================================================================ S0404 P3-W2: an infinite tree (a stalactite)
export const S0404: React.FC = () => {
  const S = useS();
  const spine = W2.filter(n => n.kind === 'goal');                    // root + three deeper member goals
  const cands = W2.filter(n => n.kind === 'fail');                    // the four rule-1 candidates
  const more = W2.find(n => n.kind === 'more') as TreeNode;
  const SPX = 230, ROOF = 236, FLOOR = 800;
  const yb = (i: number) => 292 + 120 * i;                             // branch row of level i
  const xi = (i: number) => 1060 + 190 * i;                            // where level i's drip falls
  const spineAt: [K, number][] = [[0, 0], ['r2', 0], ['deep', 0], ['long', 0]];
  const dripAt: [K, number][] = [['r1', 0], ['f2', -26], ['deep', 26], ['long', 16]];
  const splashAt: [K, number][] = [['f1', 0], ['f2', 0], ['f3', 0], ['long', 44]];
  const nev = ez(S, 'never', 60);
  const levels = spineAt.filter(([k, d]) => S.on(k, d)).length;
  const tip = yb(0) + 40 + [1, 2, 3].reduce((a, i) => a + 120 * ez(S, spineAt[i][0], 16, spineAt[i][1]), 0) + nev * nev * 520;
  void levels;
  const blur = ez(S, 'never', 40, 10);
  const tree = (
    <svg width={1780} height={850} viewBox="100 180 1780 850" style={{position: 'absolute', left: 0, top: 0}}>
      {/* cave roof and floor */}
      <path d="M100,180 L1880,180 L1880,226 C1700,240 1500,222 1300,238 C1000,250 700,226 400,240 C260,246 180,232 100,236 Z" fill="#3b3a35" />
      <line x1={100} y1={FLOOR} x2={1880} y2={FLOOR} stroke="#55534b" strokeWidth={4} />
      <text x={110} y={FLOOR + 30} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={20}>cave floor</text>
      {/* the stalactite: the spine of member goals */}
      <path d={`M${SPX - 34},${ROOF - 6} L${SPX + 34},${ROOF - 6} L${SPX + 8},${tip} L${SPX},${tip + 22} L${SPX - 8},${tip} Z`} fill="#8d877a" stroke="#5f5a50" strokeWidth={3} />
      <text x={SPX + 50} y={222} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>{spine[0].goals}</text>
      {spine.slice(1).map((n, j) => {
        const i = j + 1; const [k, d] = spineAt[i]; const p = ez(S, k, 14, d);
        return p > 0 ? <g key={i} opacity={p}>
          <text x={SPX + 48} y={yb(i - 1) + 44} fill={C.teal} fontFamily={MONO} fontWeight={600} fontSize={21}>rule 2: {n.edge}</text>
          <text x={SPX + 48} y={yb(i) - 14} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={23}>{n.goals}</text>
        </g> : null;
      })}
      {cands.map((n, i) => {
        const [dk, dd] = dripAt[i]; const [sk, sd] = splashAt[i];
        const pb = ez(S, dk, 14, dd); if (pb <= 0) return null;
        const fall = ez(S, dk, 26, dd + 12);
        const hit = S.at(sk, sd) <= S.f;
        const x = xi(i), y0 = yb(i);
        const cand = n.goals.split(' = ')[0];
        return <g key={i}>
          <line x1={SPX + 10} y1={y0} x2={lerp(SPX + 10, x, pb)} y2={y0} stroke={C.slate} strokeWidth={3} />
          <text x={x} y={y0 - 14} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={23} textAnchor="end" opacity={pb}>{n.goals}</text>
          <text x={x - 10} y={y0 + 30} fill={C.dim} fontFamily={MONO} fontWeight={600} fontSize={19} textAnchor="end" opacity={pb}>rule 1: {n.edge}</text>
          {!hit ? <g transform={`translate(${x},${lerp(y0 + 10, FLOOR - 30, fall)})`}>
            <path d="M0,-18 C10,-4 12,6 0,12 C-12,6 -10,-4 0,-18 Z" fill={rgba(C.water, 0.9)} />
            <text x={14} y={6} fill={C.water} fontFamily={MONO} fontSize={18} fontWeight={700}>{cand}</text>
          </g> : null}
          {hit ? <g>
            <ellipse cx={x} cy={FLOOR - 4} rx={30 + 30 * lin(S, sk, 12, sd)} ry={8} fill="none" stroke={rgba(C.water, 0.8 * (1 - lin(S, sk, 14, sd)))} strokeWidth={3} />
            <rect x={x - 82} y={FLOOR - 20} width={164} height={44} rx={20} fill="#77746c" stroke="#4d4b45" strokeWidth={3} />
            <text x={x} y={FLOOR + 10} fill="#f1efe8" fontFamily={MONO} fontWeight={700} fontSize={21} textAnchor="middle">✗ {n.reason}</text>
          </g> : null}
        </g>;
      })}
      {S.on('never') ? <text x={SPX + 48} y={yb(3) + 44} fill={C.teal} fontFamily={MONO} fontWeight={600} fontSize={21} opacity={lin(S, 'never', 10)}>rule {more.rule}: {more.goals} goes on, and on</text> : null}
    </svg>
  );
  return (
    <>
      <QStrip k={3} shrink text={<>Draw the search tree for <span style={{fontFamily: MONO}}>?- {V.trees.w2.q}.</span></>} />
      <div style={{position: 'absolute', left: 100, top: 180, width: 1780, height: 850}}>
        {blur > 0
          ? <Fx w={1780} h={850} effects={[radialProgressiveBlur({center: [(SPX - 100) / 1780, 0], width: 10.0, height: 2.0, start: 0.8, startBlur: 0, endBlur: 28 * blur})]}>{tree}</Fx>
          : tree}
      </div>
      <Pane x={1240} y={194} w={580} s={22} lines={[{t: queryText('q32'), at: 2}, {t: '', at: 'never', d: 20, kind: 'cursor', mark: 'no reply'}]} />
      <Illus x={1500} y={330} t="stalactite: illustration" />
      <Answer x={360} y={920} at="box" s={26}>An infinite tree: every left branch fails, the right branch goes on for ever. No answer.</Answer>
    </>
  );
};

// ================================================================ S0405 P3-W3: same goals, other order (net and line)
export const S0405: React.FC = () => {
  const S = useS();
  const COLS = [{x: 420, w: 690}, {x: 1130, w: 690}];
  const nMember = W1.filter(n => n.goals.startsWith('member')).length;
  const rows: [string, React.ReactNode, React.ReactNode][] = [
    ['Logic', <>X is <span style={{fontFamily: MONO}}>[1,2,3]</span> and a is in X</>, 'the same'],
    [`member`, <><b>tests</b> a known list</>, <><b>generates</b> lists without end</>],
    ['Tree', `finite, ${nMember} member goals`, 'infinite'],
    ['Answer', <span style={{fontFamily: MONO}}>{paneText('q31')[0]}</span>, 'none: runs forever'],
  ];
  const net = ez(S, 'test', 18), line = ez(S, 'gen', 18);
  const fish = [1, 2, 3];
  const check = (i: number) => ez(S, 'test', 8, 20 + i * 14);
  const setDown = ez(S, 'test', 16, 72);
  const cands = W2.filter(n => n.kind === 'fail').map(n => n.goals.split(' = ')[0]);
  const t = S.on('gen') ? (S.f - S.at('gen', 20)) : -1;
  const ci = t < 0 ? -1 : Math.floor(t / 34), ph = t < 0 ? 0 : (t % 34) / 34;
  const PY = 196, PH = 170;
  return (
    <>
      <QStrip k={3} shrink text="The same two goals, in the two orders" />
      {/* pictures above the two columns */}
      <SvgBox>
        {/* left: callback of the stream, becoming a hauled-in net */}
        <g opacity={1 - net}>
          <line x1={COLS[0].x + 300} y1={PY + 10} x2={COLS[0].x + 300} y2={PY + 120} stroke={rgba(C.water, 0.5)} strokeWidth={16} strokeLinecap="round" />
          <ellipse cx={COLS[0].x + 300} cy={PY + 136} rx={60} ry={16} fill={rgba(C.water, 0.4)} />
          <text x={COLS[0].x + 380} y={PY + 80} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>callback: the stream</text>
        </g>
        {net > 0 ? <g opacity={net} transform={`translate(0,${setDown * 20})`}>
          <path d={`M${COLS[0].x + 170},${PY + 40} Q${COLS[0].x + 345},${PY + 220} ${COLS[0].x + 520},${PY + 40}`} fill={rgba('#cdbb8f', 0.15)} stroke="#cdbb8f" strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={COLS[0].x + 200 + i * 56} y1={PY + 50} x2={COLS[0].x + 240 + i * 40} y2={PY + 140} stroke={rgba('#cdbb8f', 0.5)} strokeWidth={2} />)}
          {fish.map((f, i) => {
            const fx = COLS[0].x + 260 + i * 85, fy = PY + 96; const c = check(i);
            return <g key={i}>
              <path d={`M${fx - 30},${fy} C${fx - 10},${fy - 22} ${fx + 20},${fy - 18} ${fx + 30},${fy} C${fx + 20},${fy + 18} ${fx - 10},${fy + 22} ${fx - 30},${fy} Z M${fx + 28},${fy} L${fx + 44},${fy - 12} L${fx + 44},${fy + 12} Z`} fill={c > 0 ? '#9aa3ad' : '#b9c6d2'} stroke="#56606a" strokeWidth={2} />
              <text x={fx - 2} y={fy + 9} fill="#1b2026" fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">{f}</text>
              {c > 0 ? <text x={fx} y={fy - 30} fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={20} textAnchor="middle" opacity={c}>≠ a</text> : null}
            </g>;
          })}
          {setDown > 0 ? <text x={COLS[0].x + 560} y={PY + 110} fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={setDown}>{paneText('q31')[0]}</text> : null}
          <text x={COLS[0].x + 20} y={PY + 30} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>a net, hauled in</text>
        </g> : null}
        {/* right: callback of the stalactite, becoming a fishing line */}
        <g opacity={1 - line}>
          <path d={`M${COLS[1].x + 270},${PY + 6} L${COLS[1].x + 330},${PY + 6} L${COLS[1].x + 300},${PY + 140} Z`} fill="#8d877a" />
          <text x={COLS[1].x + 360} y={PY + 80} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>callback: the stalactite</text>
        </g>
        {line > 0 ? <g opacity={line}>
          <path d={`M${COLS[1].x},${PY + PH - 30} Q${COLS[1].x + 345},${PY + PH - 46} ${COLS[1].x + 690},${PY + PH - 30} L${COLS[1].x + 690},${PY + PH} L${COLS[1].x},${PY + PH} Z`} fill={rgba(C.water, 0.35)} />
          <line x1={COLS[1].x + 40} y1={PY + PH - 20} x2={COLS[1].x + 200} y2={PY + 20} stroke="#8a6142" strokeWidth={6} strokeLinecap="round" />
          {(() => {
            const up = ci >= 0 ? Math.sin(Math.PI * Math.min(1, ph * 1.4)) : 0;
            const hx = COLS[1].x + 420, hy = lerp(PY + PH - 20, PY + 60, up);
            const c = ci >= 0 ? cands[ci % cands.length] + (ci >= cands.length ? '' : '') : '';
            return <g>
              <path d={`M${COLS[1].x + 200},${PY + 20} Q${COLS[1].x + 330},${PY + 10} ${hx},${hy}`} stroke="#d8d2c0" strokeWidth={2} fill="none" />
              {ci >= 0 && up > 0.15 ? <g>
                <rect x={hx - 10} y={hy - 4} width={c.length * 13 + 20} height={36} rx={8} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={2} />
                <text x={hx} y={hy + 22} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={21}>{c}</text>
                {ph > 0.45 ? <text x={hx + c.length * 13 + 24} y={hy + 24} fill={C.red} fontFamily={FONT} fontWeight={900} fontSize={30}>✗</text> : null}
              </g> : null}
            </g>;
          })()}
          <text x={COLS[1].x + 690} y={PY + 30} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>a line, cast again and again</text>
        </g> : null}
      </SvgBox>
      {/* the table */}
      <div style={{position: 'absolute', left: 100, top: 382, width: 1720}}>
        <div style={{display: 'flex', fontFamily: MONO, fontSize: 25, fontWeight: 700, color: C.gold, paddingBottom: 8, borderBottom: `2px solid ${C.line}`}}>
          <div style={{width: 320}} /><div style={{width: 710}}>{V.trees.w1.q}</div><div style={{width: 690}}>{V.trees.w2.q}</div>
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', height: 58, borderBottom: `1px solid ${rgba(C.line, 0.7)}`, fontFamily: FONT, fontSize: 27, color: C.text, opacity: lin(S, 0, 12, 10 + i * 8)}}>
            <div style={{width: 320, fontWeight: 800, color: C.teal, fontFamily: i === 1 ? MONO : FONT}}>{r[0]}</div>
            <div style={{width: 710}}>{r[1]}</div><div style={{width: 690}}>{r[2]}</div>
          </div>
        ))}
      </div>
      <Pane x={COLS[0].x} y={680} w={690} s={21} title="checked: a member present" lines={[runLine('q31_2', 'two', 0, 32)]} />
      <Pane x={COLS[1].x} y={680} w={690} s={21} title="checked: a member present" lines={[{...runLine('q32_2', 'two', 10, 32)}, {t: '', at: 'two', d: 60, kind: 'cursor', mark: 'the line is still out'}]} />
      <Illus x={100} y={250} />
      <Answer x={100} y={808} w={1720} at="box" s={26}>The same goals in another order: bind X first and <span style={{fontFamily: MONO}}>member</span> tests; leave X open and <span style={{fontFamily: MONO}}>member</span> generates forever.</Answer>
      <Banner at="take" s={24}>Conjunction is symmetric in logic, not in Prolog: put the goal that binds variables before the goal that would generate them.</Banner>
    </>
  );
};
