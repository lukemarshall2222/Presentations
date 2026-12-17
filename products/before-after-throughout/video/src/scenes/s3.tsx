// Scenes for section 3: Throughout (S3-1 grayscale, S3-2 saturation, S3-3 radial-wipe, S3-4, S3-5 pause)
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {saturation} from '@remotion/effects/saturation';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Svg, Arrow, Ring} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {Report, txt, lerp, clamp01, bell, Cap, Lab, ly, cx, grey} from '../motifs';
import {LOOP_ADD} from './s0';

// ---------------------------------------------------------------- the state card after the loop
const CW = 760, CH = 400;
/** The state card's body: heading, n, total, the ring arrow for the loop that ran. grey renders it as luma greys. */
const StateBody: React.FC<{grey?: boolean}> = ({grey: g}) => {
  const k = (c: string) => (g ? grey(c) : c);
  return (
    <div style={{position: 'relative', width: CW, height: CH, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${k(C.slate)}`, background: '#1c2028'}}>
      <div style={{position: 'absolute', left: 28, top: 20, ...txt(24, 800, k(C.gold)), letterSpacing: 2.5, textTransform: 'uppercase'}}>after the loop</div>
      {[['n', 90], ['total', 180]].map(([v, y]) => (
        <div key={v} style={{position: 'absolute', left: 28, top: y as number, padding: '8px 22px', borderRadius: 12, border: `3px solid ${k(C.blue)}`, background: rgba(k(C.blue), 0.18), ...txt(40, 700, k(C.blue), true)}}>{v}</div>
      ))}
      <svg width={120} height={120} style={{position: 'absolute', right: 30, top: 24}}>
        <path d="M 95 60 A 35 35 0 1 1 60 25" fill="none" stroke={k(C.teal)} strokeWidth={7} strokeLinecap="round" />
        <polygon points="60,10 78,25 60,40" fill={k(C.teal)} />
      </svg>
      <div style={{position: 'absolute', right: 26, top: 146, ...txt(22, 600, k(C.teal))}}>the loop ran</div>
    </div>
  );
};

export const F11: React.FC = () => {
  const S = useS();
  const X = 960, Y = 290;
  const t0 = S.at('4.32s'), wd = 45;
  const inWin = S.f >= t0 && S.f < t0 + wd;
  const after = S.f >= t0 + wd;
  const nCol = S.on('7.44s') ? S.lin('7.44s', 16) : 0;
  const fact = S.on('13.52s');
  const turn = S.ease('15.60s', 14);
  const over = S.ease('22.40s', 30);
  const NX = 1000, NY = 820, U = 150; // number line: total from 0 to 5
  return (
    <>
      <H color={C.blue}>What survives a loop</H>
      <CodeCard x={100} y={290} w={720} s={30} gut at="0.48s" lines={LOOP_ADD} />
      {/* the state card: drains to grey on "little." */}
      <In at="1.60s" x={X} y={Y} w={CW} h={CH} from="left">
        <Fx w={CW} h={CH} effects={inWin ? [grayscale({amount: clamp01((S.f - t0) / wd)})] : []}>
          <StateBody grey={after} />
        </Fx>
        {/* n regains its colour */}
        {nCol > 0 ? (
          <div style={{position: 'absolute', left: 28, top: 90, opacity: nCol, padding: '8px 22px', borderRadius: 12, border: `3px solid ${C.blue}`, background: '#24344d', ...txt(40, 700, C.blue, true)}}>n</div>
        ) : null}
        {S.on('7.44s') ? <div style={{position: 'absolute', left: 130, top: 100, opacity: nCol, ...txt(26, 600, C.text)}}>never written by the loop</div> : null}
        {S.on('10.56s') ? <div style={{position: 'absolute', left: 470, top: 92, opacity: S.lin('10.56s', 10), ...txt(40, 800, C.green, true)}}>=</div> : null}
        {S.on('10.56s') ? <div style={{position: 'absolute', left: 510, top: 100, opacity: S.lin('10.56s', 10), ...txt(26, 600, C.green)}}>the same</div> : null}
        {fact ? (
          <div style={{position: 'absolute', left: 230, top: 186, opacity: S.lin('13.52s', 10), ...txt(36, 700, C.gold, true)}}>
            {turn < 0.5 ? <span style={{opacity: 1 - 2 * turn}}>!(total &lt; n)</span> : <span style={{opacity: 2 * turn - 1}}>total &gt;= n</span>}
          </div>
        ) : null}
        {S.on('15.60s') ? <div style={{position: 'absolute', left: 230, top: 236, opacity: S.lin('15.60s', 10, 6), ...txt(24, 600, C.text)}}>the condition is now false</div> : null}
        {/* the missing fact */}
        {S.on('24.00s') ? (
          <div style={{position: 'absolute', left: 28, top: 296, width: CW - 56, height: 70, borderRadius: 10, border: `3px dashed ${rgba(C.violet, 0.65)}`, opacity: S.lin('24.00s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {S.on('25.92s') ? <span style={{...txt(34, 700, C.violet, true), opacity: 0.5 * S.lin('25.92s', 14), transform: `translateY(${-6 * Math.sin(S.f / 8)}px)`}}>total &lt;= n</span> : null}
          </div>
        ) : null}
      </In>
      <Report x={100} y={700} w={600} fn="loop_add" at="s1" rows={[{t: 'result == n', st: [['17.36s', 'q']]}]} />
      {/* total could have overshot */}
      {S.on('22.40s') ? (
        <div style={{opacity: S.lin('22.40s', 12)}}>
          <Svg>
            <line x1={NX} y1={NY} x2={NX + 5 * U} y2={NY} stroke={C.line} strokeWidth={4} />
            {[0, 1, 2, 3, 4, 5].map(v => (
              <g key={v}>
                <line x1={NX + v * U} y1={NY - 10} x2={NX + v * U} y2={NY + 10} stroke={C.dim} strokeWidth={3} />
                <text x={NX + v * U} y={NY + 46} fill={v === 3 ? C.text : C.dim} fontFamily={MONO} fontSize={28} textAnchor="middle" fontWeight={v === 3 ? 700 : 400}>{v === 3 ? 'n = 3' : v}</text>
              </g>
            ))}
            <rect x={NX + 3 * U} y={NY - 34} width={2 * U * over} height={20} rx={10} fill={rgba(C.gold, 0.35)} />
            <circle cx={NX + (3 + 2 * over) * U} cy={NY - 24} r={14} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="5 5" />
            <text x={NX + (3 + 2 * over) * U} y={NY - 52} fill={C.gold} fontFamily={MONO} fontSize={28} textAnchor="middle" fontWeight={700}>total?</text>
          </Svg>
          <Lab x={NX} y={NY + 80} s={26} c={C.dim}>total ≥ n allows 3, 4, 5, …: it could have overshot</Lab>
        </div>
      ) : null}
      <Illus x={NX + 5 * U - 150} y={NY - 120} t="for example" at="22.40s" />
    </>
  );
};

// ---------------------------------------------------------------- S3-2
const StateBody2: React.FC<{grey?: boolean; inv?: number}> = ({grey: g, inv = 1}) => {
  const k = (c: string) => (g ? grey(c) : c);
  return (
    <div style={{position: 'relative', width: CW, height: CH}}>
      <StateBody grey={g} />
      <div style={{position: 'absolute', left: 230, top: 186, ...txt(36, 700, k(C.gold), true)}}>total &gt;= n</div>
      <div style={{position: 'absolute', left: 28, top: 296, width: CW - 56, height: 70, borderRadius: 10, border: `3px solid ${rgba(k(C.violet), 0.65)}`, background: rgba(k(C.violet), 0.12), display: 'flex', alignItems: 'center', paddingLeft: 202, boxSizing: 'border-box'}}>
        <span style={{...txt(36, 700, k(C.violet), true), opacity: inv}}>total &lt;= n</span>
      </div>
    </div>
  );
};

export const F12: React.FC = () => {
  const S = useS();
  const X = 1000, Y = 290;
  const fly = S.ease('5.68s', 22);
  const t0 = S.at('11.92s'), wd = 60;
  const sw = clamp01((S.f - t0) / wd);
  const inWin = S.f >= t0 && S.f < t0 + wd;
  const done = S.f >= t0 + wd;
  const lineX = sw * CW;
  const merge = S.ease('20.72s', 22);
  const invLine = '    #[invariant(total <= n)]';
  const typedInv = S.on('3.76s') ? invLine.slice(0, 4 + Math.round((invLine.length - 4) * S.lin('3.76s', 20))) : '';
  const lines = [LOOP_ADD[0], LOOP_ADD[1], LOOP_ADD[2], {t: typedInv, m: (S.on('3.76s') ? 'k' : '') as any, at: '1.44s'}, ...LOOP_ADD.slice(3)];
  const CX = 100, CYc = 290, s = 30;
  const wl = ly(CYc, s, 3 + S.ease('1.44s', 12));
  return (
    <>
      <H color={C.violet}>Add an invariant</H>
      <CodeCard x={CX} y={CYc} w={760} s={s} gut lines={lines} marks={[{at: '8.08s', line: 5, a: 10, b: 19, c: C.gold}]} />
      <In at="9.72s" x={cx(CX, s, 20)} y={wl + 2} from="left"><Chip color={C.gold} size={26}>holds here, every time</Chip></In>
      {/* the copy flying into the card's slot */}
      {S.on('5.68s') && fly < 1 ? <div style={{position: 'absolute', left: lerp(cx(CX, s, 16), X + 230, fly), top: lerp(ly(CYc, s, 3), Y + 306, fly), ...txt(lerp(30, 36, fly), 700, C.violet, true)}}>total &lt;= n</div> : null}
      {/* the restoration */}
      <In at={0} x={X} y={Y} w={CW} h={CH} from="fade">
        {!S.on('11.92s') ? <StateBody2 grey inv={fly >= 1 ? 1 : 0} /> : null}
        {inWin ? (
          <>
            <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH, clipPath: `inset(0 ${CW - lineX}px 0 0)`}}>
              <Fx w={CW} h={CH} effects={[saturation({amount: 0.3 + 0.7 * sw})]}><StateBody2 /></Fx>
            </div>
            <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH, clipPath: `inset(0 0 0 ${lineX}px)`}}>
              <Fx w={CW} h={CH} effects={[saturation({amount: 0})]}><StateBody2 /></Fx>
            </div>
            <div style={{position: 'absolute', left: lineX - 3, top: -20, width: 6, height: CH + 40, borderRadius: 3, background: C.text, boxShadow: `0 0 18px ${C.text}`}} />
          </>
        ) : null}
        {done ? (
          <div style={{position: 'relative', width: CW, height: CH}}>
            <StateBody2 />
            {/* the two halves, then together */}
            {S.on('15.28s') ? <div style={{position: 'absolute', left: 230, top: 186, width: 500, height: 50, borderRadius: 8, boxShadow: `0 0 0 3px ${rgba(C.gold, 0.8 * (1 - merge))}`, opacity: S.lin('15.28s', 10)}} /> : null}
            {S.on('17.68s') ? <div style={{position: 'absolute', left: 30, top: 298, width: CW - 60, height: 66, borderRadius: 8, boxShadow: `0 0 0 3px ${rgba(C.violet, 1 - merge)}`, opacity: S.lin('17.68s', 10)}} /> : null}
          </div>
        ) : null}
        {S.on('20.72s') ? (
          <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH, borderRadius: 16, background: rgba('#1c2028', 0.94 * merge), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(64, 800, C.green, true), opacity: merge}}>total == n</div>
        ) : null}
      </In>
      {/* restoration tags */}
      <In at="s1" x={X - 120} y={Y + 160} from="right"><Chip color={C.dim} size={26}>before</Chip></In>
      {S.on('11.92s') && sw >= 1 ? <In at={t0 + wd} x={X + CW + 16} y={Y + 160} from="left"><Chip color={C.green} size={26}>after</Chip></In> : null}
      <Cap at="13.40s" x={X} y={Y + CH + 24} w={CW} s={30} c={C.text}>both halves:</Cap>
      <Cap at="15.28s" x={X + 200} y={Y + CH + 24} w={CW} s={30} c={C.gold}>total &gt;= n: the loop stopped</Cap>
      <Cap at="17.68s" x={X + 200} y={Y + CH + 70} w={CW} s={30} c={C.violet}>total &lt;= n: the invariant</Cap>
      <Report x={100} y={760} w={600} fn="loop_add" rows={[{t: 'result == n', st: [[0, 'q'], ['22.72s', 'ok']]}]} />
    </>
  );
};

// ---------------------------------------------------------------- S3-3
const SHAPE = ['#[requires(PRE)]', '#[ensures(POST(result))]', 'fn f(x: A) -> B {', '    CODE_BEFORE_LOOP;', '    #[invariant(INVARIANT)]', '    while CONDITION {', '        LOOP_BODY;', '    }', '    CODE_AFTER_LOOP', '}'];
type PL = {t: string; at: string; c?: string; mark?: [number, number]};
const COLS: {name: string; tag: string; tagAt: string; lines: PL[]}[] = [
  {name: 'CODE_BEFORE_LOOP', tag: 'establish', tagAt: '9.84s', lines: [{t: 'assume! { PRE }', at: '11.60s'}, {t: 'CODE_BEFORE_LOOP;', at: '9.84s'}, {t: 'assert! { INVARIANT }', at: '9.84s'}]},
  {name: 'LOOP_BODY', tag: 'preserve', tagAt: '15.52s', lines: [{t: 'assume! { INVARIANT && CONDITION }', at: '16.64s'}, {t: 'LOOP_BODY', at: '18.96s'}, {t: 'assert! { INVARIANT }', at: '21.36s'}]},
  {name: 'CODE_AFTER_LOOP', tag: 'after the loop', tagAt: '25.28s', lines: [{t: 'assume! { INVARIANT && !CONDITION }', at: '28.80s', mark: [23, 33]}, {t: 'let result = { CODE_AFTER_LOOP };', at: '25.28s'}, {t: 'assert! { POST(result) }', at: '25.28s'}]},
];

export const F13: React.FC = () => {
  const S = useS();
  const t0 = S.at('2.56s'), wd = 36;
  const wipe = clamp01((S.f - t0) / wd);
  const apart = S.ease('4.24s', 24);
  const shapeO = 1 - S.lin('4.24s', 14);
  const RX = 1260, RY = 600, R = 190;
  const act = S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('s1') ? 0 : -1;
  // corridor geometry: rotunda plan → three columns
  const col = (i: number) => ({x: 100 + i * 580, y: 290, w: 560});
  const pre = [{x: 680, y: RY - 35, w: RX - R - 680}, {x: RX - 150, y: RY - 35, w: 300}, {x: RX + R, y: RY - 35, w: 1840 - RX - R}];
  const lh = 24 * 1.6;
  return (
    <>
      <H color={C.violet}>Three loop-free checks</H>
      <div style={{opacity: 0.6 * shapeO}}>
        <CodeCard x={100} y={290} w={520} s={24} lines={SHAPE.map(t => ({t, c: C.text}))} />
      </div>
      {/* the round gallery, wiped away round its circle */}
      {wipe < 1 ? (
        <Fx x={RX - R - 30} y={RY - R - 30} w={2 * R + 60} h={2 * R + 60} effects={wipe > 0 ? [radialWipe({progress: wipe, center: [0.5, 0.5], startAngle: 0, direction: 'clockwise', feather: 8})] : []}>
          <svg width={2 * R + 60} height={2 * R + 60}>
            <defs><path id="rot" d={`M ${R + 30},${R + 30} m -${R - 34},0 a ${R - 34},${R - 34} 0 1,1 ${2 * (R - 34)},0 a ${R - 34},${R - 34} 0 1,1 -${2 * (R - 34)},0`} /></defs>
            <circle cx={R + 30} cy={R + 30} r={R} fill={rgba(C.blue, 0.08)} stroke={rgba(C.text, 0.7)} strokeWidth={14} />
            <text fill={C.blue} fontFamily={MONO} fontSize={26} fontWeight={700} letterSpacing={3}><textPath href="#rot" startOffset="8%">LOOP_BODY · LOOP_BODY · LOOP_BODY</textPath></text>
            <text x={R + 30} y={R + 40} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={600}>the loop</text>
          </svg>
        </Fx>
      ) : null}
      {wipe < 1 && S.on(0) ? <div style={{position: 'absolute', left: RX + R - 90, top: RY + 44, ...txt(24, 700, C.gold, true), opacity: 1 - wipe}}>CONDITION</div> : null}
      {/* the three corridors */}
      {[0, 1, 2].map(i => {
        const a = pre[i], b = col(i);
        const appear = i === 1 ? S.ease('3.68s', 14) : 1;
        if (i === 1 && !S.on('3.68s')) return null;
        const x = lerp(a.x, b.x, apart), y = lerp(a.y, b.y, apart), w = lerp(a.w, b.w, apart);
        const lit = act === i;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: 70, opacity: appear, borderTop: `6px solid ${rgba(C.text, 0.6)}`, borderBottom: `6px solid ${rgba(C.text, 0.6)}`, background: rgba(lit ? C.gold : C.blue, lit ? 0.14 : 0.07), display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <span style={{...txt(26, 700, C.blue, true)}}>{COLS[i].name}</span>
          </div>
        );
      })}
      {/* the three checks */}
      {COLS.map((c, i) => {
        const b = col(i);
        const lit = act === i;
        return (
          <In key={i} at="6.72s" d={i * 4} x={b.x} y={400} w={b.w} h={300} from="up">
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `2px solid ${lit ? C.gold : C.line}`, background: '#111318', padding: '20px 18px', boxSizing: 'border-box'}}>
              {c.lines.map((l, k) => {
                const p = S.on(l.at) ? S.ease(l.at, 12) : 0;
                const col = l.t.startsWith('assume') ? C.violet : l.t.startsWith('assert') ? C.gold : C.blue;
                return (
                  <div key={k} style={{position: 'relative', height: lh * p, opacity: p, overflow: 'visible', marginBottom: 10 * p}}>
                    <div style={{...txt(24, 600, col, true), lineHeight: `${lh}px`}}>{l.t}</div>
                    {l.mark && S.on('28.80s') ? <div style={{position: 'absolute', left: l.mark[0] * 14.4 - 4, top: 0, width: (l.mark[1] - l.mark[0]) * 14.4 + 8, height: lh, borderRadius: 6, border: `2.5px solid ${C.gold}`, opacity: S.lin('28.80s', 10, 6)}} /> : null}
                  </div>
                );
              })}
            </div>
            {S.on(c.tagAt) ? <div style={{position: 'absolute', left: 0, top: 320, opacity: S.lin(c.tagAt, 10)}}><Chip color={C.gold} size={30} solid={lit}>{`${i + 1} · ${c.tag}`}</Chip></div> : null}
          </In>
        );
      })}
      {S.on('32.08s') ? <div style={{position: 'absolute', left: 860, top: 860, opacity: 0.7 * bell(S.lin('32.08s', 36)), padding: '8px 22px', borderRadius: 999, border: `2px dashed ${C.dim}`, ...txt(30, 700, C.dim, true)}}>passes: ?</div> : null}
      <Cap at="32.08s" x={100} y={940} w={1720} s={32} c={C.text} center>none of the three counts how many times the loop runs</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-4
export const F14: React.FC = () => {
  const S = useS();
  const X = 100, Y = 270, s = 28, W = 760;
  const sealP = S.sp('7.24s', 0, {damping: 11, stiffness: 160});
  const sealGlow = S.on('9.12s') ? bell(S.lin('9.12s', 24)) : 0;
  const sx = cx(X, s, 18), sy = ly(Y, s, 2) + s * 0.72;
  const arc = S.ease('7.24s', 22, 6);
  const top = ly(Y, s, 4) - 6, bot = ly(Y, s, 9) + 6;
  const posts = [{w: 'type', k: '18.96s'}, {w: 'resource', k: '20.16s'}, {w: 'loop', k: '23.60s'}];
  const fadeOthers = S.lin('23.60s', 14);
  return (
    <>
      <H color={C.violet}>No invariant, and other invariants</H>
      <CodeCard x={X} y={Y} w={W} s={s} gut lines={[
        {t: '#[ensures(result == 10u32)]', m: 'k'},
        {t: 'pub fn unused_in_loop(b: bool) -> u32 {', m: 'c'},
        {t: '    let x = 10;', m: 'c'},
        {t: '    #[invariant(true)]', m: 'k', dim: '4.00s'},
        {t: '    loop {', m: 'c'},
        {t: '        if b {', m: 'c'},
        {t: '            break;', m: 'c'},
        {t: '        }', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    x', m: 'c'},
        {t: '}', m: 'c'},
      ]} hl={[{at: '2.32s', a: 4, b: 4, c: C.violet, until: '4.00s'}, {at: '10.60s', a: 1, b: 1, c: C.violet}]} />
      <Cap at="4.00s" x={cx(X, s, 24)} y={ly(Y, s, 3) + 2} w={300} s={28} c={C.dim}>says nothing</Cap>
      <Lab x={X} y={Y - 40} s={22} c={C.dim} o={S.lin(0, 12)}>from Creusot's test suite</Lab>
      {/* the loop's arc and the seal it never touches */}
      {arc > 0 ? (
        <Svg>
          <path d={`M ${X + 70},${top} L ${X + W - 40},${top} Q ${X + W - 10},${top} ${X + W - 10},${top + 30} L ${X + W - 10},${bot - 30} Q ${X + W - 10},${bot} ${X + W - 40},${bot} L ${X + 70},${bot}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="1600" strokeDashoffset={1600 * (1 - arc)} />
          {S.on('10.60s') ? <path d={`M ${sx + 20},${sy - 30} C ${sx + 200},${sy - 80} ${cx(X, s, 28)},${ly(Y, s, 0) + 40} ${cx(X, s, 28)},${ly(Y, s, 0) + 36}`} fill="none" stroke={C.violet} strokeWidth={3.5} strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('10.60s', 16))} /> : null}
        </Svg>
      ) : null}
      {S.on('7.24s') ? (
        <div style={{position: 'absolute', left: sx - 23, top: sy - 23, width: 46, height: 46, borderRadius: 23, background: 'radial-gradient(circle at 35% 35%, #e0605a, #9c2f2b)', border: '3px solid #6e1e1b', boxShadow: `0 6px 14px rgba(0,0,0,0.5)${sealGlow > 0 ? `, 0 0 ${36 * sealGlow}px ${rgba(C.gold, 0.9)}` : ''}`, transform: `scale(${1.6 - 0.6 * sealP})`, opacity: Math.min(1, sealP * 1.5), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 800, '#ffe9e4', true)}}>10</div>
      ) : null}
      <Cap at="7.24s" d={8} x={sx + 36} y={sy - 18} w={300} s={26} c={C.teal}>the loop never touches x</Cap>
      {S.on('13.60s') ? <div style={{position: 'absolute', left: cx(X, s, 21), top: ly(Y, s, 5), width: 300, opacity: 0.85 * S.lin('13.60s', 14), ...txt(26, 600, C.teal), whiteSpace: 'normal', fontStyle: 'italic'}}>anything written here: unknown after the loop</div> : null}
      {/* three signposts */}
      {posts.map((p, i) => {
        const x = 960 + i * 300;
        const lit = S.on(p.k) ? (i === 2 ? S.lin(p.k, 10) : bell(S.lin(p.k, 36))) : 0;
        const o = i < 2 ? 1 - 0.85 * fadeOthers : 1;
        return (
          <In key={i} at="15.44s" d={i * 4} x={x} y={360} w={270} h={520} from="down">
            <div style={{opacity: o}}>
              <div style={{position: 'absolute', left: 125, top: 150, width: 20, height: 370, background: 'linear-gradient(90deg, #6b6255, #a39782)', borderRadius: 4}} />
              <div style={{position: 'absolute', left: 0, top: 20, width: 270, height: 150, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${lit > 0.05 ? C.violet : rgba(C.text, 0.5)}`, background: lit > 0.05 ? rgba(C.violet, 0.12 + 0.2 * lit) : C.panel2, boxShadow: lit > 0 ? `0 0 ${40 * lit}px ${rgba(C.violet, 0.6 * lit)}` : undefined, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{...txt(40, 800, C.text)}}>{p.w}</div>
                <div style={{...txt(28, 600, C.violet, true)}}>invariant</div>
              </div>
            </div>
          </In>
        );
      })}
      <Cap at="23.60s" d={6} x={960} y={910} w={870} s={32} c={C.violet} center>here: always a loop invariant</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-5
export const F15: React.FC = () => {
  const S = useS();
  const NX = 300, NY = 790, U = 300;
  const n = S.on('21.36s') ? 3 : 0;
  const zoneP = S.on('14.36s') && !S.on('21.36s') ? 1 - S.ease('14.36s', 14) : S.on('21.36s') ? S.ease('21.36s', 16) : 1;
  const zoneEnd = S.on('21.36s') ? 3 * zoneP : S.on('14.36s') ? 2 * zoneP : 2; // before n is set, the zone shows a generic n = 2
  const closed = S.on('28.44s') ? S.ease('28.44s', 14) : 0;
  const nShown = S.on('14.36s') ? n : 2;
  // the ticks
  const ticks: {v: number; at: string; d?: number}[] = S.on('21.36s')
    ? [{v: 0, at: '21.36s', d: 10}, {v: 1, at: '21.36s', d: 15}, {v: 2, at: '21.36s', d: 20}, {v: 3, at: '22.20s'}]
    : S.on('15.48s') ? [{v: 0, at: '15.48s'}] : [];
  const tickCol = (v: number) => (closed > 0.5 ? C.green : v < nShown ? C.green : C.red);
  const glow3 = S.on('31.40s') ? bell(S.lin('31.40s', 24)) : 0;
  return (
    <>
      <H color={C.gold}>Pause: at most, not less than</H>
      <In at="1.28s" x={100} y={290} w={940} from="up">
        <div style={{padding: '24px 30px', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08)}}>
          <div style={{...txt(36, 700, C.violet, true)}}>#[invariant(total &lt;= n)]</div>
          <div style={{position: 'relative', ...txt(36, 700, C.violet, true), marginTop: 10}}>
            #[invariant(total &lt; n)]
            {S.on('5.12s') ? <div style={{position: 'absolute', left: 18 * 21.6 - 6, top: -4, width: 21.6 + 12, height: 52, borderRadius: 8, border: `3px solid ${C.gold}`, opacity: S.lin('5.12s', 10)}} /> : null}
          </div>
          <div style={{...txt(36, 700, C.text), marginTop: 20}}>Why <span style={{fontFamily: MONO, color: C.gold}}>&lt;=</span>, and not <span style={{fontFamily: MONO, color: C.gold}}>&lt;</span>?</div>
        </div>
      </In>
      <Ring x={1760} y={160} />
      {/* the condition tests as ticks on a number line */}
      {S.on('11.32s') ? (
        <div style={{opacity: S.lin('11.32s', 12)}}>
          <Svg>
            <line x1={NX - 40} y1={NY} x2={NX + 4 * U + 40} y2={NY} stroke={C.line} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map(v => (
              <g key={v}>
                <line x1={NX + v * U} y1={NY - 10} x2={NX + v * U} y2={NY + 10} stroke={C.dim} strokeWidth={3} />
                <text x={NX + v * U} y={NY + 50} fill={C.dim} fontFamily={MONO} fontSize={30} textAnchor="middle">{v}</text>
              </g>
            ))}
            {zoneEnd > 0.01 ? <rect x={NX} y={NY - 70} width={zoneEnd * U} height={50} rx={6} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={2} /> : null}
            {/* open or closed end */}
            <circle cx={NX + zoneEnd * U} cy={NY - 45} r={14} fill={closed > 0.5 ? C.violet : C.bg} stroke={C.violet} strokeWidth={4} />
            {ticks.map((t, i) => {
              if (!S.on(t.at, t.d || 0)) return null;
              const p = S.sp(t.at, t.d || 0);
              const x = NX + t.v * U, c = tickCol(t.v);
              return (
                <g key={i} opacity={Math.min(1, p * 1.5)} transform={`translate(0 ${(1 - p) * -40})`}>
                  {t.v === 3 && glow3 > 0 ? <circle cx={x} cy={NY - 120} r={40} fill={rgba(C.green, 0.4 * glow3)} /> : null}
                  <line x1={x} y1={NY - 150} x2={x} y2={NY - 90} stroke={c} strokeWidth={8} strokeLinecap="round" />
                  <circle cx={x} cy={NY - 150} r={10} fill={c} />
                </g>
              );
            })}
          </Svg>
          <div style={{position: 'absolute', left: NX + 3 * U + 120, top: NY + 80, ...txt(30, 700, C.violet, true)}}>{closed > 0.5 ? 'total <= n' : 'total < n'}</div>
          <div style={{position: 'absolute', left: NX + nShown * U - 60, top: NY - 28 + 0, ...txt(30, 800, C.text, true), transform: 'translateY(84px)'}}>{S.on('14.36s') ? `n = ${n}` : ''}</div>
        </div>
      ) : null}
      {S.on('21.36s') ? <Illus x={NX + 4 * U - 40} y={NY - 270} t="for example" at="21.36s" /> : null}
      <In at="19.04s" out="21.36s" x={NX - 20} y={NY - 230} from="fade"><Chip color={C.red} size={30}>check 1, establish: fails</Chip></In>
      <In at="25.24s" out="28.44s" x={NX + 3 * U - 200} y={NY - 230} from="fade"><Chip color={C.red} size={30}>check 2, preserve: fails</Chip></In>
      <Cap at="31.40s" x={NX + 3 * U - 300} y={NY - 228} w={600} s={32} c={C.green} center>the last test too</Cap>
    </>
  );
};
