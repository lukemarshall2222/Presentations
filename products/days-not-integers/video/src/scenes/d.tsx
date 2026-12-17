// Chapters 5 and 6: records and variants; sets.
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, lerp, clamp01, TC, Strip, Code, CLine, n, layoutTree, TreeView} from '../motifs';

const K = '#8fb8ff';

// ---------------------------------------------------------------- S0501 Named fields
const Rec: React.FC<{x: number; y: number; name: string; re: string; im: string; swap?: number; dash?: boolean; hi?: string}> = ({x, y, name, re, im, swap = 0, dash, hi}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 320}}>
    <T s={26} w={800} style={{fontStyle: 'italic', marginBottom: 6}}>{name}</T>
    <div style={{position: 'relative', height: 140, borderRadius: 14, border: `3px ${dash ? 'dashed' : 'solid'} ${C.slate}`, background: dash ? 'transparent' : rgba(C.slate, 0.08)}}>
      {[['re', re, 0], ['im', im, 1]].map(([f, v, i]) => {
        const row = lerp(i as number, 1 - (i as number), swap);
        return (
          <div key={f as string} style={{position: 'absolute', left: 12, right: 12, top: 12 + row * 62, height: 54, borderRadius: 8, border: `2.5px ${dash ? 'dashed' : 'solid'} ${hi === f ? C.gold : TC.real}`, background: rgba(TC.real, dash ? 0.03 : 0.16), display: 'flex', alignItems: 'center', gap: 16, padding: '0 14px', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text}}>
            <span style={{color: C.dim}}>.{f}</span><span>{v}</span>
          </div>
        );
      })}
    </div>
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const added = S.on('add', 30);
  const copied = S.on('copy', 20);
  const sw = S.ease('swap', 26);
  const xv = copied ? ['2.0', '1.0'] : ['1.5', '0.0'];
  return (
    <>
      <H color={TC.real}>Named fields</H>
      <In at="stencil" x={160} y={250} w={800}><T s={28} w={700} mono>{'type complex = record re, im : real end'}</T></In>
      <In at="stencil" d={10} x={0} y={0} w={1920} h={1080} from="fade">
        <Rec x={160} y={330} name="the template" re="" im="" dash swap={sw} />
      </In>
      {['x', 'y', 'z'].map((v, i) => S.on('stamp', i * 10) ? (
        <div key={v} style={{opacity: Math.min(1, S.sp('stamp', i * 10) * 1.4)}}>
          <Rec x={620 + i * 400} y={330} name={v} re={v === 'x' ? xv[0] : v === 'y' ? '2.0' : added ? '3.5' : ''} im={v === 'x' ? xv[1] : v === 'y' ? '1.0' : ''} swap={sw} hi={S.on('add') && !S.on('copy') ? 're' : undefined} />
        </div>
      ) : null)}
      {S.on('stamp') ? <Illus x={620} y={540} /> : null}
      <In at="add" x={620} y={620} w={1200}><T s={32} w={700} mono>z.re := x.re + y.re  <span style={{color: C.green}}>→ 3.5</span></T></In>
      <In at="copy" x={620} y={680} w={1200}><T s={32} w={700} mono>x := y  <span style={{color: C.green}}>→ both fields copied</span></T></In>
      <In at="swap" d={20} x={160} y={800} w={1600}><T s={30} w={700} c={C.text}>Reorder the fields: every lookup by name still finds its field.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 Arrays vs records
export const S0502: React.FC = () => {
  const S = useS();
  const i = S.on('dial') ? Math.floor((S.f - S.at('dial')) / 18) % 4 : 0;
  return (
    <>
      <H color={TC.real}>Arrays vs records</H>
      <In at="dial" x={0} y={0} w={1920} h={1080} from="fade">
        <T s={30} w={800} style={{position: 'absolute', left: 160, top: 270}}>array: A[i]</T>
        <Strip x={160} y={330} U={150} h={80} s={28} cells={[0, 1, 2, 3].map(k => ({w: 1, t: `A[${k}]`, c: TC.int, hi: k === i}))} />
        <div style={{position: 'absolute', left: 160 + i * 150 + 45, top: 440, width: 60, height: 60, borderRadius: 60, border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 4, height: 24, background: C.gold, transform: `rotate(${S.f * 12}deg)`, transformOrigin: '50% 100%', marginTop: -24}} />
        </div>
        <T s={24} w={700} c={C.gold} style={{position: 'absolute', left: 160, top: 520}}>i is computed at run time</T>
      </In>
      <In at="plate" x={0} y={0} w={1920} h={1080} from="fade">
        <T s={30} w={800} style={{position: 'absolute', left: 1040, top: 270}}>record: E.f</T>
        <Strip x={1040} y={330} U={60} h={80} s={24} cells={[{w: 4, t: '.a', c: TC.int}, {w: 6, t: '.f', c: TC.real, hi: true}, {w: 2, t: '.c', c: TC.char}]} />
        <div style={{position: 'absolute', left: 1040 + 4 * 60 + 90, top: 440, padding: '6px 18px', borderRadius: 8, background: C.slate, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.bg}}>.f ← fixed at compile time</div>
      </In>
      <In at="strips" x={160} y={640} w={1600}>
        <div style={{display: 'grid', gridTemplateColumns: '260px 560px 560px', rowGap: 14, fontFamily: FONT, fontSize: 30, color: C.text}}>
          <span /> <b style={{color: TC.int}}>arrays</b> <b style={{color: TC.real}}>records</b>
          <span style={{color: C.dim}}>components</span><span>all the same type</span><span>each its own type</span>
          <span style={{color: C.dim}}>selection</span><span>computed at run time</span><span>a name, fixed at compile time</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0503 Variant records
const TREE = layoutTree(n('and', 'x', n('not', 'y')), {x0: 1300, x1: 1700, y0: 280, dy: 110});
const VAR: Record<string, {t: string; w: number}[]> = {leaf: [], unary: [{t: 'child', w: 3}], binary: [{t: 'lchild', w: 3}, {t: 'rchild', w: 3}]};
export const S0503: React.FC = () => {
  const S = useS();
  const kinds = ['leaf', 'unary', 'binary'];
  const ki = S.on('k') ? Math.floor((S.f - S.at('k')) / 30) % 3 : -1;
  const mx = S.lin('max', 14);
  return (
    <>
      <H color={TC.real}>Variant records</H>
      <TreeView L={TREE} kind="ast" at="tree" step={6} s={0.8} />
      <Illus x={1300} y={520} />
      <In at="rec" x={140} y={260} w={1080}>
        <Code x={0} y={0} w={760} lh={40} s={24} lines={[
          {t: <><b style={{color: K}}>type</b> kind = (leaf, unary, binary);</>},
          {t: <>node = <b style={{color: K}}>record</b> c1 : T1; c2 : T2;</>},
          {t: <><b style={{color: K}}>case</b> k : kind <b style={{color: K}}>of</b></>, ind: 1},
          {t: <>leaf : ( ); unary : (child : T3);</>, ind: 2},
          {t: <>binary : (lchild, rchild : T4)</>, ind: 2},
          {t: <><b style={{color: K}}>end</b></>},
        ] as CLine[]} />
      </In>
      {kinds.map((kd, r) => S.on('rec', 20 + r * 10) ? (
        <div key={kd} style={{opacity: ki < 0 || ki === r ? 1 : 0.35}}>
          <T s={24} w={800} c={ki === r ? C.gold : C.dim} style={{position: 'absolute', left: 140, top: 600 + r * 100 + 16}}>{kd}</T>
          <Strip x={300} y={600 + r * 100} U={60} h={64} s={22} cells={[{w: 3, t: 'c1', c: C.slate}, {w: 3, t: 'c2', c: C.slate}, {w: 2, t: `k=${kd}`, c: C.gold}, ...VAR[kd].map(v => ({w: v.w, t: v.t, c: TC.ptr}))]} />
          {mx > 0 ? <div style={{position: 'absolute', left: 300 + 8 * 60, top: 600 + r * 100 - 6, width: 6 * 60, height: 76, border: `3px dashed ${rgba(C.teal, mx)}`, borderRadius: 8}} /> : null}
        </div>
      ) : null)}
      <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 300, top: 566, opacity: S.lin('rec', 10, 20)}}>fixed part · tag · variant part</T>
      {mx > 0 ? <T s={26} w={800} c={C.teal} style={{position: 'absolute', left: 1200, top: 720, opacity: mx}}>space for the largest variant</T> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0504 The hole
export const S0504: React.FC = () => {
  const S = useS();
  const wr = S.on('write') ? Math.min(8, Math.floor((S.f - S.at('write', 10)) / 4)) : 0;
  const noise = S.on('read') ? Math.sin(Math.PI * Math.min(1, S.lin('read', 40, 10))) : 0;
  const shown = S.on('read', 50);
  const bits = ['0100', '0000', '1000', '0000', '0000', '0000', '0000', '0000'];
  return (
    <>
      <H color={C.red}>The hole</H>
      <In at="t" x={140} y={250} w={760}>
        <Code x={0} y={0} w={720} lh={44} s={26} lines={[
          {t: <><b style={{color: K}}>type</b> t = <b style={{color: K}}>record case</b> kind <b style={{color: K}}>of</b></>},
          {t: <>1 : (i : integer);</>, ind: 2},
          {t: <>2 : (r : real)</>, ind: 2},
          {t: <><b style={{color: K}}>end</b>;</>, ind: 1},
          {t: <><b style={{color: K}}>var</b> x : t</>},
        ] as CLine[]} />
        <T s={24} w={700} c={C.red} style={{marginTop: 250}}>no tag field: nothing records which variant is in use</T>
      </In>
      <In at="t" d={20} x={0} y={0} w={1920} h={1080} from="fade">
        <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 980, top: 300}}>x: one shared space</T>
        <Fx x={980} y={340} w={820} h={110} effects={noise > 0.02 ? [whiteNoise({amount: 0.9 * noise, seed: Math.floor(S.f / 2)})] : []}>
          <div style={{display: 'flex', gap: 4, padding: 10}}>
            {bits.map((b, k) => <div key={k} style={{width: 96, height: 80, borderRadius: 6, border: `2.5px solid ${k < wr ? TC.real : TC.raw}`, background: rgba(k < wr ? TC.real : TC.raw, k < wr ? 0.2 : 0.05), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{k < wr ? b : ''}</div>)}
          </div>
        </Fx>
        <Illus x={980} y={460} t="bit pattern: illustration" />
      </In>
      <In at="write" x={980} y={530} w={800}><T s={32} w={700} mono>x.r := 1.0;  <span style={{color: TC.real}}>a real goes in</span></T></In>
      <In at="read" x={980} y={600} w={800}><T s={32} w={700} mono>writeln(x.i)  <span style={{color: TC.int}}>read as an integer</span></T></In>
      {shown ? (
        <div style={{position: 'absolute', left: 980, top: 680, opacity: S.lin('read', 12, 50)}}>
          <T s={80} w={800} mono c={TC.int}>16512</T>
          <T s={24} w={600} c={C.dim}>one machine's output</T>
        </div>
      ) : null}
      <Foot at="read" d={90} y={900} s={30}>Accepted by the compiler: the type system has been quietly fooled.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0601 Sets as bits
const Bits: React.FC<{x: number; y: number; v: number[]; label: string; c?: string; probe?: number; s?: number}> = ({x, y, v, label, c = TC.set, probe = -1, s = 70}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 8}}>
    <T s={26} w={800} style={{width: 180}}>{label}</T>
    {v.map((b, k) => <div key={k} style={{width: s, height: s, borderRadius: 10, border: `3px solid ${k === probe ? C.gold : c}`, background: rgba(c, b ? 0.55 : 0.05), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: b ? C.bg : C.dim}}>{b}</div>)}
  </div>
);
export const S0601: React.FC = () => {
  const S = useS();
  const A = [1, 0, 1, 1, 0], B = [0, 0, 1, 0, 1];
  const op = S.on('limit') ? null : S.on('diff') ? 'diff' : S.on('inter') ? 'inter' : S.on('union') ? 'union' : null;
  const res = op === 'union' ? A.map((a, k) => a | B[k]) : op === 'inter' ? A.map((a, k) => a & B[k]) : op === 'diff' ? A.map((a, k) => a & (1 - B[k])) : null;
  const opName: Record<string, string> = {union: 'A + B  (union)', inter: 'A * B  (intersection)', diff: 'A − B  (difference)'};
  return (
    <>
      <H color={TC.set}>Sets as bits</H>
      <In at="bits" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 380, top: 270, display: 'flex', gap: 8}}>{[1, 2, 3, 4, 5].map(k => <div key={k} style={{width: 70, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>{k}</div>)}</div>
        <Bits x={200} y={310} v={A} label="A = [1,3,4]" probe={S.on('in') && !S.on('limit') ? 3 : -1} />
        <Bits x={200} y={400} v={B} label="B = [3,5]" />
        <Illus x={1050} y={330} />
      </In>
      {res ? <Bits x={200} y={510} v={res} label={opName[op!]} c={C.gold} /> : null}
      {res ? <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 200, top: 590}}>{op === 'union' ? 'bitwise or' : op === 'inter' ? 'bitwise and' : 'and not'}</T> : null}
      <In at="in" x={1000} y={510} w={800}><T s={32} w={700} mono>4 in A <span style={{color: C.green}}>→ true</span></T><T s={24} w={600} c={C.dim}>one bit, looked at</T></In>
      {S.on('limit') ? (
        <div style={{position: 'absolute', left: 200, top: 700}}>
          <div style={{position: 'relative', width: 32 * 22, height: 50, border: `3px solid ${C.slate}`, borderRadius: 8}}>
            <T s={20} w={700} c={C.dim} style={{position: 'absolute', top: -30}}>one machine word</T>
          </div>
          <div style={{position: 'absolute', left: 0, top: 8, display: 'flex', gap: 2}}>
            {Array.from({length: 44}, (_, k) => <div key={k} style={{width: 20, height: 34, borderRadius: 3, background: rgba(k < 32 ? TC.set : C.red, 0.5)}} />)}
          </div>
          <T s={28} w={800} c={C.red} style={{position: 'absolute', left: 980, top: 4, whiteSpace: 'nowrap'}}>too many elements: implementations set a limit</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 Count the sets
export const S0602: React.FC = () => {
  const S = useS();
  const cnt = S.on('count') ? Math.min(7, Math.floor((S.f - S.at('count')) / 10)) : -1;
  const v = cnt < 0 ? [0, 0, 0] : [(cnt >> 2) & 1, (cnt >> 1) & 1, cnt & 1];
  const name = (m: number) => { const e = [1, 2, 3].filter((_, k) => ((m >> (2 - k)) & 1) === 1); return `[${e.join(', ')}]`; };
  const ans = S.on('ans');
  return (
    <>
      <H color={C.amber}>Count the sets</H>
      <In at="q" x={200} y={260} w={1300}><T s={36} w={700} mono>var A : set of [1..3]</T></In>
      <In at="q" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 400, top: 360, display: 'flex', gap: 8}}>{[1, 2, 3].map(k => <div key={k} style={{width: 110, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: C.dim}}>{k}</div>)}</div>
        <Bits x={220} y={400} v={ans ? [1, 0, 1] : v} label="" s={110} c={ans ? C.gold : TC.set} />
      </In>
      <Ring x={1500} y={460} />
      <div style={{position: 'absolute', left: 900, top: 330, width: 500, display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 10}}>
        {Array.from({length: cnt + 1}, (_, m) => <T key={m} s={30} w={700} mono c={ans && m === 5 ? C.gold : C.text}>{[(m >> 2) & 1, (m >> 1) & 1, m & 1].join('')}  {name(m)}</T>)}
      </div>
      {cnt === 7 ? <T s={40} w={800} c={C.green} style={{position: 'absolute', left: 220, top: 600}}>8 values: every subset</T> : null}
      {ans ? <T s={40} w={800} c={C.gold} style={{position: 'absolute', left: 220, top: 670}}>[1, 3] = 101</T> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0603 A case becomes a membership test
const OPS = ["'+'", "'-'", "'*'", "'/'", "'('", "')'", "';'"];
const DIG = Array.from({length: 10}, (_, i) => `'${i}'`);
export const S0603: React.FC = () => {
  const S = useS();
  const fall = (k: number, d: number) => S.ease('bags', 24, d + k * 3);
  const drop = S.ease('drop', 30, 30);
  return (
    <>
      <H color={TC.set}>A case becomes a membership test</H>
      {[...OPS, ...DIG].map((c, k) => {
        const isOp = k < OPS.length;
        const p = fall(k, isOp ? 0 : 20);
        const x0 = 160 + k * 92, y0 = 270;
        const tx = isOp ? 360 + (k % 4) * 90 : 1080 + ((k - OPS.length) % 5) * 90, ty = isOp ? 560 + Math.floor(k / 4) * 60 : 560 + Math.floor((k - OPS.length) / 5) * 60;
        return <div key={k} style={{position: 'absolute', left: lerp(x0, tx, p), top: lerp(y0, ty, p), padding: '6px 10px', borderRadius: 8, border: `2px solid ${TC.char}`, background: rgba(TC.char, 0.2), fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{c}</div>;
      })}
      {[{x: 320, t: "['+','-','*','/','(',')',';']", lit: drop > 0.9}, {x: 1040, t: "['0'..'9']", lit: false}].map((b, i) => S.on('bags', 10) ? (
        <div key={i} style={{position: 'absolute', left: b.x, top: 500, width: 520, height: 230, borderRadius: '20px 20px 80px 80px', border: `4px solid ${b.lit ? C.gold : TC.set}`, background: rgba(TC.set, b.lit ? 0.2 : 0.06)}}>
          <T s={24} w={700} mono c={TC.set} style={{position: 'absolute', left: 20, top: -40, whiteSpace: 'nowrap'}}>{b.t}</T>
        </div>
      ) : null)}
      {S.on('drop', 20) ? <div style={{position: 'absolute', left: 560, top: lerp(380, 640, drop), padding: '6px 14px', borderRadius: 10, background: C.gold, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.bg}}>'*'</div> : null}
      {drop >= 1 ? <T s={30} w={700} mono style={{position: 'absolute', left: 320, top: 780, whiteSpace: 'pre'}}>{"if ch in ['+',…] then lookahead := tok[ch]   → times"}</T> : null}
      <In at="drop" x={320} y={840} w={1400}><T s={28} w={700} mono style={{whiteSpace: 'pre'}}>{"else if ch in ['0'..'9'] then lookahead := number"}</T></In>
    </>
  );
};
void clamp01;
