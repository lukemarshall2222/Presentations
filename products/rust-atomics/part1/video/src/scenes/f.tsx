import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, Ring, rgba, useS, interpolate, CL, rnd} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {TH, Fx, Lanes} from '../series';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {H_, mix, seg, lerp, lp, Tx, Guy, Zzz, Room, Door, Dial, Bolt, Cap, Window, useUid} from '../world';
import * as K from '../code';

const Mn: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em'}}>{children}</span>;
const STEAM = '#b9cdd6';

// ------------------------------------------------------------------ S0701: the bathroom dial
export const S0701: React.FC = () => {
  const S = useS(); const X = 100, Y = 235, W = 1190, HH = 770, fy = Y + HH - 120, dx = X + 150, dw = 250, dh = 500, dy = fy - dh;
  const go = S.ease('free', 24), inA = S.ease('free', 18, 22), lockP = S.ease('free', 12, 46), b = S.ease('taken', 22), sitB = S.ease('sleep', 18), c = S.ease('sleep', 24, -6), sitC = S.ease('sleep', 18, 20);
  const un = S.ease('one', 12, -24), outA = S.ease('one', 26, -14), wake = S.ease('one', 14, 4), inB = S.ease('one', 22, 22), re = S.ease('one', 12, 52);
  const p = Math.max(0, lockP - un + re), openA = S.f < S.at('free', 46) ? Math.sin(Math.PI * seg(S.f, S.at('free', 16), S.at('free', 46))) : Math.sin(Math.PI * seg(S.f, S.at('one', -16), S.at('one', 48)));
  const ax = outA > 0 ? lerp(dx + 130, X + W + 120, outA) : lerp(X + W + 60, dx + 130, go), showA = inA < 1 || outA > 0.02;
  const st = p > 0.5;
  return (
    <>
      <H>Mutual exclusion</H>
      <Svg>
        <Room id="s71" x={X} y={Y} w={W} h={HH} floor={120} lx={0.45}>
          <Window x={X + 900} y={Y + 110} w={150} h={200} />
          {S.on('taken') ? <g opacity={1 - 0} /> : null}
          <Door x={dx} y={dy} w={dw} h={dh} open={openA * 0.8} c="#5d7f8c" inside="#cfe0e4" handle={false}><Dial x={dw - 46} y={dh * 0.5} r={30} p={p} /></Door>
          <g><rect x={dx + 55} y={dy - 92} width={140} height={54} rx={10} fill={H_.paper} /><Tx x={dx + 125} y={dy - 65} s={34} c={H_.ink}>data</Tx></g>
          {S.on('free', -4) && showA ? <Guy x={ax} y={fy + (inA > 0 && outA <= 0 ? 6 : 60)} who="A" s={1.3} look={outA > 0 ? 0.7 : -0.7} walk={(go < 0.98 ? go * 5 : 0) + (outA > 0 && outA < 0.98 ? outA * 5 : 0)} o={outA > 0 ? 1 : 1 - seg(inA, 0.4, 0.9)} hl={go > 0.9 && outA <= 0 ? [-64, -130] : [-44, -74]} /> : null}
          {S.on('taken') ? <><Guy x={inB > 0 ? lerp(X + 560, dx + 130, inB) : lerp(X + W + 60, sitB > 0 ? lerp(dx + 330, X + 560, sitB) : dx + 330, b)} y={fy + 78 - (inB > 0.6 ? 60 : 0)} who="B" s={1.3} look={sitB > 0 && wake <= 0 ? 0.2 : -0.7} sit={sitB * (1 - wake)} headTilt={sitB * (1 - wake) * 14} eyes={1 - sitB * (1 - wake)} walk={b < 0.98 ? b * 5 : inB > 0 && inB < 0.98 ? inB * 4 : 0} hl={b > 0.9 && sitB < 0.1 ? [-66, -126] : sitB > 0.5 && wake < 0.5 ? [-32, -46] : [-44, -74]} hr={sitB > 0.5 && wake < 0.5 ? [32, -46] : [44, -74]} o={1 - seg(inB, 0.7, 1)} />
            {sitB > 0.9 && wake < 0.2 ? <Zzz x={X + 600} y={fy - 190} t={S.f} s={1.2} /> : null}</> : null}
          {c > 0 ? <><Guy x={lerp(X + W + 60, X + 820, c)} y={fy + 78} who="C" s={1.3} look={0.2} sit={sitC} headTilt={-12 * sitC} eyes={1 - sitC} walk={c < 0.98 ? c * 5 : 0} hl={sitC > 0.5 ? [-32, -46] : [-44, -74]} hr={sitC > 0.5 ? [32, -46] : [44, -74]} />{sitC > 0.9 ? <Zzz x={X + 860} y={fy - 190} t={S.f + 30} s={1.2} /> : null}</> : null}
        </Room>
        {S.on('mutex') ? <g opacity={S.lin('mutex', 10)}>{[[false, 'unlocked', '#f5f3ec'], [true, 'locked', '#ef6a63']].map(([v, t, cc], i) => <g key={i} opacity={st === v ? 1 : 0.35}><rect x={1340} y={290 + i * 130} width={510} height={108} rx={20} fill={rgba(cc as string, 0.1)} stroke={rgba(cc as string, st === v ? 0.9 : 0.4)} strokeWidth={3} /><Dial x={1406} y={344 + i * 130} r={32} p={v ? 1 : 0} /><Tx x={1470} y={344 + i * 130} a="start" s={46} c={cc as string}>{t as string}</Tx></g>)}</g> : null}
      </Svg>
      <In at="agree" x={1340} y={600} w={510}><T s={54} w={800} lh={1.2}>lock,<br />use,<br />unlock</T><T s={34} c={C.dim} style={{marginTop: 20}}>nobody touches the data without holding the lock</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0702: behind the steam
export const S0702: React.FC = () => {
  const S = useS(); const X = 1000, Y = 235, W = 850, HH = 770, sx = X + 90, sy = Y + 60, sw = 420, sh = 560;
  // rounds: the first is slow (lock .. dropped), the other nine run from "ten" to "thousand"
  const f1 = S.at('lock', 10), f1e = S.at('dropped'), f2 = S.at('ten', 10), f2e = S.at('thousand');
  const first = interpolate(S.f, [f1 + 12, f1e], [0, 100], CL), rest = interpolate(S.f, [f2, f2e], [0, 9], CL), k = Math.min(8, Math.floor(rest)), fr = rest - k;
  const raw = S.f < f2 ? Math.floor(first) : rest >= 9 ? 1000 : 100 + k * 100 + Math.floor(Math.min(1, fr / 0.8) * 100), clear = S.f < f1e ? 0 : S.f < f2 ? 100 : rest >= 9 ? 1000 : 100 + k * 100 + (fr > 0.85 ? 100 : 0);
  const round = S.f < f2 ? 0 : k + 1, cols = [TH.A, TH.B, TH.C, C.teal, C.violet, '#d88fb0', C.gold, '#9ec36a', '#7fc4e8', '#c9a27a'], bc = cols[Math.min(9, round)];
  const bolt = S.f < f2 ? S.ease('lock', 10, 4) * (1 - S.ease('dropped', 10)) : rest >= 9 ? 0 : Math.min(1, fr / 0.12) * (1 - seg(fr, 0.85, 0.97));
  const out = S.ease('into', 24), id = useUid('s72');
  return (
    <>
      <H>The guard</H>
      <RustCard code={K.TEN} x={100} y={235} s={29} w={876} at="holds" hl={[{line: 0, at: 'holds', from: 8, to: 21, out: 'lock'}, {line: 4, at: 'lock', out: 'dropped', color: TH.A}, {line: 8, at: 'dropped', out: 'ten', color: TH.A}, {line: 2, at: 'ten', out: 'thousand'}, {line: 5, at: 'ten', d: 8, out: 'thousand'}, {line: 11, at: 'into'}]} />
      <Svg>
        <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dcebf0" stopOpacity={0.5} /><stop offset="0.5" stopColor={STEAM} stopOpacity={0.62} /><stop offset="1" stopColor="#dcebf0" stopOpacity={0.42} /></linearGradient></defs>
        <Room id="s72" x={X} y={Y} w={W} h={HH} floor={90} lx={0.6} wall="#3d5a5c" paper={false}>
          {Array.from({length: 11 * 12}, (_, i) => <rect key={i} x={X + (i % 11) * 80} y={Y + Math.floor(i / 11) * 58} width={76} height={54} fill="#fff" opacity={0.04} />)}
          <rect x={sx - 14} y={sy - 14} width={sw + 28} height={sh + 28} rx={10} fill={H_.ironL} /><rect x={sx} y={sy} width={sw} height={sh} fill="#27434a" /><path d={`M${sx + 60},${sy + 60} h90 v26 h-34 l-12,20 h60 l-12,-20`} fill="none" stroke={H_.ironL} strokeWidth={10} opacity={0.5} />
        </Room>
      </Svg>
      <div style={{position: 'absolute', left: sx, top: sy + 170, width: sw, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 170, lineHeight: '200px', color: '#fff2c9', filter: `blur(${11 * (1 - out)}px)`, opacity: 1 - out}}>{raw}</div>
      <Svg>
        <g transform={`translate(${-out * 30},0)`}><g transform={`translate(${sx},0) scale(${Math.max(0.12, 1 - out * 0.88)},1)`}><rect x={0} y={sy} width={sw} height={sh} fill={`url(#${id}s)`} />{Array.from({length: 26}, (_, i) => <circle key={i} cx={rnd('cx' + i) * sw} cy={sy + rnd('cy' + i) * sh} r={3 + rnd('cr' + i) * 7} fill="#eef7fa" opacity={0.35} />)}<rect x={0} y={sy} width={sw} height={sh} fill="none" stroke="#e7f3f5" strokeWidth={7} /><rect x={sw - 34} y={sy + 210} width={14} height={140} rx={7} fill={H_.ironL} /></g></g>
        <Bolt x={sx + sw - 60} y={sy + sh / 2 + 150} w={58} p={bolt} c={bc} s={1.15} />
        <g><rect x={X + 590} y={Y + 110} width={220} height={150} rx={16} fill="#12161d" stroke={C.gold} strokeWidth={4} /><Tx x={X + 700} y={Y + 140} s={26} c={C.dim}>seen outside</Tx><Tx x={X + 700} y={Y + 206} s={70} mono c={C.gold}>{String(clear)}</Tx></g>
        {S.on('lock') && rest < 9 ? <g opacity={S.lin('lock', 8)}><rect x={X + 590} y={Y + 450} width={220} height={74} rx={14} fill={rgba(bc, bolt > 0.5 ? 0.9 : 0.15)} stroke={bc} strokeWidth={3} /><Tx x={X + 700} y={Y + 487} s={34} c={bolt > 0.5 ? C.bg : bc}>{bolt > 0.5 ? 'guard' : 'unlocked'}</Tx></g> : null}
        {S.on('multiples') ? <g opacity={S.lin('multiples', 10)}><Tx x={X + 700} y={Y + 306} s={28} c={C.gold}>only ever</Tx><Tx x={X + 700} y={Y + 342} s={28} c={C.gold}>multiples of 100</Tx></g> : null}
        {out > 0 ? <g opacity={out}><rect x={sx + 60} y={sy + 190} width={300} height={170} rx={20} fill={H_.paper} /><Tx x={sx + 210} y={sy + 278} s={110} mono c={H_.ink}>1000</Tx></g> : null}
      </Svg>
      <In at="nounlock" x={100} y={855} w={860} out="multiples"><T s={40} w={800}>no <Mn c={C.red}>unlock()</Mn>: dropping the guard does it</T></In>
      <In at="multiples" x={100} y={855} w={860} out="into"><T s={40} w={800} c={C.gold}>a hundred steps have become one</T></In>
      <In at="into" x={100} y={855} w={860}><T s={40} w={800}><Mn c={C.blue}>into_inner</Mn> takes the number out</T><T s={32} c={C.dim} style={{marginTop: 6}}>no other references, so nothing to lock</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0703: ten bars on a ruler
export const S0703: React.FC = () => {
  const S = useS(); const rx = 330, rw = 1500, u = rw / 10.4, ry = 960, bh = 26, gap = 5;
  const lay = S.ease('tensec', 70, -4), sl = S.ease('onesec', 30, -14), cols = [TH.A, TH.B, TH.C, C.teal, C.violet, '#d88fb0', C.gold, '#9ec36a', '#7fc4e8', '#c9a27a'];
  const dropped = S.on('drop');
  return (
    <>
      <H>How long do you hold it?</H>
      {dropped ? <RustCard code={K.DROP} x={100} y={225} s={29} w={1050} at="drop" hl={[{line: 5, at: 'drop', color: C.green}]} /> : <RustCard code={K.HOLD} x={100} y={225} s={31} w={1050} at={0} d={4} hl={[{line: 5, at: 'sleeps', out: 'tensec'}, {line: 1, at: 'after', color: C.red}, {line: 5, at: 'after', color: C.red}]} />}
      <In at="ten" x={1200} y={250} w={640} out="tensec"><T s={48} w={800} c={C.gold} lh={1.2}>Ten threads.<br />How long does it take?</T></In>
      <Ring x={1500} y={465} r={58} />
      <In at="tensec" x={1200} y={240} w={640} out="onesec"><T s={120} w={800} c={C.red} lh={1}>10 s</T><T s={34} c={C.dim} style={{marginTop: 10}}>one after another</T></In>
      <In at="onesec" x={1200} y={240} w={640}><T s={120} w={800} c={C.green} lh={1}>1 s</T><T s={34} c={C.dim} style={{marginTop: 10}}>all asleep together</T></In>
      <In at="longer" x={1200} y={450} w={660}><T s={36} w={800} lh={1.2}>Held too long, a lock turns parallel code back into serial.</T></In>
      <Svg>
        {/* the ruler */}
        <rect x={rx - 24} y={ry} width={rw + 48} height={56} rx={8} fill="#d9b978" /><rect x={rx - 24} y={ry} width={rw + 48} height={8} rx={4} fill="#fff" opacity={0.3} />
        {Array.from({length: 101}, (_, i) => <path key={i} d={`M${rx + (i * u) / 10},${ry} v${i % 10 === 0 ? 24 : i % 5 === 0 ? 17 : 10}`} stroke="#4d3a1c" strokeWidth={i % 10 === 0 ? 4 : 2} />)}{Array.from({length: 11}, (_, i) => <Tx key={i} x={rx + i * u + (i === 0 ? 10 : 0)} y={ry + 40} s={26} c="#4d3a1c">{i === 10 ? '10 s' : String(i)}</Tx>)}
        {S.on('ten') ? cols.map((c, i) => {
          const p = seg(lay, i * 0.07, i * 0.07 + 0.36), x0 = 100 + (i % 2) * 8, y0 = 640 + i * (bh + gap), xA = rx + i * u, xB = rx, x = lerp(lerp(x0, xA, p), xB, sl), y = 640 + i * (bh + gap); void y0;
          return <g key={i} opacity={S.lin('ten', 8, i * 2)}><rect x={x} y={y} width={u - 4} height={bh} rx={8} fill={c} /><Tx x={x + 54} y={y + bh / 2} s={24} c={C.bg}>1 s</Tx>
            {p > 0.9 && sl < 0.1 ? <g><rect x={x + u - 52} y={y + 8} width={40} height={10} rx={5} fill={H_.ironD} /><rect x={x + u - 20} y={y + 3} width={12} height={20} rx={4} fill={H_.ironD} /></g> : null}</g>;
        }) : null}
        {S.on('after') && sl < 0.5 ? <g opacity={S.lin('after', 10) * (1 - sl * 2)}><Tx x={1500} y={690} s={30} c={C.red}>each one asleep, holding the lock</Tx></g> : null}
        {sl > 0.9 ? <path d={`M${rx + u + 44},634 v316`} stroke={C.green} strokeWidth={5} strokeDasharray="10 9" /> : null}
      </Svg>
    </>
  );
};

// ------------------------------------------------------------------ S0704: poisoned
export const S0704: React.FC = () => {
  const S = useS(); const X = 1040, Y = 235, W = 790, HH = 350;
  const n = Math.floor(interpolate(S.f, [S.at('panics', -20), S.at('at37')], [0, 37], CL)), bad = S.ease('poisoned', 26), env = S.ease('err', 22), g = S.ease('guard', 26), dead = S.on('at37');
  return (
    <>
      <H>Poisoned</H>
      <RustCard code={K.LOCK_LINE} x={100} y={250} s={40} w={890} at={0} d={4} hl={[{line: 0, at: 'unwraps', from: 24, to: 33}]} />
      <Fx x={X - 40} y={Y - 30} w={W + 80} h={HH + 60} effects={bad > 0 ? [roughenEdges({amount: bad, border: 34, scale: 0.22, seed: 231})] : []}>
        <div style={{position: 'absolute', left: 40, top: 30, width: W, height: HH, boxSizing: 'border-box', borderRadius: 26, background: mix('#27434a', '#4a2a35', bad), border: `12px solid ${mix('#7fb3ae', C.red, bad)}`}}>
          <div style={{position: 'absolute', left: 30, top: 18, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>Mutex</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 170, lineHeight: '200px', color: '#fff2c9', filter: `blur(${dead ? 0 : 7}px)`}}>{n}</div>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(220,235,240,0.35), rgba(185,205,214,0.2))', opacity: dead ? 0.35 : 1, borderRadius: 14}} />
        </div>
      </Fx>
      <Lanes x={X - 10} y={610} w={W + 10} rowH={84} lw={60} t1={10} at={0} rows={[{t: 'A', c: TH.A}]} bars={[{row: 0, a: 0, b: 3.7, at: 'panics', d: -20, dur: Math.max(10, S.at('at37') - S.at('panics') + 20)}, {row: 0, a: 3.75, b: 4.1, at: 'at37', c: C.red, dur: 6}, {row: 0, a: 4.2, b: 9.6, at: 'at37', d: 6, ghost: true}]} />
      {dead ? <Svg><g opacity={S.lin('at37', 10, 14)}><rect x={X + 345} y={636} width={360} height={32} rx={8} fill={C.bg} /><Tx x={X + 525} y={652} s={26} c={TH.A}>63 more steps, never run</Tx></g></Svg> : null}
      <TerminalCard x={100} y={400} w={890} s={36} cmd="" at="poisoned" rows={2} lines={[{t: K.POISON_A, at: 'poisoned', d: 10, c: C.red}, {t: K.POISON_B, at: 'guard', d: 18}]} />
      <Svg>
        {env > 0 ? <g opacity={env} transform={`translate(0,${(1 - env) * 40})`}>
          <Guy x={1110} y={1000} who="B" s={1.0} look={0.8} hr={[62, -112]} hl={[-44, -74]} />
          <g transform="translate(1440,880)">
            <path d="M-210,-70 L0,-150 L210,-70 Z" fill="#cdb98c" /><g transform={`translate(0,${-g * 92})`}><rect x={-150} y={-60} width={300} height={130} rx={12} fill={TH.B} /><Tx x={-64} y={-14} s={40} c={C.bg}>guard</Tx><Tx x={82} y={-14} s={58} mono c={C.bg}>37</Tx></g>
            <path d="M-210,-70 L0,26 L210,-70 V100 H-210 Z" fill={H_.paper} /><path d="M-210,100 L-30,10 M210,100 L30,10" stroke="#c9bfa8" strokeWidth={4} /><path d="M-210,-70 L0,26 L210,-70 V100 H-210 Z" fill="none" stroke="#b7ab90" strokeWidth={4} /><rect x={-70} y={34} width={140} height={52} rx={8} fill="#b3313b" /><Tx x={0} y={60} s={36} mono c="#fff0ee">Err</Tx>
          </g></g> : null}
      </Svg>
      <In at="practice" x={100} y={650} w={860}><T s={38} w={700} c={C.dim}>in practice, either</T><T s={44} w={800} style={{marginTop: 14}}>ignore the poison</T><T s={34} c={C.dim} style={{margin: '4px 0'}}>or</T><T s={44} w={800}><Mn c={C.gold}>unwrap()</Mn>, and the panic spreads</T></In>
    </>
  );
};
void FONT; void lp; void rustGeom; void Cap;
