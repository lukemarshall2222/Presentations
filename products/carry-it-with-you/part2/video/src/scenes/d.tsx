// The second half of "Changing it on the way".
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, FONT, H, Svg, useS, rgba, Arrow, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Val, Badge, Question, useAfterGap} from '../motifs';
import {Code, Piece, Tx, seg, lerp, mix, mono, smooth, cl, INK, BRASS, BRASS2, WOOD, WOOD2, PAPER, PAPER2} from '../world';
import {COLLECT, NO_TYPE, E0283, E0283_HELP, ORDER, ORDER_OUT, FIRST, FIRST_OUT, SHOES} from '../code';

// ------------------------------------------------------------------ S0403 Collect into what?
const CX4 = [330, 750, 1170, 1590], FLOOR = 862;
const Vessel: React.FC<{k: number; o: number; hot: number}> = ({k, o, hot}) => {
  const x = CX4[k], y = FLOOR, st = hot > 0.5 ? C.gold : '#8891a3';
  return (
    <g opacity={o} transform={`translate(${x},${y + (1 - o) * 60})`}>
      <ellipse cx={0} cy={4} rx={165} ry={12} fill="#000" opacity={0.4} />
      {k === 0 ? <g><path d="M-168,-96 V0 H168 V-96" fill={WOOD2} /><path d="M-168,-96 V0 H168 V-96 H152 V-16 H-152 V-96 Z" fill={WOOD} stroke={hot > 0.5 ? C.gold : 'none'} strokeWidth={3} />{[-51, 51].map(d => <rect key={d} x={d - 5} y={-84} width={10} height={70} fill={WOOD} />)}</g> : null}
      {k === 1 ? <g><path d="M-104,-104 V-22 Q0,22 104,-22 V-104" fill="#7d8aa0" /><path d="M-104,-104 V-22 Q-80,-12 -60,-8 V-104 Z" fill="#b9c4d6" opacity={0.6} /><ellipse cx={0} cy={-104} rx={104} ry={24} fill="#2a303c" stroke={st} strokeWidth={5} /></g> : null}
      {k === 2 ? <g><path d="M-150,-176 V0 M150,-176 V0" stroke={WOOD} strokeWidth={16} />{[0, 1].map(r => <g key={r}><rect x={-150} y={-100 + r * 88} width={300} height={12} fill={WOOD} />{[0, 1, 2].map(i => <g key={i}><rect x={-128 + i * 90} y={-138 + r * 88} width={76} height={36} rx={4} fill="#39404e" stroke="#59606e" strokeWidth={2} /><rect x={-116 + i * 90} y={-98 + r * 88} width={52} height={9} rx={2} fill={PAPER} /></g>)}</g>)}</g> : null}
      {k === 3 ? <g><path d="M-30,-196 H30 V-140 Q84,-112 84,-74 V-14 Q84,0 70,0 H-70 Q-84,0 -84,-14 V-74 Q-84,-112 -30,-140 Z" fill={rgba('#7fc4b8', 0.28)} stroke="#9fd8cd" strokeWidth={5} /><path d="M-62,-84 Q-62,-104 -40,-116" stroke="#e9fffb" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} /><rect x={-38} y={-206} width={76} height={14} rx={6} fill="#9fd8cd" /></g> : null}
    </g>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const s = 34, X = 100, Y = 236, g = rustGeom(X, Y, s);
  const ty = S.ease('write', 16), ins = 8 * g.cw * ty; // ": Vec<_>" opens its gap
  const off = S.lin('off', 12), end = g.colX(44) + ins + 10;
  const locked = smooth(S.lin('write', 20)), f = S.f - S.at('can');
  const wander = 960 + 560 * Math.sin(f / 34) * (0.6 + 0.4 * Math.sin(f / 61)) * S.lin('can', 40, 10);
  const mx = lerp(wander, CX4[0] , locked), my = FLOOR - 236 + 40 * locked, px = 1180, py = 372;
  const path = `M${px},${py} C${px},${py + 130} ${mx},${my - 190} ${mx},${my}`;
  const pt = (t: number) => { const a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, d = t ** 3; return [a * px + b * px + c * mx + d * mx, a * py + b * (py + 130) + c * (my - 190) + d * my]; };
  const drop = [0, 1, 2].map(i => S.lin('write', 16, 24 + i * 11));
  const names = ['vec', 'set', 'table', 'str'], types = ['Vec', 'HashSet', 'HashMap', 'String'];
  return (<>
    <H at="can" color={C.teal}>Say what you're collecting into</H>
    <div style={{position: 'absolute', left: X, top: Y, width: 1200, height: 100, boxSizing: 'border-box', borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: Math.min(1, S.sp('can') * 1.5)}} />
    <div style={{opacity: Math.min(1, S.sp('can') * 1.5)}}>
      <Piece t={NO_TYPE.slice(0, 6)} x={g.colX(0)} y={g.lineTop(0)} s={s} />
      <Piece t={COLLECT.slice(6, 14)} x={g.colX(6)} y={g.lineTop(0) - (1 - ty) * 34} s={s} o={ty * (1 - 0.0 * off)} />
      <Piece t={NO_TYPE.slice(6)} x={g.colX(6) + ins} y={g.lineTop(0)} s={s} />
      {S.on('work') ? <><Svg><path d={`M${g.colX(12.5)},${g.lineTop(0) + g.lh - 4} v26`} stroke={C.slate} strokeWidth={3} opacity={S.ease('work', 12)} /></Svg><Lab x={g.colX(12.5) - 60} y={352} w={120} center s={28} mono c={C.slate} o={S.ease('work', 14)}>i32</Lab></> : null}
    </div>
    <Svg>
      {[0, 1, 2, 3].map(k => <Vessel key={k} k={k} o={S.on(names[k]) ? Math.min(1, S.sp(names[k])) : 0} hot={k === 0 ? locked : 0} />)}
      {/* the open pipe */}
      <g opacity={S.ease('can', 16, 6) * (1 - off)} transform={`translate(0,${-120 * off})`}>
        <path d={path} stroke="#000" strokeWidth={92} fill="none" opacity={0.3} transform="translate(8,8)" /><path d={path} stroke={BRASS2} strokeWidth={88} fill="none" /><path d={path} stroke="#2a2418" strokeWidth={72} fill="none" />
        {[0, 1, 2].map(i => { const q = drop[i]; if (q > 0) return null; const [bx, by] = pt(0.86 - i * 0.2 + 0); return <g key={i} transform={`translate(${bx},${by})`}><circle r={33} fill={C.gold} /><circle r={33} cx={0} fill="none" stroke="#fff3d6" strokeWidth={3} /><Tx x={0} y={14} s={40} c={INK} m>{i + 2}</Tx></g>; })}
        <path d={path} stroke="#fff" strokeWidth={10} fill="none" opacity={0.13} transform="translate(-20,0)" />
        <rect x={mx - 56} y={my - 12} width={112} height={24} rx={8} fill={BRASS} stroke={locked > 0.9 ? C.gold : BRASS2} strokeWidth={4} /><rect x={px - 60} y={py - 22} width={120} height={28} rx={8} fill={BRASS} />
      </g>
      {[0, 1, 2].map(i => { const q = drop[i]; if (q <= 0) return null; const tx = CX4[0] - 102 + i * 102; return <g key={i} transform={`translate(${lerp(CX4[0], tx, smooth(q))},${lerp(my - 10, FLOOR - 52, q * q)})`}><circle r={33} fill={C.gold} stroke="#fff3d6" strokeWidth={3} /><Tx x={0} y={14} s={40} c={INK} m>{i + 2}</Tx></g>; })}
    </Svg>
    {names.map((n, k) => S.on(n) ? <Lab key={n} x={CX4[k] - 170} y={FLOOR + 18} w={340} center s={32} mono c={k === 0 && S.on('write') ? C.teal : mix(C.teal, '#59606e', locked * 0.7)} o={S.ease(n, 12)}>{types[k]}</Lab> : null)}
    {S.on('off') ? <Code code={NO_TYPE} x={640} y={400} s={27} w={860} o={S.ease('off', 12)} hl={[[0, 4, 6, S.ease('off', 12, 14), C.red]]} /> : null}
    {S.on('err') ? <CompilerMessage text={E0283 + '\n' + E0283_HELP.split('\n')[0]} x={640} y={508} s={26} at="err" w={1180} /> : null}
    {S.on('err') ? <Illus x={1640} y={420} t="output trimmed" o={S.ease('err', 12, 8)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 In what order? (pause)
export const S0404: React.FC = () => {
  const S = useS();
  const after = useAfterGap(), X = 100, Y = 236, s = 28, g = rustGeom(X, Y, s);
  const open = smooth(S.lin('list', 16)) * (1 - smooth(S.lin('list', 14, 66)));
  const TX = 1010, t = termGeom(TX, 236, 34), L = ORDER_OUT.split('\n'), ps = ['p1', 'p2', 'p3'], col = [C.slate, C.blue, C.teal];
  const when = (i: number) => i === 6 ? S.at('each') : S.at(ps[Math.floor(i / 2)], (i % 2) * 22);
  return (<>
    <H at="chain" color={C.violet}>In what order?</H>
    <Code code={ORDER} x={X} y={Y} s={s} h={44 + 11 * g.lh + 76 * open} o={Math.min(1, S.sp('chain') * 1.5)} dy={i => i >= 6 ? 76 * open : 0}
      hl={[[4, 8, 14, S.ease('ten', 12) * (1 - S.lin('prints', 8))], [8, 8, 15, S.ease('keeps', 12) * (1 - S.lin('prints', 8))], [3, 8, 28, S.ease('prints', 12) * (1 - S.lin('q', 8)), C.blue], [7, 8, 31, S.ease('prints', 12, 8) * (1 - S.lin('q', 8)), C.blue]]} />
    <Illus x={X} y={Y + 44 + 11 * g.lh + 16 + 76 * open} t="for example" o={S.ease('chain', 12, 10)} />
    {open > 0.3 ? <div style={{position: 'absolute', left: X + 30, top: g.lineTop(6) + 8, width: 560, height: 60, boxSizing: 'border-box', border: `3px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 10, opacity: open, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, lineHeight: '52px', color: C.dim}}>nothing kept here</div> : null}
    <Question at="q" y={320} x={920} w={880}>In goes 1, 2, 3. Are all the <span style={{fontFamily: mono, color: C.blue}}>map</span> lines printed first, then all the <span style={{fontFamily: mono, color: C.blue}}>filter</span> lines?</Question>
    <Ring x={1360} y={640} r={84} />
    {after > 0 ? <div style={{opacity: after}}>
      <TerminalCard x={TX} y={236} w={560} s={34} cmd="" at="no" d={-4} rows={7} lines={L.map((l, i) => ({t: l, at: when(i), c: i < 6 ? col[Math.floor(i / 2)] : C.green}))} />
      {[0, 1, 2].map(k => { const q = S.ease(ps[k], 14, 34); return q > 0 ? <React.Fragment key={k}>
        <Svg><path d={`M${TX + 372},${t.lineTop(2 * k) + 10} h18 v${t.lh * 2 - 20} h-18`} fill="none" stroke={col[k]} strokeWidth={6} opacity={q} strokeLinejoin="round" /></Svg>
        <Lab x={TX + 412} y={t.lineY(2 * k) + t.lh / 2 - 22} s={34} c={col[k]} o={q}>{['10', '20', '30'][k]} {k ? '✓' : '✗'}</Lab></React.Fragment> : null; })}
      <Lab x={TX} y={724} s={34} c={C.text} o={S.ease('each', 14)}>one number at a time, all the way through</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 No more than you need
export const S0405: React.FC = () => {
  const S = useS();
  const sh = smooth(S.lin('million', 44)), CW = lerp(330, 74, sh), GX = 800, GY = 300, RH = 230, cols = 22;
  const cxOf = (i: number) => GX + (i + 0.5) * CW;
  // the bright point's path: down column 1, down column 2, out at the foot
  const K: [number, number, number][] = [[S.at('ask', 8), 0, GY - 46], [S.at('m1'), 0, GY + RH / 2], [S.at('f1'), 0, GY + RH * 1.5], [S.at('m2', -12), 0, GY + RH * 2 - 46], [S.at('m2', -8), 1, GY - 46], [S.at('m2', 4), 1, GY + RH / 2], [S.at('f2', 2), 1, GY + RH * 1.5], [S.at('done', 6), 1, GY + RH * 2 + 70]];
  let i = 0; while (i < K.length - 2 && S.f >= K[i + 1][0]) i++;
  const q = smooth((S.f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])), bx = lerp(cxOf(K[i][1]), cxOf(K[i + 1][1]), q), by = lerp(K[i][2], K[i + 1][2], q);
  const live = S.on('ask', 8) && !S.on('done', 14), v = i >= 4 ? (i === 4 ? '2' : '20') : (i === 0 ? '1' : '10');
  const lit = (c: number, r: number) => S.on(c === 0 ? (r ? 'f1' : 'm1') : (r ? 'f2' : 'm2')) && c < 2 ? 1 : 0;
  const L = FIRST_OUT.split('\n'), cue = ['m1', 'f1', 'm2', 'f2', 'done'];
  return (<>
    <H at="useful" color={C.green}>No more than you need</H>
    <Code code={FIRST} x={80} y={236} s={24} o={Math.min(1, S.sp('useful') * 1.5)} hl={[[10, 4, 11, S.ease('ask', 14), C.green]]} />
    <TerminalCard x={80} y={704} w={516} s={26} cmd="" at="ask" rows={5} lines={L.map((t, k) => ({t, at: cue[k], c: k === 4 ? C.green : undefined}))} />
    <Illus x={860} y={150} t="for example" o={S.ease('useful', 12, 12)} />
    <div style={{position: 'absolute', left: 620, top: 190, width: 1360, height: 830, overflow: 'hidden', opacity: S.ease('first', 16)}}>
      <svg width={1360} height={830} viewBox="620 190 1360 830">
        {Array.from({length: cols}, (_, c) => {
          if (c > 2 && sh <= 0) return null;
          const x = GX + c * CW, o = c > 2 ? Math.min(1, sh * 2) : 1, dark = c >= 2;
          return (
            <g key={c} opacity={o}>
              <Tx x={x + CW / 2} y={GY - 24} s={lerp(46, 30, sh)} c={dark ? (S.on('three') && c === 2 && sh < 0.2 ? C.dim : '#565d6b') : C.gold} m>{c + 1 < 100 ? c + 1 : ''}</Tx>
              {[0, 1].map(r => { const l = lit(c, r); return <rect key={r} x={x + lerp(8, 4, sh)} y={GY + r * RH + 6} width={CW - lerp(16, 8, sh)} height={RH - 12} rx={lerp(16, 8, sh)} fill={l ? rgba(c === 0 && r ? C.red : C.teal, 0.2) : '#191c23'} stroke={l ? (c === 0 && r ? C.red : C.teal) : '#2c313c'} strokeWidth={3} />; })}
            </g>);
        })}
        {sh < 0.35 ? [[0, 0, '1 × 10 = 10', 'm1'], [0, 1, '10 > 10?  no', 'f1'], [1, 0, '2 × 10 = 20', 'm2'], [1, 1, '20 > 10?  yes', 'f2']].map(([c, r, t, k]) => S.on(k as string) ? <Tx key={t as string} x={cxOf(c as number)} y={GY + (r as number) * RH + 66} s={34} c={r === 1 && c === 0 ? C.red : C.teal} o={S.ease(k as string, 12) * (1 - sh * 3)}>{t}</Tx> : null) : null}
        {sh > 0.5 ? [[0, 0, '✓'], [0, 1, '✗'], [1, 0, '✓'], [1, 1, '✓']].map(([c, r, t], k) => <Tx key={k} x={cxOf(c as number)} y={GY + (r as number) * RH + RH / 2 + 12} s={36} c={t === '✗' ? C.red : C.teal} o={(sh - 0.5) * 2}>{t}</Tx>) : null}
        {live ? <g><circle cx={bx} cy={by} r={64} fill={C.gold} opacity={0.16} /><circle cx={bx} cy={by} r={38} fill={C.gold} /><circle cx={bx - 10} cy={by - 12} r={10} fill="#fff3d6" opacity={0.8} /><Tx x={bx} y={by + 13} s={36} c={INK} m>{v}</Tx></g> : null}
        {S.on('three') && sh < 0.4 ? <Tx x={cxOf(2)} y={GY + RH + 12} s={36} c={C.dim} o={S.ease('three', 12) * (1 - sh * 2.5)}>never touched</Tx> : null}
      </svg>
      <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 260, background: `linear-gradient(90deg, transparent, ${C.bg})`, opacity: sh}} />
    </div>
    {['map', 'filter'].map((m, r) => <Lab key={m} x={620} y={GY + r * RH + RH / 2 - 24} w={160} style={{textAlign: 'right'}} s={34} mono c={C.blue} o={S.ease('first', 14, 6)}>{m}</Lab>)}
    {S.on('done') ? <div style={{position: 'absolute', left: lerp(cxOf(1) - 105, 800, sh), top: GY + RH * 2 + 24, opacity: S.ease('done', 10, 4)}}><Val t="Some(20)" color={C.green} s={38} /></div> : null}
    {S.on('two') ? <Lab x={1060} y={GY + RH * 2 + 38} s={36} c={C.text} o={S.ease('two', 14)}>2 looked at, the rest left alone</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0406 Your size
const Sneaker: React.FC<{d?: number}> = ({d = 0}) => { const k = (c: string) => mix(c, '#14161b', d); return (
  <g>
    <path d="M-176,24 H176 Q190,24 190,44 Q190,68 160,68 H-160 Q-190,68 -190,46 Q-190,24 -176,24 Z" fill={k('#f2efe6')} /><path d="M-190,50 Q-188,68 -160,68 H160 Q188,68 190,50 Z" fill={k('#c9c3b4')} />{Array.from({length: 17}, (_, i) => <rect key={i} x={-166 + i * 20} y={56} width={9} height={12} fill={k('#a8a08e')} />)}
    <path d="M-176,28 Q-190,-60 -166,-118 Q-150,-136 -118,-126 Q-92,-118 -66,-128 Q-46,-134 -34,-116 L16,-52 Q60,-26 120,-18 Q176,-8 182,28 Z" fill={k('#2f7fd8')} />
    <path d="M100,-22 Q170,-12 182,28 H96 Q72,0 100,-22 Z" fill={k('#f2efe6')} /><path d="M-176,28 Q-188,-30 -178,-80 L-120,-64 Q-116,-10 -124,28 Z" fill={k('#205fa8')} />
    <path d="M-110,26 Q-40,14 10,-34 L34,-20 Q-10,28 -60,28 Z" fill={k('#f2efe6')} />
    <path d="M-166,-118 Q-150,-136 -118,-126 Q-92,-118 -66,-128 L-70,-104 Q-100,-96 -160,-100 Z" fill={k('#163f70')} />
    {[0, 1, 2, 3].map(i => <g key={i}><path d={`M${-44 + i * 22},${-104 + i * 23} l34,-12`} stroke={k('#ffffff')} strokeWidth={8} strokeLinecap="round" /><circle cx={-46 + i * 22} cy={-102 + i * 23} r={5} fill={k('#163f70')} /></g>)}
  </g>); };
const Sandal: React.FC<{d?: number}> = ({d = 0}) => { const k = (c: string) => mix(c, '#14161b', d); return (
  <g>
    <path d="M-182,34 Q-186,14 -150,16 Q-40,26 40,32 Q130,34 182,20 Q200,30 190,52 Q184,68 150,68 H-150 Q-182,68 -182,34 Z" fill={k('#8a5a34')} /><path d="M-182,46 Q-60,56 60,56 Q150,56 192,44 Q188,68 150,68 H-150 Q-180,68 -182,46 Z" fill={k('#5b3a20')} />
    <path d="M30,32 Q48,-44 104,-40 Q156,-34 168,24 L128,30 Q120,-4 100,-6 Q78,-6 72,32 Z" fill={k('#c98a4c')} /><path d="M30,32 Q48,-44 104,-40 Q76,-22 66,32 Z" fill={k('#e0a868')} />
    <path d="M-150,18 Q-168,-70 -138,-84 L-112,-80 Q-126,-40 -112,20 Z" fill={k('#c98a4c')} /><path d="M-138,-84 Q-40,-70 -6,-46 L-14,-18 Q-60,-44 -134,-54 Z" fill={k('#e0a868')} /><path d="M-14,-46 Q10,-10 30,32 L4,32 Q-12,-6 -34,-30 Z" fill={k('#c98a4c')} />
    <rect x={-72} y={-74} width={34} height={36} rx={6} fill="none" stroke={k('#e8d59c')} strokeWidth={7} transform="rotate(12,-55,-56)" />
  </g>); };
const Boot: React.FC = () => (
  <g>
    <path d="M-160,30 H-84 V44 H160 Q184,44 184,30 V48 Q184,68 160,68 H-60 L-64,58 H-84 V68 H-160 Z" fill="#2c2017" /><path d="M-160,28 H184 V46 H-160 Z" fill="#4c3726" />
    <path d="M-158,28 Q-166,-60 -150,-190 H6 Q2,-120 14,-76 Q34,-50 96,-40 Q176,-28 184,28 Z" fill="#8c4a2c" />
    <path d="M86,-42 Q176,-28 184,28 H92 Q70,-8 86,-42 Z" fill="#a65a36" /><path d="M-158,28 Q-166,-60 -150,-190 H-112 Q-124,-60 -112,28 Z" fill="#6e3821" /><path d="M-150,-190 H6 L4,-164 H-152 Z" fill="#5a2d1a" />
    <path d="M-30,-150 L-18,-66 Q0,-34 34,-26" stroke="#5a2d1a" strokeWidth={5} fill="none" strokeDasharray="9 7" />
    {[0, 1, 2, 3, 4].map(i => <g key={i}><path d={`M${-26 + i * 5},${-140 + i * 24} l36,${-8 + i}`} stroke="#e8c47a" strokeWidth={7} strokeLinecap="round" /><circle cx={-28 + i * 5} cy={-139 + i * 24} r={5.5} fill="#d9a849" /></g>)}
    <path d="M-166,-192 q-18,-30 8,-34 q16,0 8,34 Z" fill="none" stroke="#6e3821" strokeWidth={9} />
  </g>
);
export const S0406: React.FC = () => {
  const S = useS();
  const SX = [430, 960, 1490], SY = 502, g = rustGeom(330, 716, 31), CXX = 330;
  const size = S.on('size'), shade = smooth(S.lin('size', 22, 40)), sp = S.lin('size', 46, 58);
  const names = ['sneaker', 'sandal', 'boot'], sz = [10, 13, 10], back = shade;
  const rule = S.ease('reach', 30);
  const x1 = g.colX(47.5), y1 = g.lineTop(1) + 4, x0 = g.colX(39.5), y0 = g.lineTop(0) + g.lh - 3;
  const shoe = (k: number) => k === 0 ? <Sneaker /> : k === 1 ? <Sandal d={0.62 * back} /> : <Boot />;
  const up = (k: number) => S.on('shop') ? (1 - S.sp('shop', k * 8)) * -200 : -900;
  return (<>
    <H at="keeps" color={C.teal}>Your size</H>
    {/* the shelf */}
    <Svg>
      <rect x={130} y={SY + 72} width={1660} height={30} rx={5} fill={WOOD} /><rect x={130} y={SY + 72} width={1660} height={8} rx={4} fill="#a77747" /><rect x={130} y={SY + 102} width={1660} height={12} fill="#000" opacity={0.3} />
      {[300, 1620].map(x => <path key={x} d={`M${x},${SY + 102} v50 h-12 v-50 Z`} fill={WOOD2} />)}
      <g opacity={S.on('shop') ? 1 : 0}><ellipse cx={SX[1]} cy={SY + 72} rx={170 * (1 - 0.15 * back)} ry={9} fill="#000" opacity={0.4} /><g transform={`translate(${SX[1]},${SY + up(1) - 8 * back}) scale(${1 - 0.14 * back})`}>{shoe(1)}</g></g>
    </Svg>
    <Fx x={180} y={250} w={1560} h={325} effects={sp > 0 && sp < 1 ? [shine({progress: sp, angle: 24, coreIntensity: 0.5, haloIntensity: 0.35, coreSigma: 34, haloSigma: 120})] : []}>
      <svg width={1560} height={325} viewBox="180 250 1560 325" style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 2].map(k => S.on('shop') ? <g key={k} transform={`translate(${SX[k]},${SY + up(k)}) scale(1.02)`}>{shoe(k)}</g> : null)}
      </svg>
    </Fx>
    {names.map((n, k) => S.on('shop') ? <React.Fragment key={n}>
      <Lab x={SX[k] - 200} y={SY + 120} w={400} center s={32} c={k === 1 && back > 0.5 ? '#767d8c' : C.text} o={S.ease('shop', 12, 10 + k * 8)}>{n} <span style={{fontFamily: mono, color: k === 1 && back > 0.5 ? '#767d8c' : C.gold}}>{sz[k]}</span></Lab>
      {size ? <Lab x={SX[k] + (k === 2 ? 60 : -150)} y={k === 2 ? 300 : 270} w={300} center={k !== 2} s={34} mono c={k === 1 ? C.red : C.green} o={S.ease('size', 10, 6 + k * 10)} style={k === 2 ? {left: 1530, width: 220} : undefined}>{sz[k]} == 10</Lab> : null}
    </React.Fragment> : null)}
    <Code code={SHOES} x={CXX} y={716} s={31} o={S.ease('keeps', 14)} hl={[[1, 22, 54, S.ease('keeps', 16, 6) * (1 - S.lin('look', 10)), C.teal], [1, 29, 32, S.ease('pipes', 12)], [1, 43, 52, S.ease('doesnt', 12), C.gold], [0, 35, 44, rule, C.gold], [1, 10, 21, S.ease('into', 12), C.blue]]} />
    <Svg>
      {rule > 0 ? <g><path d={`M${x1},${y1} L${lerp(x1, x0, rule)},${lerp(y1, y0, rule)}`} stroke={C.gold} strokeWidth={5} strokeLinecap="round" /></g> : null}
    </Svg>
    <Lab x={CXX} y={912} s={30} c={C.gold} o={S.ease('reach', 14, 10) * (1 - S.lin('into', 10))}>a closure can use the variables around it</Lab>
    <Lab x={CXX} y={912} s={30} c={C.blue} o={S.ease('into', 14, 6)}>into_iter: the shoes themselves come back, not references</Lab>
  </>);
};
