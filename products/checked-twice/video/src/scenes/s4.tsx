// Scenes for section 4: The Kernel's logic (S4-1 … S4-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Badge, Bug, Ladder, ladderGeo, EvCard, Rig, RRow, Verdict, lerp, clamp01, bump, mix, txt, KW, GOLD} from '../motifs';

// ------------------------------------------------------------ S4-1: one edge per tool on every function tile
const FN = ['select', 'start', 'lock', 'unlock', 'finish_top', 'serve_slot', 'plan_frame', 'response_applied', 'violation_applied'];
const KANI_T = [0, 2, 3, 6, 8, 9, 12, 13, 15, 17, 20, 22];
export const F17: React.FC = () => {
  const S = useS();
  const lift = S.ease('1.28s', 20);
  const shrink = S.ease('25.76s', 20);
  const tw = 222, th = 72, gx = 12, gy = 20;
  return (
    <>
      <H color={C.copper}>Nothing goes wrong in any function</H>
      <div style={{position: 'absolute', left: 100, top: 260, transform: `scale(${lerp(1, 0.82, shrink)})`, transformOrigin: '0 0'}}>
        {Array.from({length: 24}, (_, i) => {
          const r = Math.floor(i / 6), c = i % 6;
          const k = S.at('1.28s') + i;
          if (S.f < k) return null;
          const p = S.lin(k, 8);
          const ve = S.lin('9.44s', 6, r * 8 + c);
          const le = S.lin('18.80s', 6, r * 4 + c * 2);
          const ka = KANI_T.includes(i) ? S.lin('23.04s', 6, c * 2) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: c * (tw + gx), top: r * (th + gy) + (1 - lift) * 40, width: tw, height: th, opacity: p, boxSizing: 'border-box', borderRadius: 10,
              background: rgba(C.copper, 0.1), border: `2px solid ${rgba(C.copper, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(FN[i] && FN[i].length > 12 ? 21 : 24, 600, FN[i] ? C.text : C.dim, true)}}>
              {FN[i] || '…'}
              {ve > 0 ? <div style={{position: 'absolute', left: -2, top: -2, bottom: -2, width: 7, borderRadius: 4, background: C.verus, opacity: ve}} /> : null}
              {le > 0 ? <div style={{position: 'absolute', left: -2, right: -2, bottom: -2, height: 6, borderRadius: 3, background: C.lean, opacity: le}} /> : null}
              {ka > 0 ? <div style={{position: 'absolute', left: 4, right: 4, top: -6, height: 0, borderTop: `4px dashed ${C.kani}`, opacity: ka}} /> : null}
            </div>
          );
        })}
      </div>
      <Lb at="1.28s" d={20} x={100} y={640} s={24} c={C.dim} wt={600} mono out="25.76s">crates/rsk-logic</Lb>
      {([['hardware', '4.04s'], ['assembly', '4.80s']] as [string, string][]).map(([t, k], i) => S.on(k) ? (
        <div key={t} style={{position: 'absolute', left: 1540, top: 262 + i * 60, opacity: S.lin(k, 8) * (1 - shrink), ...txt(28, 700, C.dim), textDecoration: 'line-through', border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 10, padding: '2px 14px'}}>{t}</div>
      ) : null)}
      <Lb at="15.92s" x={1540} y={400} s={36} c={C.verus} wt={800} mono>353 verified</Lb>
      <Lb at="20.88s" x={1540} y={460} s={28} c={C.lean} wt={700}>each function returns</Lb>
      <Lb at="23.04s" x={1540} y={512} s={32} c={C.kani} wt={800} mono>17 harnesses</Lb>
      <Lb at="25.00s" x={1540} y={560} s={26} c={C.kani} wt={600}>at the demo's sizes</Lb>
      <div style={{position: 'absolute', left: 100, top: 700, display: 'flex', gap: 30}}>
        {([['verus', 'left edge: Verus', '9.44s'], ['lean', 'bottom edge: Lean', '18.80s'], ['kani', 'top edge, dashed: Kani', '23.04s']] as [string, string, string][]).map(([k, t, a]) => S.on(a) ? <div key={k} style={{opacity: S.lin(a, 8)}}><Badge k={k} t={t} s={24} /></div> : null)}
      </div>
      <EvCard x={1100} y={640} w={720} at="25.76s" ac="26.96s" ah="29.20s" aa="29.20s" file="31.36s" tray={1}
        claim="No Kernel function overflows, indexes out of range or panics, and every one keeps the invariant." how={['verus', 'lean', 'kani']} />
    </>
  );
};

// ------------------------------------------------------------ S4-2: the Ceiling Bar that holds H back once
const RUNG: Record<string, number> = {K: 280, H: 370, M: 480, L: 590};
const LANE: Record<string, number> = {H: 300, M: 420, L: 540};
const tX = (t: number) => 440 + t * 100;
export const F18: React.FC = () => {
  const S = useS();
  const bar = S.ease('12.24s', 18) * (1 - S.ease('18.40s', 14));
  const barY = lerp(RUNG.L - 22, RUNG.H - 30, bar);
  const blk = (lane: string, a: number, b: number, k: string, col: string, dur = 16, cs?: boolean) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, dur);
    return <rect x={tX(a)} y={LANE[lane] - 26} width={(b - a) * 100 * p} height={52} rx={6} fill={rgba(col, 0.75)} stroke={cs ? C.copper : 'none'} strokeWidth={cs ? 5 : 0} />;
  };
  const stackL = S.on('19.92s') && !S.on('21.84s');
  const stackM = S.on('20.88s') && !S.on('21.84s');
  return (
    <>
      <H color={C.copper}>The right Job runs</H>
      <Svg>
        <G at="0.80s">
          <line x1={150} y1={250} x2={150} y2={640} stroke={C.dim} strokeWidth={4} />
          <line x1={300} y1={250} x2={300} y2={640} stroke={C.dim} strokeWidth={4} />
          {Object.entries(RUNG).map(([k, y]) => (
            <g key={k}>
              <line x1={150} y1={y} x2={300} y2={y} stroke={k === 'K' ? C.copper : C.text} strokeWidth={4} />
              <Tx x={225} y={y - 12} s={26} c={k === 'K' ? C.copper : C.text}>{k === 'K' ? 'Kernel' : `${k} · ${({H: 6, M: 4, L: 2} as any)[k]}`}</Tx>
            </g>
          ))}
          {Object.entries(LANE).map(([k, y]) => (
            <g key={k}>
              <line x1={420} y1={y + 30} x2={1560} y2={y + 30} stroke={rgba(C.line, 1)} strokeWidth={3} />
              <Tx x={400} y={y + 10} s={30} c={C.text} a="end">{k}</Tx>
            </g>
          ))}
        </G>
        {S.on('4.24s') && !S.on('7.92s') ? <g opacity={S.lin('4.24s', 8)}><path d={`M70,${RUNG.L} l40,0`} stroke={C.text} strokeWidth={4} /><path d={`M112,${RUNG.L} l-14,-9 l0,18 Z`} fill={C.text} /><Tx x={60} y={RUNG.L - 16} s={24} c={C.text} a="start" mono>select</Tx></g> : null}
        {/* releases */}
        {[['L', 0.4, '9.12s'], ['H', 3, '13.80s'], ['M', 3.6, '13.80s']].map(([l, t, k]: any) => S.on(k) ? (
          <g key={l} opacity={S.lin(k, 8, l === 'M' ? 10 : 0)}><line x1={tX(t)} y1={LANE[l] + 30} x2={tX(t)} y2={LANE[l] - 40} stroke={C.amber} strokeWidth={4} /><path d={`M${tX(t)},${LANE[l] - 48} l-9,14 l18,0 Z`} fill={C.amber} /></g>
        ) : null)}
        {blk('L', 0.5, 2, '9.84s', C.text, 14)}
        {blk('L', 2, 4.5, '10.40s', C.text, 30, true)}
        {blk('H', 4.5, 6.5, '19.92s', C.text, 18)}
        {blk('M', 6.5, 8, '20.88s', C.text, 16)}
        {blk('L', 8, 9.6, '21.84s', C.text, 16)}
        {/* the Ceiling Bar on the priority ladder */}
        {S.on('12.24s') ? <rect x={130} y={barY} width={190} height={14} rx={7} fill={C.copper} opacity={S.lin('12.24s', 6) * (1 - S.lin('18.40s', 14, 10))} /> : null}
        {S.on('13.80s') ? <circle cx={225} cy={lerp(RUNG.L + 40, S.on('18.40s') ? RUNG.H : barY + 34, S.ease('13.80s', 16))} r={12} fill={C.amber} /> : null}
        {/* the wait bracket */}
        {S.on('15.84s') ? <g opacity={S.lin('15.84s', 8)}><path d={`M${tX(3)},${LANE.H - 46} l0,-10 L${tX(4.5)},${LANE.H - 56} l0,10`} fill="none" stroke={C.amber} strokeWidth={4} /></g> : null}
        {/* the stack column */}
        <G at="19.92s">
          <rect x={1620} y={300} width={200} height={300} rx={12} fill="none" stroke={C.dim} strokeWidth={3} />
          {stackL ? <rect x={1640} y={530} width={160} height={52} rx={8} fill={rgba(C.text, 0.75)} /> : null}
          {stackL ? <Tx x={1720} y={566} s={28} c={C.bg}>L</Tx> : null}
          {stackM ? <rect x={1640} y={466} width={160} height={52} rx={8} fill={rgba(C.text, 0.5)} /> : null}
          {stackM ? <Tx x={1720} y={502} s={28} c={C.bg}>M</Tx> : null}
        </G>
      </Svg>
      <Lb at="10.40s" x={tX(2)} y={LANE.L + 40} s={24} c={C.copper} wt={700}>Critical Section</Lb>
      <Lb at="12.24s" x={60} y={660} s={24} c={C.copper} wt={700}>Ceiling Bar</Lb>
      <Lb at="15.84s" x={tX(3)} y={LANE.H - 100} s={24} c={C.amber} wt={700}>blocked once{S.on('18.40s') ? ', by one lower Critical Section, never more' : ''}</Lb>
      <Lb at="24.72s" x={1620} y={610} s={24} c={C.text} wt={700}>last in, first out</Lb>
      <div style={{position: 'absolute', left: 440, top: 640, display: 'flex', gap: 16}}>
        {['select', 'start', 'lock', 'unlock', 'finish_top'].map((f, i) => S.on('26.80s', i * 3) ? (
          <div key={f} style={{opacity: S.lin('26.80s', 8, i * 3), display: 'flex', alignItems: 'center', gap: 8, borderRadius: 12, border: `2px solid ${rgba(C.copper, 0.7)}`, background: rgba(C.copper, 0.1), padding: '6px 14px', ...txt(26, 700, C.text, true)}}>
            {f}{S.on('29.68s', i * 2) ? <span style={{color: C.verus}}>✓</span> : null}{S.on('32.64s', i * 2) ? <span style={{color: C.lean}}>✓</span> : null}
          </div>
        ) : null)}
      </div>
      {[['the dispatched Task is the selected one, and eligible', 0], ['blocked at most once, by one lower Critical Section', 1], ['preempted Jobs come back last in, first out', 2]].map(([c, i]: any) => (
        <EvCard key={i} x={100 + i * 580} y={740} w={560} s={24} at="33.56s" d={i} ac="33.56s" ah="33.56s" aa="33.56s" file="35.20s" tray={2 + i} claim={c} how={['verus', 'lean']} />
      ))}
    </>
  );
};

// ------------------------------------------------------------ S4-3: a peg left by each lock, on which its unlock lands
const LV = [0, 4, 6, 4, 0];
const ST_KEYS = ['2.72s', '5.28s', '6.16s', '7.24s', '8.08s'];
export const F19: React.FC = () => {
  const S = useS();
  const bx = (i: number) => 140 + i * 340, BY = 330, BW = 220, BHt = 200;
  const gy = (v: number) => BY + BHt - 20 - v * 20;
  const pegs: [number, number, string][] = [[1, 0, '5.28s'], [2, 4, '6.16s']];
  return (
    <>
      <H color={C.copper}>Over a whole run</H>
      <Svg>
        {/* ghost history above */}
        {S.on('15.92s') ? <g opacity={S.lin('15.92s', 10)}>
          {LV.map((_, i) => <rect key={i} x={bx(i)} y={262} width={BW} height={44} rx={8} fill="none" stroke={C.verus} strokeWidth={3} strokeDasharray="4 6" />)}
        </g> : null}
        {LV.map((v, i) => {
          const k = i === 0 ? '1.04s' : '2.72s';
          if (!S.on(k, i * 3)) return null;
          const cur = i === 0 ? 0 : S.on(ST_KEYS[i]) ? v : LV[i - 1];
          return (
            <g key={i} opacity={S.lin(k, 8, i * 3)}>
              <rect x={bx(i)} y={BY} width={BW} height={BHt} rx={14} fill={C.panel} stroke={rgba(C.text, 0.4)} strokeWidth={2.5} />
              <rect x={bx(i) + 90} y={BY + 20} width={40} height={BHt - 40} rx={6} fill={rgba(C.copper, 0.08)} stroke={rgba(C.copper, 0.6)} strokeWidth={2} />
              <rect x={bx(i) + 90} y={gy(cur)} width={40} height={BY + BHt - 20 - gy(cur)} rx={6} fill={rgba(C.copper, 0.7)} />
              <Tx x={bx(i) + 170} y={gy(cur) + 10} s={28} c={C.copper} mono>{cur}</Tx>
            </g>
          );
        })}
        {/* pegs left by each lock, landed on by each unlock */}
        {pegs.map(([i, lvl, k], n) => {
          if (!S.on(k)) return null;
          const landBox = n === 0 ? 4 : 3, landK = n === 0 ? '8.08s' : '7.24s';
          const lit = S.on(landK) ? 1 : 0;
          const pulse = bump(S.lin('12.80s', 14));
          return (
            <g key={n} opacity={S.lin(k, 8)}>
              <path d={`M${bx(i) + 86},${gy(lvl)} l-22,-10 l0,20 Z`} fill={lit ? C.green : C.text} />
              {lit ? <path d={`M${bx(landBox) + 86},${gy(lvl)} l-22,-10 l0,20 Z`} fill={C.green} /> : null}
              {lit ? <circle cx={bx(landBox) + 75} cy={gy(lvl)} r={18 + 10 * pulse} fill="none" stroke={C.green} strokeWidth={3} /> : null}
            </g>
          );
        })}
        {/* matching arcs, below the row */}
        <G at="12.08s">
          <path d={`M${bx(0) + 300},540 C${bx(0) + 300},640 ${bx(3) + 280},640 ${bx(3) + 280},540`} fill="none" stroke={C.copper} strokeWidth={4} />
          <path d={`M${bx(1) + 300},540 C${bx(1) + 300},600 ${bx(2) + 280},600 ${bx(2) + 280},540`} fill="none" stroke={C.copper} strokeWidth={4} strokeDasharray="10 6" />
        </G>
        {/* induction: holds here, so holds after the next step */}
        {S.on('18.76s') ? LV.slice(0, 4).map((_, i) => S.on('18.76s', i * 6) ? (
          <Arrow key={i} x1={bx(i) + 120} y1={690} x2={bx(i + 1) + 100} y2={690} at="18.76s" d={i * 6} color={C.lean} w={4} bend={-30} />
        ) : null) : null}
      </Svg>
      {['lock A', 'lock B', 'unlock B', 'unlock A'].map((t, i) => <Lb key={t} at={ST_KEYS[i + 1]} x={bx(i) + 228} y={BY + 70} s={22} c={C.text} wt={700} mono w={110} center>{t}</Lb>)}
      <Lb at="12.08s" x={bx(1) + 300} y={560} s={22} c={C.copper} wt={700}>B</Lb>
      <Lb at="12.08s" x={bx(0) + 300} y={616} s={22} c={C.copper} wt={700}>A</Lb>
      <Lb at="9.36s" x={100} y={560} s={24} c={C.dim} wt={600} w={300} wrap out="13.76s">every unlock restores the Ceiling its lock found</Lb>
      <Lb at="15.92s" x={bx(4) + 236} y={266} s={24} c={C.verus} wt={700}>ghost history</Lb>
      <Lb at="18.76s" x={100} y={720} s={26} c={C.lean} wt={700}>Lean, by induction: holds here, so holds after the next step</Lb>
      <EvCard x={100} y={790} w={820} s={26} at="23.44s" ac="23.44s" ah="23.44s" aa="23.44s" claim="The System Ceiling is restored by the unlock that matches a lock." how={['verus', 'lean']} />
      <EvCard x={960} y={790} w={860} s={26} at="25.20s" ac="25.20s" ah="25.20s" aa="28.08s" claim="No deadlock." how={['verus', 'lean']} assumes={<>what the boot's own <span style={{fontFamily: MONO}}>Config::validate</span> checks</>} />
    </>
  );
};

// ------------------------------------------------------------ S4-4: pause; two nets on two shelves
export const F20: React.FC = () => {
  const S = useS();
  const LX = 1180, LY = 330;
  const geo = {x: LX, y: LY, w: 440, sh: 66, g: 30};
  const L = ladderGeo(geo);
  const net = (y: number, c: string, p: number) => p > 0 ? (
    <g opacity={p}>
      {Array.from({length: 12}, (_, i) => <line key={i} x1={LX + i * 40} y1={y} x2={LX + i * 40 + 30} y2={y + 22} stroke={c} strokeWidth={2.5} />)}
      {Array.from({length: 12}, (_, i) => <line key={'b' + i} x1={LX + i * 40 + 30} y1={y} x2={LX + i * 40} y2={y + 22} stroke={c} strokeWidth={2.5} />)}
      <line x1={LX} y1={y} x2={LX + 470 * p} y2={y} stroke={c} strokeWidth={3} />
    </g>
  ) : null;
  const fall = S.ease('22.75s', 40);
  const slipY = lerp(220, L.top(3) + L.sh + 4, fall);
  return (
    <>
      <H color={C.amber}>Pause: why prove it twice?</H>
      <Ring x={1760} y={190} />
      <In at="0.24s" x={100} y={260} w={920} h={330}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), padding: '28px 34px'}}>
          {([['Every Kernel function is already proved,', '0.96s'], ['by Verus, to return.', '3.20s'], ['Why prove the same thing again,', '5.60s'], ['in Lean?', '8.40s']] as [string, string][]).map(([t, k]) => S.on(k) ? (
            <div key={t} style={{...txt(42, 700, C.text), opacity: S.lin(k, 8), marginBottom: 10}}>{t}</div>
          ) : null)}
        </div>
      </In>
      {([['The two proofs read different text.', '16.51s', C.text], ['Verus reads the source.', '18.03s', C.verus], ['Lean reads what the compiler made of it.', '20.03s', C.lean], ['A mistake would have to slip past both.', '22.75s', C.text]] as [string, string, string][]).map(([t, k, c], i) => (
        <Lb key={t} at={k} x={100} y={650 + i * 70} s={34} c={c} wt={700}>{t}</Lb>
      ))}
      <Svg>
        <G at="16.51s"><Ladder {...geo} names fs={28} /></G>
        {net(L.top(3) + L.sh + 4, C.verus, S.ease('18.03s', 16))}
        {net(L.top(2) + L.sh + 4, C.lean, S.ease('20.03s', 16))}
        {S.on('22.75s') ? <g transform={`translate(${LX + 220},${slipY}) rotate(${fall * 30})`}><rect x={-22} y={-14} width={44} height={28} rx={4} fill={C.red} /></g> : null}
      </Svg>
      <Illus x={LX + 260} y={250} t="illustration" at="22.75s" />
      <Lb at="27.11s" x={LX + 480} y={L.top(3) + L.sh - 6} s={24} c={C.verus} wt={700}>Verus · Z3</Lb>
      <Lb at="27.11s" x={LX + 480} y={L.top(2) + L.sh - 6} s={24} c={C.lean} wt={700}>Lean's kernel</Lb>
    </>
  );
};

// ------------------------------------------------------------ S4-5: concrete tables paired with abstract maps; the self-test
export const F21: React.FC = () => {
  const S = useS();
  const pass = S.ease('3.40s', 24);
  const rows = ['[0]  3   0x0000_2EE0', '[1]  —   —', '[2]  5   0x0000_4E20', '[3]  1   0x0000_07D0'];
  const map = ['task 3 ↦ 12000', 'task 5 ↦ 20000', 'task 1 ↦ 2000'];
  const join: [number, number][] = [[0, 0], [2, 1], [3, 2]];
  return (
    <>
      <H color={C.copper}>Boot validation, and the smoke test</H>
      <Svg>
        <G at="3.40s">
          <rect x={430} y={250} width={16} height={180} rx={6} fill={C.dim} />
          <rect x={530} y={250} width={16} height={180} rx={6} fill={C.dim} />
        </G>
      </Svg>
      <In at="3.40s" x={lerp(100, 360, pass)} y={290} w={420} h={100} from="fade">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${S.on('4.96s') ? C.green : C.copper}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true)}}>ok ==&gt; self.wf()</div>
      </In>
      <Lb at="4.96s" x={800} y={310} s={28} c={C.green} wt={700}>well formed</Lb>
      {/* slot table and its abstract map */}
      <In at="6.72s" x={100} y={500} w={420}>
        <div style={{borderRadius: 12, border: `2px solid ${C.copper}`, background: '#10141c', padding: '8px 0'}}>
          {rows.map(r => <div key={r} style={{...txt(24, 500, C.text, true), whiteSpace: 'pre', padding: '6px 16px', height: 32}}>{r}</div>)}
        </div>
      </In>
      <In at="11.52s" x={680} y={520} w={340}>
        <div style={{borderRadius: 12, border: `2px dashed ${C.verus}`, padding: '8px 16px'}}>
          <div style={{...txt(24, 700, C.verus, true)}}>{'{task ↦ instant}'}</div>
          {map.map(r => <div key={r} style={{...txt(24, 500, C.text, true), marginTop: 6}}>{r}</div>)}
        </div>
      </In>
      <Svg>
        {join.map(([a, b], i) => <Arrow key={i} x1={520} y1={530 + a * 44} x2={676} y2={575 + b * 36} at="12.00s" d={i * 4} color={C.verus} w={3} head={false} />)}
      </Svg>
      <In at="12.48s" x={100} y={760} w={920}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <div style={{borderRadius: 12, border: `2px solid ${C.copper}`, background: '#10141c', padding: '10px 16px', ...txt(24, 500, C.text, true)}}>event log: e₁ e₂ e₃ …</div>
          <div style={{...txt(30, 700, C.verus)}}>↔</div>
          <div style={{borderRadius: 12, border: `2px dashed ${C.verus}`, padding: '10px 16px', ...txt(24, 600, C.text, true)}}>[e₁, e₂, …]</div>
        </div>
      </In>
      <Illus x={100} y={850} t="for example" at="6.72s" />
      {/* the self-test */}
      <Rig x={1100} y={300} w={720} h={520} at="16.24s" cmd="cargo xtask hil">
        <div style={{padding: '18px 0'}}>
          <RRow at="18.08s" k="3 boards found" v="✓" s={28} />
          <RRow at="20.24s" k="read-back hashes = manifest" v="✓" s={28} />
          <RRow at="22.16s" k="RSK-OK in 9.4 s" v="✓" s={28} />
          <RRow at="22.88s" k="11 pulse Releases" v="✓" s={28} />
          <div style={{padding: '30px 22px'}}><Verdict at="22.88s" d={6} date="2026-11-16" /></div>
        </div>
      </Rig>
      <Lb at="16.24s" x={1100} y={250} s={26} c={C.slate} wt={700}>the self-test</Lb>
    </>
  );
};
