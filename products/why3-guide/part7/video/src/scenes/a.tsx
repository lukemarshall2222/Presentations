// Chapters 0 and 1: opening; records.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Illus, Code, W, Lb, Note, ChipAt, GoalChip, lerp, clamp01, useBump, CombSvg, CELLS, FAM, type Cell, type CellState, miniTf, MiniComb, mix} from './_shared';
import {TRACE, H_FAIL_STATE} from '../model';

// ---------------------------------------------------------------- S0001 A file is a list of modules
const SHOP = `module Shop
  use int.Int
  type item = { price: int; qty: int }
  function cost (i: item) : int = i.price * i.qty
  lemma free: forall i: item. i.qty = 0 -> cost i = 0
  let total (i: item) : int
    ensures { result = cost i }
  = i.price * i.qty
end`;
type SpineE = {k: string; c: string; line?: number; cue?: string};
/** The keyword spine, in the order the narration lists the keywords. line: the code line it lifts out of. */
export const SPINE: SpineE[] = [
  {k: 'type', c: C.teal, line: 3}, {k: 'constant', c: C.violet, cue: 'logic'}, {k: 'function', c: C.violet, line: 4}, {k: 'predicate', c: C.violet, cue: 'logic'},
  {k: 'axiom', c: C.violet, cue: 'logic'}, {k: 'lemma', c: C.violet, line: 5}, {k: 'goal', c: C.violet, cue: 'logic'},
  {k: 'let', c: C.blue, line: 6}, {k: 'val', c: C.blue, cue: 'prog'}, {k: 'exception', c: C.blue, cue: 'prog'},
  {k: 'use', c: C.slate, line: 2}, {k: 'clone', c: C.slate, cue: 'mods'}, {k: 'scope', c: C.slate, cue: 'mods'},
];
export const SP = {x: 100, y0: 236, dy: 55, w: 230, h: 46};
const CODE0 = {x: 560, y: 290, s: 32};
const lineY = (i: number) => CODE0.y + 2 + 18 + (i - 0.5) * CODE0.s * 1.38;   // centre of 1-based line i
const kwX = CODE0.x + 2 + 26 + 2 * CODE0.s * 0.6;
export const SpineBox: React.FC<{e: SpineE; i: number; o?: number; ghost?: boolean; x?: number; y?: number; glow?: number}> = ({e, i, o = 1, ghost, x, y, glow = 0}) => (
  <div style={{position: 'absolute', left: x ?? SP.x, top: y ?? SP.y0 + i * SP.dy, width: SP.w, height: SP.h, boxSizing: 'border-box', borderRadius: 10, opacity: o,
    border: `2.5px ${ghost ? 'dashed' : 'solid'} ${rgba(e.c, ghost ? 0.6 : 0.95)}`, background: rgba(e.c, ghost ? 0.05 : 0.16 + 0.3 * glow), display: 'flex', alignItems: 'center', paddingLeft: 18,
    fontFamily: MONO, fontWeight: 700, fontSize: 28, color: ghost ? rgba(e.c, 0.85) : e.c}}>{e.k}</div>
);
export const S0001: React.FC = () => {
  const S = useS();
  const dim = S.lin('lift', 14);
  const bump = useBump();
  return (
    <>
      <In at="code" x={0} y={100} w={1920} from="fade"><T s={64} w={800} center>Types You Declare</T></In>
      <In at="code" d={4} x={CODE0.x} y={CODE0.y} from="fade">
        <div style={{opacity: 1 - 0.62 * dim}}><Code code={SHOP} size={CODE0.s} /></div>
      </In>
      <Illus x={1580} y={CODE0.y - 46} at="code" d={8} />
      <Svg>
        {SPINE.map((e, i) => e.line ? (
          <line key={e.k} x1={SP.x + SP.w + 4} y1={SP.y0 + i * SP.dy + SP.h / 2} x2={kwX - 8} y2={lineY(e.line)} stroke={rgba(e.c, 0.6)} strokeWidth={2.5}
            opacity={S.lin('lift', 12, 26 + i)} />
        ) : null)}
      </Svg>
      {SPINE.map((e, i) => {
        if (e.line) {
          const p = S.ease('lift', 26, i);
          if (p <= 0) return null;
          const x = lerp(kwX - 18, SP.x, p), y = lerp(lineY(e.line) - SP.h / 2, SP.y0 + i * SP.dy, p);
          return <SpineBox key={e.k} e={e} i={i} x={x} y={y} o={Math.min(1, p * 3)} glow={bump('promise', 0, i * 2)} />;
        }
        const st = SPINE.filter(s => s.cue === e.cue).indexOf(e);
        return S.on(e.cue!, st * 5) ? <SpineBox key={e.k} e={e} i={i} ghost o={S.lin(e.cue!, 12, st * 5)} glow={bump('promise', 0, i * 2)} /> : null;
      })}
      <Lb at="lift" d={30} x={SP.x + SP.w + 30} y={SP.y0 + 12 * SP.dy + 6} s={24} c={C.dim} it wt={500}>dashed: kinds this module doesn't use</Lb>
      <Lb at="promise" d={4} x={CODE0.x} y={810} s={34} c={C.text} wt={700}>Each keyword: a different promise. Why3 checks it.</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0002 The map
const cellOf = (k: string) => CELLS.find(c => c.k === k)!;
const SPINE_CELL: Record<string, string> = {type: 'type', constant: 'constant', function: 'function', predicate: 'predicate', axiom: 'axiom', lemma: 'lemma', goal: 'goal', let: 'let', val: 'val', exception: 'exception', use: 'use', clone: 'clone', scope: 'scope'};
const FAM_CUE: Record<string, string> = {types: 'types', logic: 'logic', progs: 'prog', mods: 'mods'};
export const S0002: React.FC = () => {
  const S = useS();
  const shrink = S.ease('rest', 40, 44);
  const spineIdx = (k: string) => SPINE.findIndex(e => SPINE_CELL[e.k] === k);
  const st = (c: Cell): CellState => {
    const si = spineIdx(c.k);
    const famCue = FAM_CUE[c.fam];
    const pulse = S.on(famCue) ? clamp01((S.f - S.at(famCue)) / 26) : 0;
    const out = c.fam === 'mods' ? S.lin('aside', 14) : 0;
    if (si >= 0) {
      const p = S.ease('drop', 26, si * 3);
      const sx = SP.x + 60, sy = SP.y0 + si * SP.dy + SP.h / 2;
      return {l: 0, show: p > 0 ? 1 : 0, dx: (sx - c.x) * (1 - p), dy: (sy - c.y) * (1 - p), pulse: pulse < 1 ? pulse : 0, out};
    }
    const sh = S.lin(famCue, 12, 4);
    return {l: 0, show: sh, pulse: pulse < 1 ? pulse : 0, out};
  };
  const famO = {types: S.lin('types', 12), logic: S.lin('logic', 12), progs: S.lin('prog', 12), mods: S.lin('mods', 12)};
  return (
    <>
      <In at={0} x={100} y={128} from="fade"><div style={{opacity: 1 - shrink}}><T s={62} w={800}>The whole map</T></div></In>
      {SPINE.map((e, i) => {
        const o = 1 - S.lin('drop', 8, i * 3);
        return o > 0 ? <SpineBox key={e.k} e={e} i={i} ghost={!e.line} o={o} /> : null;
      })}
      <Svg>
        <g transform={miniTf(shrink)}>
          <CombSvg st={st} labels={1 - S.lin('rest', 10, 40)} famLabels={{types: famO.types * (1 - shrink), logic: famO.logic * (1 - shrink), progs: famO.progs * (1 - shrink), mods: famO.mods * (1 - shrink)}} />
        </g>
      </Svg>
      <Lb at="rest" d={84} x={1170} y={74} w={290} s={28} c={C.dim} wt={600} style={{textAlign: 'right'}}>one cell at a time →</Lb>
      <Lb at="aside" d={6} out="rest" x={1500} y={850} s={26} c={C.slate} it wt={500}>left aside here</Lb>
      <Lb at="types" d={10} out="logic" x={60} y={870} w={1800} center s={28} c={C.teal} wt={600}>alias · record · tagged union (algebraic) · range · float</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Fields are functions
const CW = 64 * 0.6;   // mono char width at 64 px
export const S0101: React.FC = () => {
  const S = useS();
  const fall = S.ease('proj', 14);
  const swap = S.ease('proj', 26, 12);
  const gx = 520, gy = 640;
  return (
    <>
      <H color={C.teal}>Fields are functions</H>
      <MiniComb />
      <In at="decl" x={100} y={262}><Code code={`type t = { a: int; b: bool }`} size={34} tag="copied from the source" /></In>
      <In at="build" x={100} y={420}><Code code={`{ a = 42; b = true }`} size={34} /></In>
      <In at="build" d={8} x={1060} y={300} from="pop">
        <div style={{width: 640, borderRadius: 20, background: '#1a2348', border: `3px solid ${C.teal}`, padding: 22, boxSizing: 'border-box', color: C.text}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.dim, marginBottom: 12}}>a value of type <span style={{fontFamily: MONO, color: C.teal}}>t</span></div>
          {[['a', '42'], ['b', 'true']].map(([f, v]) => (
            <div key={f} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 10, color: C.text}}>
              <div style={{width: 80, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.teal}}>{f}</div>
              <div style={{flex: 1, height: 64, borderRadius: 12, background: '#0c1226', border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: MONO, fontSize: 34, color: W.num}}>{v}</div>
            </div>
          ))}
        </div>
      </In>
      <Lb at="dot" d={30} x={1060} y={600} s={26} c={C.dim} it wt={500}>usable in programs and in logic</Lb>
      {/* the read: x.a, then a x */}
      <In at="dot" x={100} y={gy - 10} from="fade"><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>x.a</div></In>
      {S.on('proj') ? (
        <>
          <div style={{position: 'absolute', left: 330, top: gy - 10, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.gold, opacity: S.lin('proj', 10, 30)}}>=</div>
          <div style={{position: 'absolute', left: gx, top: gy - 10, width: 300, height: 90, color: C.text}}>
            <span style={{position: 'absolute', left: lerp(0, 2 * CW, swap), top: 0, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>x</span>
            <span style={{position: 'absolute', left: CW, top: fall * 70, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.gold, opacity: 1 - fall}}>.</span>
            <span style={{position: 'absolute', left: lerp(2 * CW, 0, swap), top: -Math.sin(Math.PI * swap) * 56, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.teal}}>a</span>
          </div>
        </>
      ) : null}
      <Lb at="proj" d={40} x={100} y={780} s={30} c={C.dim} wt={500}>projection:</Lb>
      <In at="proj" d={40} x={290} y={770}><Code code={`a : t -> int`} size={32} /></In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Mutable fields
const Bolt: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><circle cx={x} cy={y} r={16} fill="#9aa6c2" stroke="#59627e" strokeWidth={3} /><line x1={x - 9} y1={y - 9} x2={x + 9} y2={y + 9} stroke="#59627e" strokeWidth={3} /><line x1={x + 9} y1={y - 9} x2={x - 9} y2={y + 9} stroke="#59627e" strokeWidth={3} /></g>
);
export const S0102: React.FC = () => {
  const S = useS();
  const turn = S.ease('arrow', 18);
  const slide = interpolate(S.f, [S.at('arrow', 16), S.at('arrow', 30), S.at('arrow', 42), S.at('arrow', 56)], [0, 1, 1, 0], CL);
  const swapped = S.on('arrow', 36);
  const px = 560, py = 420, pw = 800, ph = 330;
  const ax = px + 150, ay = py + 60, aw = 480, ah = 80;
  const by = py + 190;
  const mut = S.lin('plate', 12);
  return (
    <>
      <H color={C.teal}>Mutable fields</H>
      <MiniComb />
      <In at={0} x={100} y={258} from="fade">
        <div style={{position: 'relative'}}>
          <div style={{opacity: 1 - mut}}><Code code={`type t = { a: int; b: bool }`} size={32} /></div>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: mut}}><Code code={`type t = { mutable a: int; b: bool }`} size={32} hl={[1]} hlColor={C.teal} /></div>
        </div>
      </In>
      <Svg>
        <g opacity={S.lin('plate', 14)}>
          <rect x={px} y={py} width={pw} height={ph} rx={22} fill="#5d6884" stroke="#3a425a" strokeWidth={5} />
          <rect x={px + 12} y={py + 12} width={pw - 24} height={ph - 24} rx={16} fill="none" stroke="#7f8aa6" strokeWidth={2} />
          {/* slot a: one thumbscrew */}
          <text x={px + 40} y={ay + 54} fontFamily={MONO} fontWeight={700} fontSize={40} fill={C.teal}>a</text>
          <rect x={ax - 6} y={ay - 6} width={aw + 12} height={ah + 12} rx={12} fill="#2b3146" />
          <g transform={`translate(${slide * 230} 0)`}>
            <rect x={ax} y={ay} width={aw} height={ah} rx={10} fill="#0c1226" stroke={C.teal} strokeWidth={3} />
            <text x={ax + 30} y={ay + 54} fontFamily={MONO} fontSize={40} fill={W.num}>{swapped ? '42' : '0'}</text>
          </g>
          <g transform={`translate(${ax + aw + 70} ${ay + ah / 2}) rotate(${turn * 360})`}>
            <circle r={30} fill="#c9d0e2" stroke="#59627e" strokeWidth={3} />
            {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-30} x2={0} y2={-24} stroke="#59627e" strokeWidth={3} transform={`rotate(${i * 30})`} />)}
            <rect x={-22} y={-6} width={44} height={12} rx={5} fill="#59627e" />
          </g>
          {/* slot b: four flush bolts */}
          <text x={px + 40} y={by + 54} fontFamily={MONO} fontWeight={700} fontSize={40} fill={C.slate}>b</text>
          <rect x={ax} y={by} width={aw} height={ah} rx={10} fill="#0c1226" stroke={C.slate} strokeWidth={3} />
          <text x={ax + 30} y={by + 54} fontFamily={MONO} fontSize={40} fill={W.num}>true</text>
          {[[ax - 30, by - 18], [ax + aw + 30, by - 18], [ax - 30, by + ah + 18], [ax + aw + 30, by + ah + 18]].map(([x, y], i) => <Bolt key={i} x={x} y={y} />)}
        </g>
        {S.on('writes') ? <line x1={1210} y1={ay + ah / 2 + 30} x2={1480} y2={570} stroke={rgba(C.gold, 0.8)} strokeWidth={2.5} strokeDasharray="6 6" opacity={S.lin('writes', 10, 10)} /> : null}
      </Svg>
      <Lb at="plate" d={12} x={ax + aw + 20} y={py - 42} s={26} c={C.teal} wt={700}>mutable</Lb>
      <Lb at="plate" d={18} x={px + 40} y={py + ph + 22} s={26} c={C.slate} it wt={500}>b: bolted in place</Lb>
      <In at="arrow" x={100} y={800}><Code code={`x.a <- 42`} size={34} hl={[1]} hlColor={C.teal} /></In>
      <In at="writes" x={1400} y={560} from="left"><Code code={`let set (x: t) : unit\n  writes { x.a }\n= x.a <- 42`} size={26} hl={[2]} hlColor={C.gold} /></In>
      <Illus x={1400} y={512} at="writes" d={6} />
      <Lb at="writes" d={24} x={1400} y={740} w={420} s={26} c={C.dim} it wt={500}>which memory a call can touch</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0103 An invariant needs a witness
export const S0103: React.FC = () => {
  const S = useS();
  const bounce = S.on('nobuild') ? interpolate(S.f - S.at('nobuild'), [0, 16, 30], [0, 1, 0.55], CL) : 0;
  const pen = S.ease('by', 36, 6);
  const pair = S.ease('pair', 20);
  const bx = 880, by = 360;
  return (
    <>
      <H color={C.teal}>An invariant needs a witness</H>
      <MiniComb />
      <In at="inv" x={100} y={250} from="fade">
        <Code code={`type t = { mutable a: int; b: bool }\n  invariant { b = true -> a >= 0 }\n  by { a = 42; b = true }`} size={28} show={S.on('by', 30) ? 1 : 0.66} hl={S.on('by', 30) ? [3] : [2]} hlColor={S.on('by', 30) ? W.proved : C.teal} />
      </In>
      {/* the brace pair bouncing off logic */}
      <In at="nobuild" x={100} y={520} from="fade">
        <div style={{position: 'relative', width: 700, height: 300, color: C.text}}>
          <div style={{position: 'absolute', left: 340, top: 60, width: 330, height: 150, borderRadius: 18, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.violet}}>logic</div>
            <div style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>invariant always holds</div>
          </div>
          <div style={{position: 'absolute', left: lerp(10, 200, bounce), top: 100 - Math.sin(Math.PI * bounce) * 30, fontFamily: MONO, fontWeight: 700, fontSize: 46, color: C.gold, transform: `rotate(${-bounce * 14}deg)`}}>{'{ … }'}</div>
        </div>
      </In>
      <ChipAt at="nobuild" d={14} x={130} y={760} name="no braces in logic" status="invalid" size={28} />
      <Illus x={1600} y={328} at="book" d={8} />
      {/* the guestbook on its lectern */}
      <Svg>
        <g opacity={S.lin('book', 14)}>
          <polygon points={`${bx + 380},${by + 470} ${bx + 560},${by + 470} ${bx + 600},${by + 600} ${bx + 340},${by + 600}`} fill="#5a3a22" stroke="#3a2412" strokeWidth={4} />
          <rect x={bx - 10} y={by + 20} width={940} height={460} rx={14} fill="#6b2f2a" stroke="#3e1815" strokeWidth={5} />
          <rect x={bx + 10} y={by + 34} width={445} height={430} rx={6} fill="#f3ead6" />
          <rect x={bx + 465} y={by + 34} width={445} height={430} rx={6} fill="#f3ead6" />
          <line x1={bx + 460} y1={by + 34} x2={bx + 460} y2={by + 464} stroke="#b9a582" strokeWidth={4} />
          {Array.from({length: 7}, (_, i) => <line key={i} x1={bx + 490} y1={by + 140 + i * 46} x2={bx + 880} y2={by + 140 + i * 46} stroke="#cdbd9c" strokeWidth={2} />)}
          {Array.from({length: 5}, (_, i) => <line key={'l' + i} x1={bx + 36} y1={by + 270 + i * 46} x2={bx + 430} y2={by + 270 + i * 46} stroke="#cdbd9c" strokeWidth={2} />)}
        </g>
      </Svg>
      <In at="book" d={6} x={bx + 30} y={by + 56} from="fade">
        <div style={{width: 410, color: '#2a2118'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#7a2b1c'}}>t'vc</div>
          <div style={{fontFamily: MONO, fontSize: 25, color: '#2a2118', marginTop: 8, lineHeight: 1.35}}>exists a:int, b:bool.<br />b = true -&gt; a &gt;= 0</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: '#6a5a44', marginTop: 12}}>does anyone fit? sign below</div>
        </div>
      </In>
      <In at="book" d={10} x={bx + 495} y={by + 60} from="pop"><div style={{display: 'inline-block', background: C.bg, borderRadius: 40, color: C.text}}><GoalChip name="t'vc" status="proved" from="unknown" at={S.at('by', 40)} size={28} style={{background: '#10182f'}} /></div></In>
      {S.on('by', 6) ? (
        <div style={{position: 'absolute', left: bx + 525, top: by + 140, width: 390, height: 46, clipPath: `inset(0 ${(1 - pen) * 100}% 0 0)`, fontFamily: MONO, fontSize: 28, color: '#1b2a6b', fontStyle: 'italic', opacity: 1 - 0.4 * pair}}>a = 42, b = true</div>
      ) : null}
      {S.on('by', 6) && pen < 1 ? (
        <div style={{position: 'absolute', left: bx + 525 + 280 * pen, top: by + 104, width: 8, height: 54, background: '#1b2a6b', borderRadius: 4, transform: 'rotate(28deg)'}} />
      ) : null}
      {S.on('by', 40) ? <div style={{position: 'absolute', left: bx + 478, top: by + 130, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: W.proved, opacity: S.lin('by', 8, 40)}}>✓</div> : null}
      {S.on('pair') ? (
        <>
          <div style={{position: 'absolute', left: lerp(bx + 520, bx + 560, pair), top: lerp(by + 140, by + 224, pair), fontFamily: MONO, fontWeight: 700, fontSize: 32, color: '#1b2a6b'}}>(42, true)</div>
          <div style={{position: 'absolute', left: bx + 760, top: by + 228, fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: '#6a5a44', opacity: pair}}>a, then b</div>
          <div style={{position: 'absolute', left: bx + 560, top: by + 330, fontFamily: MONO, fontSize: 28, color: '#75654a', textDecoration: 'line-through', opacity: 0.8 * S.lin('pair', 12, 16)}}>(−1, true)</div>
          <div style={{position: 'absolute', left: bx + 760, top: by + 332, fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: '#a0402c', opacity: S.lin('pair', 12, 16)}}>breaks it</div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0104 Broken in the middle, restored by the end
const F_LINES = [
  {k: 'f', code: `let f (x: t) = x.a <- x.a - 1; x.a <- 0`},
  {k: 'f1', code: `let f1 (x: t) = x.a <- x.a - 1; f x; x.a <- 0`},
  {k: 'f2', code: `predicate p (x: t) = x.b\nlet f2 (x: t) = x.a <- x.a - 1; assert { p x }; x.a <- 0`},
  {k: 'f3', code: `let f2 (x: t) = x.a <- x.a - 1; assert { x.a < old x.a }; x.a <- 0`},
];
/** The tent: sag 0 = pitched, 1 = the a rope slack and the tent leaning. */
const Tent: React.FC<{sag: number; cx: number; gy: number}> = ({sag, cx, gy}) => {
  const peakX = cx + sag * 40, peakY = gy - 230 + sag * 50;
  const pegA = cx + 330, pegB = cx - 330;
  const ropeA = `M${peakX},${peakY} Q ${(peakX + pegA) / 2},${(peakY + gy) / 2 + sag * 90} ${pegA},${gy}`;
  return (
    <g>
      <line x1={cx - 520} y1={gy} x2={cx + 520} y2={gy} stroke={rgba(W.proved, 0.75)} strokeWidth={5} />
      <polygon points={`${cx - 190},${gy} ${peakX},${peakY} ${cx + 190},${gy}`} fill="#3d6f8f" stroke="#244a63" strokeWidth={4} />
      <polygon points={`${cx - 40},${gy} ${peakX},${peakY + 60} ${cx + 40},${gy}`} fill="#203a52" />
      <line x1={peakX} y1={peakY} x2={peakX} y2={gy} stroke="#c9b48a" strokeWidth={5} />
      <path d={`M${peakX},${peakY} L ${pegB},${gy}`} stroke={C.slate} strokeWidth={4} fill="none" />
      <path d={ropeA} stroke={sag > 0.1 ? W.unknown : C.teal} strokeWidth={4} fill="none" />
      <rect x={pegB - 6} y={gy - 26} width={12} height={34} fill="#8a6a3a" />
      <rect x={pegA - 6} y={gy - 26} width={12} height={34} fill="#8a6a3a" />
      <text x={pegB + 40} y={gy - 120} fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.slate}>b</text>
      <text x={pegA - 30} y={gy - 70} fontFamily={MONO} fontWeight={700} fontSize={32} fill={sag > 0.1 ? W.unknown : C.teal}>a</text>
    </g>
  );
};
export const S0104: React.FC = () => {
  const S = useS();
  const seg = (a: string, b: string, dur = 14) => S.lin(a, dur) * (1 - S.lin(b, 10));
  const sag = Math.max(seg('f', 'f0'), seg('f1', 'f2'), seg('f2', 'f3'), S.lin('f3', 14) * (1 - S.lin('old', 12, 46)));
  const cx = 760, gy = 520;
  const act = S.on('f3') ? 3 : S.on('f2') ? 2 : S.on('f1') ? 1 : S.on('f') ? 0 : -1;
  const flash = S.on('f2x') ? interpolate(S.f - S.at('f2x'), [0, 3, 16], [0, 1, 0], CL) : 0;
  const hand = S.on('f1x') ? S.ease('f1x', 16) * (1 - S.lin('f2', 8)) : 0;
  const scale = S.on('old') ? S.ease('old', 16) : 0;
  const ys = [580, 668, 756, 880];
  const done = S.on('old', 46);
  return (
    <>
      <H color={C.teal}>Broken in the middle, restored by the end</H>
      <MiniComb />
      <Svg>
        <g opacity={S.lin('tent', 14)}><Tent sag={sag} cx={cx} gy={gy} /></g>
        <text x={cx + 540} y={gy + 8} fontFamily={FONT} fontWeight={700} fontSize={26} fill={W.proved} opacity={S.lin('tent', 14, 8)}>invariant holds</text>
        {/* the borrowing hand */}
        {hand > 0 ? (
          <g transform={`translate(${lerp(1500, 925, hand)} ${gy - 140})`}>
            <rect x={0} y={-24} width={150} height={48} rx={22} fill="#e2b48c" stroke="#8a5a3a" strokeWidth={3} />
            {[0, 1, 2, 3].map(i => <rect key={i} x={-46} y={-26 + i * 14} width={60} height={12} rx={6} fill="#e2b48c" stroke="#8a5a3a" strokeWidth={2} />)}
            <text x={170} y={10} fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>f x</text>
          </g>
        ) : null}
        {/* the camera for the logic predicate */}
        {S.on('f2') && !S.on('f3') ? (
          <g transform={`translate(${cx - 520} ${gy - 300})`} opacity={S.lin('f2', 10)}>
            <rect x={0} y={20} width={130} height={86} rx={12} fill="#3a4262" stroke="#9aa6c2" strokeWidth={3} />
            <rect x={20} y={6} width={40} height={18} rx={4} fill="#9aa6c2" />
            <circle cx={68} cy={63} r={28} fill="#11162a" stroke="#9aa6c2" strokeWidth={4} />
            <text x={0} y={140} fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.violet}>p x</text>
          </g>
        ) : null}
        {/* the luggage scale on the a rope */}
        {scale > 0 ? (
          <g transform={`translate(${cx + 200} ${gy - 210 - (1 - scale) * 60})`} opacity={scale}>
            <line x1={50} y1={70} x2={50} y2={164} stroke="#c9d0e2" strokeWidth={4} />
            <rect x={0} y={0} width={205} height={74} rx={16} fill="#2a3352" stroke={C.gold} strokeWidth={3} />
            <text x={18} y={33} fontFamily={MONO} fontSize={24} fill={C.text}>x.a = −1</text>
            <text x={18} y={62} fontFamily={MONO} fontSize={24} fill={rgba(C.dim, 0.8)}>old x.a = 0</text>
          </g>
        ) : null}
      </Svg>
      <Illus x={1600} y={250} at="tent" d={10} />
      {flash > 0 ? <div style={{position: 'absolute', left: cx - 420, top: gy - 300, width: 840, height: 320, borderRadius: 200, background: `radial-gradient(closest-side, ${rgba('#ffffff', 0.85 * flash)}, transparent)`}} /> : null}
      {F_LINES.map((l, i) => (
        <In key={l.k} at={l.k} x={100} y={ys[i]} from="left">
          <div style={{opacity: act === i || done || (act > i) ? 1 : 0.5}}><Code code={l.code} size={24} hl={act === i ? (l.k === 'f2' ? [2] : [1]) : []} hlColor={C.teal} /></div>
        </In>
      ))}
      <Lb at="f3" d={6} x={1140} y={ys[3] + 20} s={24} c={C.dim} it wt={500}>a second version</Lb>
      <ChipAt at="f0" d={10} x={1180} y={ys[0] + 12} name="verifies" status="proved" />
      <ChipAt at="f1x" d={12} x={1180} y={ys[1] + 12} name="fails at the call" status="invalid" />
      <ChipAt at="f2x" d={12} x={1180} y={ys[2] + 44} name="fails at p x" status="invalid" />
      <ChipAt at="old" d={30} x={1370} y={ys[3] + 12} name="verifies" status="proved" />
      <Lb at="f2x" d={40} x={1480} y={ys[2] + 52} s={24} c={C.dim} it wt={500}>reading a field: fine</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0105 Pause: three more functions
const G_LINES = [
  {k: 'g', code: `let g (x: t) = x.a <- x.a - 1; assert { x.a + 1 = old x.a }; x.a <- 0`},
  {k: 'h', code: `let h (x: t) = x.a <- x.a - 1; f x`},
  {k: 'k', code: `let k (x: t) = x.a <- x.a + 1`},
];
const DECL = `type t = { mutable a: int; b: bool }\n  invariant { b = true -> a >= 0 }`;
const RY = [450, 600, 750];
const EmptySlot: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 64, height: 64, borderRadius: 32, border: `3px dashed ${C.line}`, boxSizing: 'border-box'}} />
);
export const S0105: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: which verify?</H>
    <MiniComb />
    <In at="q" x={100} y={250}><Code code={DECL} size={28} /></In>
    {G_LINES.map((l, i) => (
      <React.Fragment key={l.k}>
        <In at={l.k} x={100} y={RY[i]} from="left"><Code code={l.code} size={24} /></In>
        <In at={l.k} d={6} x={1740} y={RY[i] + 6} from="fade"><EmptySlot x={0} y={0} /></In>
      </React.Fragment>
    ))}
    <Illus x={100} y={RY[0] - 50} at="g" d={6} />
    <Ring x={1560} y={300} />
  </>
);

// ---------------------------------------------------------------- S0106 Answer: heart monitor
const Monitor: React.FC<{x: number; y: number; vals: number[]; marks: string[]; p: number; alarm?: number; ok?: boolean; pulseAt?: number}> = ({x, y, vals, marks, p, alarm = 0, ok, pulseAt}) => {
  const w = 470, h = 120, y0 = y + 42, unit = 26;
  const n = vals.length;
  const px = (i: number) => x + 30 + (i / Math.max(1, n - 1)) * (w - 80);
  const py = (v: number) => y0 - v * unit;
  const steps = (n - 1) * p;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    if (i <= steps) pts.push(`${px(i)},${py(vals[i])}`);
    else if (i - 1 < steps) { const t = steps - (i - 1); pts.push(`${lerp(px(i - 1), px(i), t)},${lerp(py(vals[i - 1]), py(vals[i]), t)}`); }
  }
  const col = alarm > 0 ? W.invalid : ok ? W.proved : C.green;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#06140e" stroke={rgba(col, 0.6)} strokeWidth={3} />
      <line x1={x + 10} y1={y0} x2={x + w - 10} y2={y0} stroke={W.invalid} strokeWidth={3} strokeDasharray="8 6" />
      {marks.map((m, i) => i > 0 ? <text key={i} x={px(i)} y={y + h - 6} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={rgba(C.dim, 0.9)}>{m}</text> : null)}
      <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" />
      {pulseAt !== undefined && pulseAt > 0 && pulseAt < 1 ? <circle cx={px(2)} cy={py(vals[2])} r={10 + 20 * pulseAt} fill="none" stroke={C.green} strokeWidth={3} opacity={1 - pulseAt} /> : null}
    </g>
  );
};
export const S0106: React.FC = () => {
  const S = useS();
  const gp = S.ease('g', 50, 4);
  const hp = S.ease('h', 34, 4);
  const kp = S.ease('k', 20, 4);
  const beep = S.on('h', 38) ? 1 : 0;
  const gpulse = S.on('g', 24) ? clamp01((S.f - S.at('g', 24)) / 20) : 0;
  const mx = 1220;
  return (
    <>
      <H color={C.amber}>Answer</H>
      <MiniComb />
      <In at={0} x={100} y={250}><Code code={DECL} size={28} /></In>
      <Lb at={0} x={mx} y={262} w={600} s={24} c={W.invalid} wt={600}>red line: the invariant needs a ≥ 0</Lb>
      <Lb at={0} x={mx} y={300} w={600} s={24} c={C.dim} it wt={500}>trace of a, from a = 0, b = true</Lb>
      {G_LINES.map((l, i) => (
        <In key={l.k} at={0} x={100} y={RY[i]}><div style={{opacity: S.on(l.k) ? 1 : 0.5}}><Code code={l.code} size={24} hl={S.on(l.k) && !(G_LINES[i + 1] && S.on(G_LINES[i + 1].k)) ? [1] : []} hlColor={C.amber} /></div></In>
      ))}
      <Illus x={100} y={RY[0] - 50} at={0} />
      <Svg>
        {S.on('g') ? <Monitor x={mx} y={RY[0] - 28} vals={TRACE.g} marks={['', '−1', 'assert', '<- 0']} p={gp} ok={S.on('g0', 10)} pulseAt={gpulse} /> : null}
        {S.on('h') ? <Monitor x={mx} y={RY[1] - 28} vals={TRACE.h} marks={['', '−1', 'f x']} p={hp} alarm={beep} /> : null}
        {S.on('k') ? <Monitor x={mx} y={RY[2] - 28} vals={TRACE.k} marks={['', '+1']} p={kp} ok={S.on('k', 26)} /> : null}
      </Svg>
      <Lb at="g" d={30} x={mx + 250} y={RY[0] - 64} s={24} c={C.green} it wt={600}>fields only: no alarm</Lb>
      <ChipAt at="g0" d={10} x={1720} y={RY[0] + 2} status="proved" size={30} />
      <ChipAt at="h" d={38} x={1720} y={RY[1] + 2} status="invalid" size={30} />
      <In at="hs" x={740} y={RY[1] + 18} from="fade"><div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: W.invalid}}>at f x: {H_FAIL_STATE}</div></In>
      <ChipAt at="k" d={26} x={1720} y={RY[2] + 2} status="proved" size={30} />
      <Note at="k" d={30} y={930}>verdicts checked by replaying every start state with a from −5 to 7</Note>
    </>
  );
};

