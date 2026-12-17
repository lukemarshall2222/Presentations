// Scenes for section 5: Three modes
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS, Ring} from '../kit';
import {CodeCard, Results, Mark, Contract, paintRust, ErrBlock} from '../verus';
import {Fx} from '../fx';
import {Ill, Lbl, lerp, clamp01, LineGlow, lineTop, ColBox, Question} from '../motifs';

const chip = (c: string, extra: React.CSSProperties = {}): React.CSSProperties => ({borderRadius: 10, border: `2px solid ${c}`, background: rgba(c, 0.14), padding: '4px 14px', fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'nowrap', ...extra});

// ---------------------------------------------------------------- F21 Three modes
type Tile = {t: string; m: 'e' | 's' | 'p'; i: number};
const TILES: Tile[] = [
  {t: 'fn octuple(x1: i8) -> (x8: i8)', m: 'e', i: 0}, {t: 'requires -16 <= x1 < 16,', m: 's', i: 1}, {t: 'assert(n == 80);', m: 'p', i: 2},
  {t: 'spec fn min(x: int, y: int)', m: 's', i: 3}, {t: 'fn main() {', m: 'e', i: 4}, {t: 'assert(min(10, 20) == 10);', m: 'p', i: 5},
  {t: 'fn print_two_digit_number(i: i8)', m: 'e', i: 6}, {t: 'ensures x8 == 8 * x1,', m: 's', i: 7}, {t: 'assert(x == 1);', m: 'p', i: 8},
  {t: 'let sum1: u8 = x + y;', m: 'e', i: 9}, {t: 'requires x + y < 256,', m: 's', i: 10}, {t: 'assert(0 <= u < 256);', m: 'p', i: 11},
  {t: 'fn equal2<A: Eq>(x: A, y: A)', m: 'e', i: 12}, {t: 'fn test_u8(u: u8)', m: 'e', i: 13},
];
const MC: Record<string, string> = {e: M.ex, s: M.sp, p: M.pf};
export const F21: React.FC = () => {
  const S = useS();
  const split = S.ease('6.7s', 22);
  const fold = S.ease('24.2s', 20);
  const satAt: Record<string, string> = {e: '8.6s', s: '17.7s', p: '20.0s'};
  const pos = (t: Tile) => {
    const c0 = t.i % 3, r0 = Math.floor(t.i / 3);
    const a = {x: 100 + c0 * 580, y: 260 + r0 * 105};
    const order = TILES.filter(u => u.m === t.m).indexOf(t);
    const b = t.m === 'e' ? {x: 100, y: 300 + order * 105} : t.m === 's' ? {x: 1000, y: 300 + order * 105} : {x: 1420, y: 300 + order * 105};
    return {x: lerp(a.x, b.x, split), y: lerp(a.y, b.y, split)};
  };
  const tileEl = (t: Tile) => {
    const p = pos(t);
    const w = t.m === 'e' ? 560 : 400;
    return (
      <div key={t.i} style={{position: 'absolute', left: p.x, top: p.y, width: w, boxSizing: 'border-box', borderRadius: 12, background: '#111318', border: `2px solid ${MC[t.m]}`, padding: '10px 14px 10px 26px', fontFamily: MONO, fontSize: 22, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', opacity: 1 - fold, transform: `scale(${1 - 0.5 * fold})`}}>
        <div style={{position: 'absolute', left: 8, top: 10, bottom: 10, width: 6, borderRadius: 3, background: MC[t.m]}} />
        {paintRust(t.t, t.i)}
      </div>
    );
  };
  const group = (m: 'e' | 's' | 'p') => {
    const at = satAt[m];
    const amt = S.ease(at, 24);
    const tiles = TILES.filter(t => t.m === m).map(tileEl);
    if (fold >= 1) return null;
    if (S.on(at) && !S.on(at, 30)) return <Fx key={m} x={0} y={0} w={1920} h={1080} effects={[saturation({amount: amt})]}>{tiles}</Fx>;
    return <div key={m} style={{position: 'absolute', inset: 0, filter: S.on(at, 30) ? undefined : 'grayscale(1)'}}>{tiles}</div>;
  };
  const kw = (k: string, at: string) => { const p = S.ease(at, 14); return <span style={{display: 'inline-block', width: p * (k.length + 1) * 19.2, overflow: 'hidden', verticalAlign: 'top', whiteSpace: 'pre', color: MC[k[0] === 'e' ? 'e' : k[0] === 's' ? 's' : 'p'], fontWeight: 700, opacity: p}}>{k} </span>; };
  const ROW = (i: number, pre: React.ReactNode, body: string, c: string) => (
    <div key={i} style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 32, color: C.text, height: 64, whiteSpace: 'pre'}}>
      <div style={{width: 8, height: 40, borderRadius: 4, background: c, marginRight: 18}} /><span style={{whiteSpace: 'pre'}}>{pre}{paintRust(body, 'r' + i)}</span>
    </div>
  );
  const hollowP = S.on('35.4s') ? 1 - S.lin('35.4s', 40, 20) : 0;
  return (
    <>
      <H color={C.violet}>Three modes</H>
      {group('e')}{group('s')}{group('p')}
      <Lbl x={100} y={250} s={26} c={M.ex} w={700} at="8.6s" out="24.2s">exec: ordinary Rust, compiled and run</Lbl>
      <Lbl x={1000} y={250} s={26} c={C.slate} w={700} at="12.5s" out="24.2s">ghost: checked, then erased</Lbl>
      <Lbl x={1000} y={735} s={26} c={M.sp} w={700} at="17.7s" out="24.2s">spec: what's true</Lbl>
      <Lbl x={1420} y={735} s={26} c={M.pf} w={700} at="20.0s" out="24.2s">proof: why it's true</Lbl>
      <Ill x={1640} y={200} at={0} />
      {/* the tree */}
      {S.on('24.2s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('24.2s', 14, 6)}}>
          <Svg>
            {[[1460, 330, 1260, 460], [1460, 330, 1660, 460], [1260, 520, 1150, 640], [1260, 520, 1370, 640]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.line} strokeWidth={4} />)}
          </Svg>
          {[['code', 1460, 290, C.text], ['ghost', 1260, 490, C.slate], ['exec', 1660, 490, M.ex], ['spec', 1150, 670, M.sp], ['proof', 1370, 670, M.pf]].map(([t, x, y, c]: any) => (
            <div key={t} style={{position: 'absolute', left: x - 80, top: y - 30, width: 160, textAlign: 'center', ...chip(c, {fontFamily: FONT, fontSize: 30, fontWeight: 700})}}>{t}</div>
          ))}
        </div>
      ) : null}
      {/* every function has a mode */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 100, top: 300, opacity: S.lin('s3', 10)}}>
          {ROW(0, kw('spec', '29.0s'), 'fn f1(x: int) -> int { x / 2 }', M.sp)}
          {ROW(1, kw('proof', '30.5s'), 'fn f2(x: int) -> int { x / 2 }', M.pf)}
          {ROW(2, kw('exec', '32.0s'), 'fn f3(x: u64) -> u64 { x / 2 }', M.ex)}
          {ROW(3, <span style={{position: 'relative'}}>{hollowP > 0 ? <span style={{position: 'absolute', left: -110, top: -2, color: 'transparent', WebkitTextStroke: `1.2px ${M.ex}`, opacity: hollowP, fontWeight: 700}}>exec</span> : null}</span>, 'fn f4(x: u64) -> u64 { x / 2 } // exec', M.ex)}
        </div>
      ) : null}
      <Lbl x={100} y={600} s={30} c={C.text} w={700} at="33.6s">exec is the default: a plain fn is exec</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F22 Who can call whom
const STEP = {e: {x: 140, y: 380, w: 460}, p: {x: 600, y: 580, w: 460}, s: {x: 1060, y: 780, w: 460}};
const Vane: React.FC<{x: number; y: number; ang: number; c: string; jam?: boolean}> = ({x, y, ang, c, jam}) => (
  <g transform={`translate(${x},${y})`}>
    <line x1={0} y1={0} x2={0} y2={-70} stroke={C.dim} strokeWidth={4} />
    <g transform={`translate(0,-70) rotate(${ang})`}>
      <line x1={-36} y1={0} x2={36} y2={0} stroke={c} strokeWidth={5} />
      <polygon points="36,0 22,-9 22,9" fill={c} />
      <polygon points="-36,0 -48,-12 -42,0 -48,12" fill={c} />
    </g>
    {jam ? <text x={0} y={-100} fill={M.bad} fontFamily={FONT} fontWeight={800} fontSize={28} textAnchor="middle">✕</text> : null}
  </g>
);
const Gust: React.FC<{d: string; p: number; c: string; f: number; o?: number}> = ({d, p, c, f, o = 1}) => p > 0 ? (
  <g opacity={o}>
    {[0, 1, 2].map(i => <path key={i} d={d} transform={`translate(0 ${(i - 1) * 14})`} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" strokeDasharray={`${40 + i * 10} 26`} strokeDashoffset={-f * 6 - i * 20} opacity={p * (0.9 - i * 0.2)} pathLength={undefined} />)}
  </g>
) : null;
export const F22: React.FC = () => {
  const S = useS();
  const f = S.f;
  const st = (k: string) => S.ease(k, 14);
  const bright = (k: number) => S.ease('33.3s', 14, k * 6);
  const steps: [keyof typeof STEP, string, string, number][] = [['e', '5.1s', 'exec', 0], ['p', '6.3s', 'proof', 1], ['s', '7.8s', 'spec', 2]];
  const down = S.on('9.7s') && !S.on('s2');
  const across = S.on('21.8s') && !S.on('s3');
  const up = S.on('24.8s');
  const quiver = up ? 6 * Math.sin(f * 2.1) : 0;
  const vaneAng = (k: 'e' | 'p' | 's') => {
    if (k === 'p' && up) return -90 + quiver;
    if (across) return 0;
    if (down && k !== 's') return 60;
    return 30;
  };
  const gO = (k: string) => S.lin(k, 12);
  return (
    <>
      <H color={C.violet}>Who can call whom</H>
      <Svg>
        {steps.map(([k, at, label, i]) => {
          const s = STEP[k], p = st(at);
          const c = MC[k];
          const b = bright(i);
          return p > 0 ? (
            <g key={k} opacity={p}>
              <rect x={s.x} y={s.y} width={s.w} height={1000 - s.y} fill={rgba(c, 0.1 + 0.15 * b)} stroke={c} strokeWidth={4} />
              <text x={s.x + 24} y={s.y + 50} fill={c} fontFamily={FONT} fontWeight={800} fontSize={40}>{label}</text>
            </g>
          ) : null;
        })}
        {S.on('36.8s') ? <path d={`M${STEP.e.x + STEP.e.w - 6},${STEP.e.y} l0,${-24} l-30,0`} fill="none" stroke={C.text} strokeWidth={6} opacity={S.lin('36.8s', 8)} /> : null}
        {S.on('s1') ? <>
          <Vane x={STEP.e.x + 360} y={STEP.e.y} ang={vaneAng('e')} c={M.ex} />
          <Vane x={STEP.p.x + 360} y={STEP.p.y} ang={vaneAng('p')} c={M.pf} jam={up} />
          <Vane x={STEP.s.x + 360} y={STEP.s.y} ang={vaneAng('s')} c={M.sp} />
        </> : null}
        {down ? <>
          <Gust d={`M${400},${STEP.e.y - 40} C${560},${STEP.e.y - 30} ${640},${STEP.p.y - 120} ${760},${STEP.p.y - 30}`} p={gO('9.7s')} c={M.pf} f={f} />
          <Gust d={`M${420},${STEP.e.y - 70} C${800},${STEP.e.y - 90} ${1000},${STEP.s.y - 260} ${1200},${STEP.s.y - 30}`} p={gO('12.2s')} c={M.sp} f={f} />
          <Gust d={`M${900},${STEP.p.y - 40} C${1000},${STEP.p.y - 30} ${1080},${STEP.s.y - 120} ${1240},${STEP.s.y - 30}`} p={gO('13.9s')} c={M.sp} f={f} />
        </> : null}
        {down && S.on('15.0s') ? <ellipse cx={590} cy={STEP.e.y - 20} rx={210} ry={80} fill="none" stroke={M.pf} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('15.0s', 10)} transform={`rotate(30 590 ${STEP.e.y - 20})`} /> : null}
        {across ? (['e', 'p', 's'] as const).map(k => <Gust key={k} d={`M${STEP[k].x + 40},${STEP[k].y - 40} L${STEP[k].x + STEP[k].w - 40},${STEP[k].y - 40}`} p={gO('21.8s')} c={MC[k]} f={f} />) : null}
        {up ? <Gust d={`M${STEP.p.x + 200},${STEP.p.y - 30} L${STEP.p.x + 20},${STEP.p.y - 30}`} p={1 - S.lin('24.8s', 30, 10)} c={M.pf} f={f} /> : null}
      </Svg>
      <Lbl x={160} y={STEP.e.y + 80} s={24} c={M.pf} mono at="15.0s" out="s2">only inside proof {'{ … }'}</Lbl>
      <Lbl x={1100} y={300} s={30} c={C.text} w={700} at="9.7s" out="s2">calls go down</Lbl>
      <Lbl x={1100} y={300} s={30} c={C.text} w={700} at="21.8s" out="s3">or across, to the same mode</Lbl>
      <Lbl x={1100} y={260} s={30} c={M.bad} w={700} at="24.8s" out="s4">calls that go up are rejected</Lbl>
      <Ill x={1600} y={960} at="s1" />
      {S.on('28.6s') ? (
        <div style={{position: 'absolute', left: 1060, top: 310, opacity: S.lin('28.6s', 10) * (1 - S.lin('s4', 10))}}>
          {[['…lemma_small', 'proof', 'exec → proof, outside a proof block'], ['…p', 'proof', 'spec → proof'], ['…e', 'exec', 'proof → exec']].map(([fn, m, h], i) => (
            <div key={i} style={{marginBottom: 12}}>
              <div style={{fontFamily: MONO, fontSize: 22, color: C.text}}><span style={{color: M.bad, fontWeight: 700}}>error</span>: cannot call function `{fn}` with mode {m}</div>
              <div style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>↑ {h}</div>
            </div>
          ))}
        </div>
      ) : null}
      <Lbl x={1100} y={300} s={30} c={C.text} w={700} width={700} at="s4">Code calls its own mode, or anything more ghostly.</Lbl>
      <Lbl x={1100} y={390} s={30} c={M.ex} w={700} width={700} at="36.8s">Ghost code never calls into the code that runs.</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F23 Who sees a spec body
export const F23: React.FC = () => {
  const S = useS();
  const unf = S.ease('10.0s', 12), refold = S.ease('10.0s', 10, 24);
  const topO = 1 - S.lin('s2', 12);
  const closed = S.on('22.0s');
  const lift = S.ease('18.3s', 30);
  const roll = S.ease('22.0s', 26);
  const fogO = closed ? roll : 1 - lift;
  const m2unf = S.ease('20.1s', 14);
  const together = S.ease('27.8s', 16);
  return (
    <>
      <H color={C.violet}>Who sees a spec body</H>
      {topO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: topO}}>
          <CodeCard x={100} y={250} w={820} s={28} gut lines={[{t: 'spec fn min(x: int, y: int) -> int {', m: 's'}, {t: '    if x <= y { x } else { y }', m: 's'}, {t: '}', m: 's'}]} />
          <CodeCard at="s1" x={100} y={440} w={820} s={28} gut lines={[{t: 'assert(min(10, 20) == 10);', m: 'p'}]} />
          <Mark at="8.2s" x={840} y={448} s={44} />
          {S.on('10.0s') ? (
            <div style={{position: 'absolute', left: 140, top: 560, fontFamily: MONO, fontSize: 32, color: C.text, ...chip(M.sp, {fontSize: 32}), transformOrigin: '0 50%', transform: `scaleX(${refold > 0 ? lerp(1, 0.9, refold) : lerp(0.4, 1, unf)})`}}>
              {refold > 0.5 ? '10' : unf > 0.3 ? paintRust('if 10 <= 20 { 10 } else { 20 }', 'u') : 'min(10, 20)'}
            </div>
          ) : null}
          <Lbl x={140} y={640} s={26} c={M.sp} at="10.0s">Verus unfolds the body</Lbl>
          <Contract at="11.6s" x={1060} y={420} w={600} s={24} sig="fn octuple(x1: i8) -> (x8: i8)" req={[{t: '-16 <= x1 < 16,'}]} ens={[{t: 'x8 == 8 * x1,'}]} />
          <Lbl x={1060} y={660} s={26} c={C.dim} at="11.6s">compare: only the contract counts</Lbl>
        </div>
      ) : null}
      {/* two modules and the fog between them (illustration) */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s2', 12)}}>
          {[0, 1].map(i => (
            <div key={i} style={{position: 'absolute', left: i ? 1060 : 100, top: 260, width: 760, height: 520, boxSizing: 'border-box', borderRadius: 24, border: `3px solid ${C.line}`, background: `linear-gradient(180deg, ${rgba(C.panel, 0.4)}, ${rgba('#2b3a3a', 0.5)})`}}>
              <div style={{position: 'absolute', left: 24, top: 16, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>mod {i ? 'm2' : 'm1'}</div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 124, top: 330, fontFamily: MONO, fontSize: 22, color: C.text, lineHeight: 1.5, whiteSpace: 'pre'}}>
            <div>{paintRust(`pub ${closed ? 'closed' : 'open'} spec fn min(x: int, y: int) -> int {`, 'a')}</div>
            <div>{paintRust('    if x <= y { x } else { y }', 'b')}</div>
            <div>{paintRust('}', 'c')}</div>
          </div>
          {/* the fog */}
          {closed ? <div style={{position: 'absolute', left: lerp(840, 110, roll), top: 330, width: lerp(240, 760, roll), height: 430, opacity: roll, background: rgba('#c9ced9', 0.96), borderRadius: 50, boxShadow: `0 0 40px 24px ${rgba('#c9ced9', 0.85)}`}} />
          : <div style={{position: 'absolute', left: 860, top: 280, width: 200, height: 480, opacity: fogO, background: rgba('#c9ced9', 0.9), borderRadius: 60, boxShadow: `0 0 40px 24px ${rgba('#c9ced9', 0.7)}`}} />}
          {closed && S.on('23.6s') ? <div style={{position: 'absolute', left: 300, top: 300, ...chip(M.sp, {fontSize: 26}), opacity: S.lin('23.6s', 10)}}>min(x: int, y: int) -&gt; int</div> : null}
          {!closed && S.on('20.1s') ? <Svg><Arrow at="20.1s" x1={1100} y1={480} x2={700} y2={400} color={C.text} w={3} dash /></Svg> : null}
          {/* m2 */}
          {!closed ? (
            <div style={{position: 'absolute', left: 1090, top: 420, ...chip(M.pf, {fontSize: 24})}}>{m2unf > 0.5 ? paintRust('assert(10 == 10);', 'v') : paintRust('assert(min(10, 20) == 10);', 'w')}</div>
          ) : (
            <>
              <div style={{position: 'absolute', left: 1090, top: 400, fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre'}}>
                {paintRust('assert(', 'x')}<span style={{background: rgba(C.amber, 0.35 * together), borderRadius: 6}}>{paintRust('min(10, 20)', 'y')}</span>{paintRust(' == ', 'z')}<span style={{background: rgba(C.amber, 0.35 * together), borderRadius: 6}}>{paintRust('min(10, 20)', 'q')}</span>{paintRust(');', 'r')}
              </div>
              <Mark at="27.8s" d={14} x={1640} y={392} s={44} />
              <div style={{position: 'absolute', left: 1090, top: 480, fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre', opacity: S.lin('29.8s', 8)}}>{paintRust('assert(min(10, 20) == 10);', 's')}</div>
              <Mark at="29.8s" x={1640} y={472} s={44} kind="bad" />
            </>
          )}
          <Lbl x={1090} y={340} s={26} c={C.dim} at="18.3s" out="22.0s">sees the body</Lbl>
          <Lbl x={1090} y={340} s={26} c={C.dim} at="23.6s">sees only the name</Lbl>
          <Ill x={1660} y={790} at="s2" />
        </div>
      ) : null}
      <Lbl x={100} y={810} s={30} c={M.sp} w={700} at="31.4s">open: an abbreviation</Lbl>
      <Lbl x={1060} y={810} s={30} c={M.sp} w={700} at="33.5s">closed: an abstraction</Lbl>
      <In at="37.0s" x={100} y={880} w={1720}>
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '10px 16px', fontFamily: MONO, fontSize: 24, color: C.text}}>
          <span style={{color: M.bad, fontWeight: 700}}>error</span>: non-private spec function must be marked open or closed …
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F24 Spec as meaning, exec as method
export const F24: React.FC = () => {
  const S = useS();
  const lil = S.ease('4.9s', 20), road = S.ease('12.1s', 26), meet = S.ease('18.1s', 16);
  const grey = S.on('38.1s');
  const lit = (k: string) => S.on(k) ? 1 : 0;
  const IX = 1080, EX = 1760, MY = 470;
  return (
    <>
      <H color={C.violet}>Spec as meaning, exec as method</H>
      <CodeCard x={100} y={250} w={880} s={24} gut lines={[
        {t: 'spec fn min3(x: int, y: int, z: int) -> int {', m: 's'}, {t: '    min(x, min(y, z))', m: 's'}, {t: '}', m: 's'}, {t: ''},
        {t: 'fn compute_min3(x: u64, y: u64, z: u64) -> (m: u64)', m: 'e', at: 's1'},
        {t: '    ensures', m: 's', at: 's1'}, {t: '        m == min3(x as int, y as int, z as int),', m: 's', at: 's1'},
        {t: '{', m: 'e', at: 's1'}, {t: '    let mut m = x;', m: 'e', at: 's1'}, {t: '    if y < m { m = y; }', m: 'e', at: 's1'}, {t: '    if z < m { m = z; }', m: 'e', at: 's1'}, {t: '    m', m: 'e', at: 's1'}, {t: '}', m: 'e', at: 's1'},
      ]} hl={[{at: '18.1s', a: 6, b: 7, c: C.amber, until: 's3'}]} />
      <Svg>
        {S.on('4.9s') ? <>
          <path d={`M${IX + 120},${MY - 110} L${EX - 60},${MY - 110}`} stroke={M.sp} strokeWidth={8} strokeDasharray="800" strokeDashoffset={800 * (1 - lil)} opacity={0.4 + 0.6 * Math.max(lit('25.7s') * (1 - lit('27.6s')), 1 - lit('25.7s'))} fill="none" />
          <circle cx={(IX + EX) / 2 + 30} cy={MY - 110} r={14} fill={S.on('8.5s') ? M.sp : C.bg} stroke={M.sp} strokeWidth={4} />
        </> : null}
        {S.on('12.1s') ? <path d={`M${IX + 120},${MY + 40} C${IX + 220},${MY + 200} ${IX + 300},${MY + 200} ${IX + 340},${MY + 100} S${IX + 460},${MY - 20} ${IX + 520},${MY + 100} S${EX - 120},${MY + 200} ${EX - 60},${MY + 20}`} stroke={grey ? C.line : M.ex} strokeWidth={8} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - road)} opacity={lit('25.7s') && !lit('27.6s') ? 0.4 : 1} /> : null}
      </Svg>
      <In at="4.9s" x={IX - 60} y={MY - 40} w={200}><div style={chip(C.amber, {fontSize: 26, textAlign: 'center'})}>10, 20, 30</div></In>
      <Lbl x={IX - 60} y={MY + 20} s={24} c={C.dim} at="4.9s">for example</Lbl>
      <Lbl x={(IX + EX) / 2 - 90} y={MY - 170} s={24} c={M.sp} mono at="8.5s">min(x, min(y, z))</Lbl>
      {[['m = x', 1230, MY + 140], ['y < m?', 1430, MY - 20], ['z < m?', 1600, MY + 140]].map(([t, x, y]: any, i) => (
        <In key={i} at="12.1s" d={i * 8} x={x - 70} y={y} w={160}><div style={chip(M.ex, {fontSize: 22, textAlign: 'center', background: S.on('13.5s') && i > 0 ? rgba(M.ex, 0.35) : rgba(M.ex, 0.14)})}>{t} <span style={{color: C.amber}}>m=10</span></div></In>
      ))}
      <In at="18.1s" x={EX - 60} y={MY - 160} w={140}>
        <div style={{position: 'relative', height: 260}}>
          <div style={{position: 'absolute', left: 30, top: 40, width: 8, height: 220, background: C.dim}} />
          <div style={{position: 'absolute', left: -60, top: 0, ...chip(C.amber, {fontSize: 22, background: S.on('29.5s') ? rgba(C.amber, 0.4) : rgba(C.amber, 0.14)})}}>ensures</div>
          <div style={{position: 'absolute', left: -14, top: 150, ...chip(C.text, {fontSize: 30, fontWeight: 700})}}>10</div>
        </div>
      </In>
      <Lbl x={1080} y={260} s={26} c={M.sp} w={700} at="25.7s">spec: what the answer is</Lbl>
      <Lbl x={1080} y={700} s={26} c={M.ex} w={700} at="27.6s" out="s3">code: how to get it</Lbl>
      <Lbl x={1440} y={260} s={26} c={C.amber} w={700} at="29.5s">contract: they agree</Lbl>
      <Ill x={1640} y={740} at="4.9s" />
      <CodeCard at="s3" x={1060} y={780} w={760} s={24} gut lines={[{t: 'let m = compute_min3(10, 20, 30);', m: 'e'}, {t: 'assert(m == 10);', m: 'p'}]} />
      <Mark at="39.7s" x={1750} y={lineTop(780, 24, 2) - 6} s={44} />
      <Lbl x={100} y={940} s={26} c={C.dim} at="38.1s">the caller never looks at the body</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F25 Lemmas
const FACTS = (a: number, b: number) => [`min(${a}, ${b}) <= ${a}`, `min(${a}, ${b}) <= ${b}`, `min(${a}, ${b}) == ${a} || min(${a}, ${b}) == ${b}`];
export const F25: React.FC = () => {
  const S = useS();
  const hollow = S.on('41.0s');
  const v1 = S.on('20.2s'), v2 = S.on('20.8s'), w = S.on('31.9s');
  const fact = (k: number, t: string, at: string, d: number) => {
    const p = S.ease(at, 14, d);
    return S.on(at, d) ? <div key={t} style={{position: 'absolute', left: lerp(900, 1030, p), top: 760 + k * 40, opacity: p, fontFamily: MONO, fontSize: 22, color: C.text, whiteSpace: 'pre'}}>{paintRust(t, t)}</div> : null;
  };
  return (
    <>
      <H color={C.teal}>Lemmas</H>
      <CodeCard x={100} y={250} w={820} s={26} gut border={hollow ? M.pf : C.line} style={hollow ? {background: 'transparent', borderWidth: 3} : undefined} lines={[
        {t: 'pub proof fn lemma_min(x: int, y: int)', m: 'p'}, {t: '    ensures', m: 'p'},
        {t: '        min(x, y) <= x,', m: 'p'}, {t: '        min(x, y) <= y,', m: 'p'}, {t: '        min(x, y) == x || min(x, y) == y,', m: 'p'},
        {t: '{', m: 'p'}, {t: '}', m: 'p'},
      ]} />
      {S.on('7.0s') ? <div style={{position: 'absolute', left: 120, top: lineTop(250, 26, 6) - 2, width: 220, height: 26 * 1.45 * 2 + 4, border: `3px dashed ${M.pf}`, borderRadius: 10, opacity: S.lin('7.0s', 8)}} /> : null}
      <Lbl x={360} y={lineTop(250, 26, 6) + 16} s={24} c={M.pf} at="7.0s">empty body</Lbl>
      {[3, 4, 5].map((l, i) => <LineGlow key={l} x={100} y={250} w={820} s={26} line={l} at={S.at('13.8s', i * 6)} until="s2" c={M.ok} />)}
      {/* m1: the body is visible */}
      <In at="s1" out="s2" x={1000} y={250} w={820}>
        <div style={{borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6), padding: '14px 20px'}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>mod m1</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.text, marginTop: 8, whiteSpace: 'pre'}}>{paintRust('min(x, y) = if x <= y { x } else { y }', 'm1')}</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: M.ok, marginTop: 8, opacity: S.lin('13.8s', 10)}}>the solver proves the lemma with no help</div>
        </div>
      </In>
      {S.on('13.8s') && !S.on('s2') ? <Svg>{[3, 4, 5].map((l, i) => <Arrow key={l} at={S.at('13.8s', i * 6)} x1={1000} y1={330} x2={760} y2={lineTop(250, 26, l) + 18} color={M.ok} w={3} head={false} />)}</Svg> : null}
      {/* the template */}
      <In at="s2" x={100} y={600} w={820}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontSize: 32, color: C.text}}>
          lemma_min(
          {[[v1 ? (w ? '100' : '10') : '', 'x'], [v2 ? (w ? '200' : '20') : '', 'y']].map(([v, ph], i) => (
            <span key={i} style={{minWidth: 90, textAlign: 'center', borderRadius: 10, border: `3px dashed ${M.pf}`, padding: '2px 10px', color: v ? C.amber : C.dim}}>{v || ph}</span>
          ))})
        </div>
        <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 10}}>a template with two blanks</div>
      </In>
      <In at="37.5s" x={100} y={740} w={420}><div style={chip(M.pf, {fontFamily: FONT, fontSize: 28, fontWeight: 700})}>result: a fact</div></In>
      <Ill x={100} y={820} at="s2" />
      {/* m2: min closed; the table */}
      <In at="s2" x={1000} y={560} w={820} h={440}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6)}} />
        <div style={{position: 'absolute', left: 20, top: 12, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>mod m2 <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontWeight: 500}}>min is closed</span></div>
        <div style={{position: 'absolute', left: 20, top: 58, fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre', lineHeight: 1.6}}>
          <div style={{opacity: S.lin('26.6s', 8, -14)}}>{paintRust('assert(min(10, 20) == 10);', 'a1')}</div>
          <div style={{opacity: S.lin('29.4s', 8)}}>{paintRust('assert(min(100, 200) == 100);', 'a2')}</div>
        </div>
        <div style={{position: 'absolute', left: 20, top: 150, right: 20, height: 2, background: C.line}} />
        <div style={{position: 'absolute', left: 20, top: 158, fontFamily: FONT, fontSize: 24, color: C.dim}}>facts on the table</div>
      </In>
      <Mark at="26.6s" x={1720} y={612} s={42} />
      <Mark at="30.2s" out="34.0s" x={1720} y={650} s={42} kind="bad" />
      <Mark at="34.0s" x={1720} y={650} s={42} />
      {FACTS(10, 20).map((t, k) => fact(k, t, '21.8s', k * 5))}
      {FACTS(100, 200).map((t, k) => fact(k + 3, t, '32.5s', k * 5))}
    </>
  );
};

// ---------------------------------------------------------------- F26 Proof blocks
export const F26: React.FC = () => {
  const S = useS();
  const X = 640, Y = 260, s = 28, W = 860;
  const ch1 = lineTop(Y, s, 2) - 6, ch2 = lineTop(Y, s, 6) + 6;
  const hollow = S.on('22.1s');
  const lan = S.ease('11.9s', 24);
  const pulse = S.on('35.0s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('35.0s')) / 3) : 0;
  return (
    <>
      <H color={C.teal}>Proof blocks</H>
      {/* the corridor and its chamber (illustration) */}
      <div style={{position: 'absolute', left: X - 30, top: Y - 20, width: W + 60, height: 420, borderLeft: `6px solid ${rgba(M.ex, 0.6)}`, borderRight: `6px solid ${rgba(M.ex, 0.6)}`, background: rgba(M.ex, 0.06)}} />
      {S.on('3.0s') ? (
        <div style={{position: 'absolute', left: 340, top: ch1, width: 1510, height: ch2 - ch1, boxSizing: 'border-box', borderRadius: 18, border: `4px ${hollow ? 'dashed' : 'solid'} ${M.pf}`, background: hollow ? 'transparent' : rgba(M.pf, 0.12), opacity: S.lin('3.0s', 10)}}>
          <div style={{position: 'absolute', left: 360, top: -8, width: 120, height: 10, background: C.bg}} />
          <div style={{position: 'absolute', left: 360, bottom: -8, width: 120, height: 10, background: C.bg}} />
        </div>
      ) : null}
      <CodeCard x={X} y={Y} w={W} s={s} gut lines={[
        {t: 'fn with_block() {', m: 'e'}, {t: '    proof {', m: 'p'}, {t: '        lemma_min(10, 20);', m: 'p'}, {t: '        lemma_min(100, 200);', m: 'p'}, {t: '    }', m: 'p'},
        {t: '    assert(min(10, 20) == 10);    // succeeds', m: 'p'}, {t: '    assert(min(100, 200) == 100); // succeeds', m: 'p'}, {t: '}', m: 'e'},
      ]} hl={[{at: '8.4s', a: 3, b: 4, c: M.pf, until: '11.9s'}]} />
      {[0, 1].map(i => S.on('8.4s', i * 6) ? (
        <div key={i} style={{position: 'absolute', left: 1540, top: lerp(lineTop(Y, s, 3 + i), lineTop(Y, s, 6 + i), lan) - 2, display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin('8.4s', 8, i * 6)}}>
          <div style={{width: 22, height: 30, borderRadius: 6, background: C.amber, boxShadow: `0 0 16px ${C.amber}`}} />
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber}}>facts about {i ? 'min(100, 200)' : 'min(10, 20)'}</span>
        </div>
      ) : null)}
      <Mark at="13.1s" x={1440} y={lineTop(Y, s, 6) - 4} s={40} />
      <Mark at="13.1s" d={4} x={1440} y={lineTop(Y, s, 7) - 4} s={40} />
      {S.on('18.5s') ? <div style={{position: 'absolute', left: 370, top: ch1 + 30, display: 'flex', flexDirection: 'column', gap: 12, opacity: S.lin('18.5s', 8) * (hollow ? 0.4 : 1)}}>
        <span style={chip(M.sp)}>i: int</span><span style={chip(M.sp)}>n: nat</span>
      </div> : null}
      <Lbl x={340} y={ch2 + 10} s={24} c={M.pf} at="22.1s">erased when you compile</Lbl>
      <Ill x={100} y={Y} at="3.0s" />
      {/* a second corridor: no chamber */}
      <div style={{position: 'absolute', left: X - 30, top: 730, width: W + 60, height: 200, borderLeft: `6px solid ${rgba(M.ex, 0.6)}`, borderRight: `6px solid ${rgba(M.ex, 0.6)}`, background: rgba(M.ex, 0.06), opacity: S.lin('s3', 10)}} />
      <CodeCard at="s3" x={X} y={740} w={W} s={28} gut lines={[{t: 'fn test() {', m: 'e'}, {t: '    let a: u8 = 5;', m: 'e'}, {t: '    lemma_small(a);', m: 'e', c: S.on('28.4s') ? M.bad : undefined}, {t: '}', m: 'e'}]}
        marks={[{at: '28.4s', line: 3, a: 4, b: 18, c: M.bad}]} />
      {S.on('35.0s') ? <div style={{position: 'absolute', left: X + 10, top: lineTop(740, 28, 3) - 8, width: 420, height: 56, borderRadius: 12, border: `3px dashed ${M.pf}`, opacity: 0.4 + 0.6 * pulse}} /> : null}
      <Lbl x={X + 440} y={lineTop(740, 28, 3) + 4} s={24} c={M.pf} at="35.0s">the way in: proof {'{ … }'}</Lbl>
      <In at="28.4s" x={100} y={950} w={1720}>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}><span style={{color: M.bad, fontWeight: 700}}>error</span>: cannot call function `…lemma_small` with mode proof</div>
      </In>
      <Lbl x={100} y={760} s={26} c={M.ex} at="26.1s" width={500}>outside a proof block: on the bare floor</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F27 Your turn: what escapes assert … by
export const F27: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 28;
  const press = S.on('29.6s') ? 4 * Math.sin(S.f * 1.3) : 0;
  const slip = S.ease('32.1s', 24);
  const CX = 1000, CY = 350, CW = 820, CH = 400;
  const facts = [...FACTS(10, 20), ...FACTS(100, 200)];
  return (
    <>
      <H color={C.amber}>Your turn: what escapes assert … by</H>
      <Lbl x={X} y={210} s={24} c={C.dim} at={0}>in m2, with min closed</Lbl>
      <CodeCard x={X} y={Y} w={860} s={s} gut lines={[
        {t: 'assert(min(10, 20) == 10) by {', m: 'p'}, {t: '    lemma_min(10, 20);', m: 'p'}, {t: '    lemma_min(100, 200);', m: 'p'}, {t: '}', m: 'p'},
        {t: 'assert(min(10, 20) == 10);', m: 'p', at: '14.6s'}, {t: 'assert(min(100, 200) == 100);', m: 'p', at: '14.6s'},
      ]} marks={[{at: '23.5s', line: 6, a: 7, b: 28}]} />
      <ColBox x={X} y={Y} s={s} line={1} a={0} b={25} at="2.0s" out="2.9s" gut />
      <ColBox x={X} y={Y} s={s} line={1} a={26} b={28} at="2.9s" out="3.8s" gut />
      <ColBox x={X} y={Y} s={s} line={1} a={29} b={30} at="3.8s" out="10.5s" gut />
      <LineGlow x={X} y={Y} w={860} s={s} line={2} at="10.5s" until="14.6s" c={M.pf} />
      <LineGlow x={X} y={Y} w={860} s={s} line={3} at="12.3s" until="14.6s" c={M.pf} />
      {[5, 6].map(l => S.on('14.6s') ? <div key={l} style={{position: 'absolute', left: 900, top: lineTop(Y, s, l) - 2, width: 46, height: 42, borderRadius: 8, border: `2px dashed ${C.dim}`, opacity: S.lin('14.6s', 8)}} /> : null)}
      <Mark at="21.9s" x={896} y={lineTop(Y, s, 5) - 4} s={48} />
      <Mark at="23.5s" x={896} y={lineTop(Y, s, 6) - 4} s={48} kind="bad" />
      <Lbl x={X} y={540} s={26} c={M.bad} mono at="23.5s">error: assertion failed</Lbl>
      <Question at="15.6s" out="s3">Which of the last two asserts verify?</Question>
      <Ring x={1760} y={160} />
      {/* the sealed capsule (illustration) */}
      {S.on('25.6s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('25.6s', 12)}}>
          <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, borderRadius: 60, border: `5px solid ${M.pf}`, background: rgba(M.pf, 0.08), boxShadow: `inset 0 0 30px ${rgba(M.pf, 0.3)}`}} />
          <div style={{position: 'absolute', left: CX + 20, top: CY - 44, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: M.pf}}>the by block, sealed</div>
          {facts.map((t, i) => (
            <div key={i} style={{position: 'absolute', left: CX + 40 + (S.on('29.6s') ? (i % 2 ? press : -press) : 0), top: CY + 34 + i * 56 + (S.on('29.6s') ? press * (i % 3 - 1) * 0.5 : 0), ...chip(M.pf, {fontSize: 22, padding: '4px 12px'})}}>{paintRust(t, 'f' + i)}</div>
          ))}
          <svg width={80} height={60} style={{position: 'absolute', left: CX + CW / 2 - 40, top: CY + CH - 8}}><polygon points="10,0 70,0 40,40" fill={M.pf} /></svg>
          {S.on('32.1s') ? <div style={{position: 'absolute', left: CX + CW / 2 - 130, top: lerp(CY + CH - 80, CY + CH + 70, slip), width: 260, textAlign: 'center', ...chip(M.ok, {fontSize: 24}), opacity: Math.min(1, slip * 3)}}>min(10, 20) == 10</div> : null}
          <Lbl x={CX + CW / 2 + 150} y={CY + CH + 76} s={24} c={C.dim} at="32.1s" d={14}>only the claim comes out</Lbl>
          <Ill x={CX + 560} y={CY - 40} />
        </div>
      ) : null}
      <Lbl x={X} y={620} s={28} c={C.text} width={860} at="33.2s">Helper facts stay local: they don't clutter everything after.</Lbl>
    </>
  );
};
