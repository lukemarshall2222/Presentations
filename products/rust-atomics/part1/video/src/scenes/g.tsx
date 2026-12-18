import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, rustGeom, TerminalCard} from '../rustkit';
import {TH, Illus} from '../series';
import {H_, mix, seg, lerp, Tx, Guy, Hand, Room, Door, Cap, Window, Shelf} from '../world';
import * as K from '../code';

const Mn: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em'}}>{children}</span>;

// ------------------------------------------------------------------ S0705: a bolt in the gutter
/** A bolt standing in the margin: its case at y0, its bar reaching down to y1. */
const VBolt: React.FC<{x: number; y0: number; y1: number; c: string; ghost?: number}> = ({x, y0, y1, c, ghost}) => (
  <g><rect x={x - 24} y={y0 - 20} width={48} height={40} rx={8} fill={H_.ironD} />{ghost ? <rect x={x - 9} y={y0} width={18} height={Math.max(0, ghost - y0)} rx={9} fill={c} opacity={0.22} /> : null}
    <rect x={x - 10} y={y0 - 8} width={20} height={Math.max(16, y1 - y0 + 8)} rx={10} fill={c} /><rect x={x - 8} y={y0 - 4} width={6} height={Math.max(8, y1 - y0)} rx={3} fill="#fff" opacity={0.35} /><rect x={x - 24} y={y0 - 14} width={48} height={11} fill={H_.iron} /><rect x={x - 24} y={y0 + 4} width={48} height={11} fill={H_.iron} /></g>
);
export const S0705: React.FC = () => {
  const S = useS(); const s = 34, x = 170, w = 1060, gx = 125, ys = [240, 478, 716];
  const g = ys.map(y => rustGeom(x, y, s)), top = (i: number, l: number) => g[i].lineY(l), bot = (i: number, l: number) => g[i].lineTop(l) + g[i].lh;
  const e1 = interpolate(S.f, [S.at('iflet', 10), S.at('brace')], [top(0, 0), bot(0, 2) - 6], CL), p1 = S.f < S.at('iflet', 6) ? top(0, 0) : e1;
  const pop = (k: string, d = 0) => { const t = S.f - S.at(k, d); return interpolate(t, [0, 8, 26, 33], [0, 1, 1, 0], CL); };
  const lit = S.on('locked'), one = pop('one', 8);
  const side = S.on('gone', 16);
  const bar = (i: number, h: number, c: string, t: string) => <g key={i}><rect x={1520 + i * 120} y={420} width={56} height={h} rx={16} fill={c} /><rect x={1526 + i * 120} y={426} width={12} height={h - 12} rx={6} fill="#fff" opacity={0.3} /><Tx x={1548 + i * 120} y={388} s={26} c={c}>{t}</Tx></g>;
  return (
    <>
      <H>When does the guard go?</H>
      {!S.on('iflet') ? <><RustCard code={K.G_LINE} x={x} y={430} s={54} at={0} d={4} hl={[{line: 0, at: 'one', from: 0, to: 29}]} /><Svg><VBolt x={110} y0={430 + 22 + 40} y1={430 + 22 + 40 + one * 46} c={C.gold} /></Svg>
        <In at="one" d={12} x={x} y={610} w={1500}><T s={42} c={C.dim}>locked, used and unlocked by the semicolon</T></In></> : null}
      <RustCard code={K.G_IFLET} x={x} y={ys[0]} s={s} w={w} at="iflet" hl={[{line: 2, at: 'brace', from: 0, to: 1, color: C.red}, {line: 1, at: 'locked', color: C.red, out: 'plain'}]} />
      <RustCard code={K.G_IF} x={x} y={ys[1]} s={s} w={w} at="plain" />
      <RustCard code={K.G_FIX} x={x} y={ys[2]} s={s} w={w} at="fix" hl={[{line: 0, at: 'fix', color: C.green}]} />
      <Svg>
        {S.on('iflet') ? <VBolt x={gx} y0={top(0, 0)} y1={p1} c={C.red} /> : null}
        {S.on('plain') ? <VBolt x={gx} y0={top(1, 0)} y1={lerp(top(1, 0), bot(1, 0) - 4, pop('plain', 10))} c={C.green} ghost={S.on('plain', 14) ? bot(1, 0) - 2 : 0} /> : null}
        {S.on('fix') ? <VBolt x={gx} y0={top(2, 0)} y1={lerp(top(2, 0), bot(2, 0) - 4, pop('fix', 10))} c={C.green} ghost={S.on('fix', 14) ? bot(2, 0) - 2 : 0} /> : null}
        {side ? <g opacity={S.lin('gone', 12, 16)}><rect x={1480} y={340} width={380} height={420} rx={22} fill={rgba(C.slate, 0.08)} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />{bar(0, 300, C.red, 'if let')}{bar(1, 92, C.green, 'if')}{bar(2, 92, C.green, 'let;')}</g> : null}
      </Svg>
      {[['locked', 'still locked', C.red, 0], ['plain', 'unlocked', C.green, 1], ['gone', 'unlocked', C.green, 2]].map(([at, t, c, i]) => (
        <In key={i as number} at={at as string} d={i === 1 ? 40 : 4} x={1250} y={ys[i as number] + 50} w={230}><T s={32} w={800} c={c as string}>{t as string}</T><T s={24} c={C.dim}>inside the body</T></In>))}
    </>
  );
};

// ------------------------------------------------------------------ S0706: the sofa
export const S0706: React.FC = () => {
  const S = useS(); const X = 100, Y = 235, W = 1230, HH = 770, fy = Y + HH - 190, soX = X + 400;
  const sitIn = S.ease('readers', 30), wr = S.ease('writer', 26), four = S.ease('hold', 26), leave = S.ease('leave', 26, -4), go = S.ease('alone', 26, -16), shut = S.ease('alone', 12, 8), ret = S.ease('back', 34, -4), wout = S.ease('back', 24, -24);
  const seats: ['A' | 'C' | 'D', number][] = [['A', -190], ['C', 0], ['D', 190]];
  const dx = X + 960, dh = 430, onSofa = sitIn * (1 - leave) + ret, st = S.on('alone') && wout < 0.5 ? 2 : onSofa > 0.4 ? 1 : 0, open = Math.max(wr * (1 - shut), wout);
  const tvw = S.f;
  return (
    <>
      <H>Many readers, or one writer</H>
      <Svg>
        <Room id="s76" x={X} y={Y} w={W} h={HH} floor={190} lx={0.3}>
          <Window x={X + 90} y={Y + 70} w={150} h={150} /><g transform={`translate(${X + 420},${Y + 70})`}><rect width={240} height={130} rx={4} fill={H_.woodD} /><rect x={10} y={10} width={220} height={110} fill="#5a6f86" /><path d="M10,120 L70,60 L120,96 L170,44 L230,120 Z" fill="#34455a" /></g>
          <Door x={dx} y={fy - dh} w={210} h={dh} open={open} hinge="r" c="#6b5a7c" inside="#191d26" />
          {/* sofa */}
          <rect x={soX - 330} y={fy - 190} width={660} height={190} rx={36} fill="#7a4a52" /><rect x={soX - 330} y={fy - 190} width={660} height={40} rx={20} fill="#915a63" />
          {seats.map(([w, sx], i) => { const p = Math.min(1, onSofa), from = -700; return p > 0.01 ? <Guy key={w} x={lerp(soX + from + sx, soX + sx, seg(p, i * 0.1, 0.7 + i * 0.1))} y={fy + 74} who={w} s={1.3} sit={seg(p, 0.75, 1)} look={sx < 0 ? 0.25 : sx > 0 ? -0.25 : 0} walk={p < 0.75 ? p * 6 : 0} hl={p > 0.9 ? [-32, -46] : [-44, -74]} hr={p > 0.9 ? [32, -46] : [44, -74]} /> : null; })}
          <rect x={soX - 350} y={fy - 62} width={700} height={70} rx={26} fill="#8a545d" opacity={0} /><rect x={soX - 374} y={fy - 130} width={74} height={170} rx={30} fill="#693e46" /><rect x={soX + 300} y={fy - 130} width={74} height={170} rx={30} fill="#693e46" />
          {/* the writer, and a fourth reader held behind */}
          {wr > 0 && wout < 1 ? <Guy x={wout > 0 ? lerp(soX + 120, X + W + 160, wout) : go > 0 ? lerp(X + 900, soX + 120, go) : lerp(X + W + 120, X + 900, wr)} y={fy + 96} who="B" s={1.34} look={wout > 0 ? 0.8 : -0.7} walk={(wr < 0.98 ? wr * 5 : 0) + (go > 0 && go < 0.98 ? go * 4 : 0) + (wout > 0 ? wout * 5 : 0)} hr={go > 0.9 && wout <= 0 ? [60, -120] : [44, -74]} hl={go > 0.9 && wout <= 0 ? [-60, -120] : [-44, -74]} /> : null}
          {four > 0 && ret < 1 ? <Guy x={ret > 0 ? lerp(X + 1110, soX + 440, ret) : lerp(X + W + 140, X + 1110, four)} y={fy + 60} who="main" s={1.2} look={-0.6} walk={four < 0.98 ? four * 4 : 0} /> : four > 0 ? <Guy x={soX + 440} y={fy + 60} who="main" s={1.2} look={-0.6} /> : null}
          {four > 0.9 && go <= 0 ? <g opacity={S.lin('hold', 10, 20)}><rect x={X + 1036} y={fy - 60} width={14} height={150} rx={6} fill={C.red} /><rect x={X + 998} y={fy - 330} width={180} height={52} rx={12} fill={C.red} /><Tx x={X + 1088} y={fy - 304} s={30} c={C.bg}>held back</Tx></g> : null}
          {/* the television, from behind */}
          <ellipse cx={soX} cy={fy + 40} rx={330} ry={90} fill="#8fc4ff" opacity={onSofa > 0.5 ? 0.1 + 0.05 * Math.sin(tvw / 4) : 0} />
          <rect x={soX - 120} y={Y + HH - 96} width={240} height={110} rx={16} fill="#1d2129" /><rect x={soX - 120} y={Y + HH - 96} width={240} height={12} rx={6} fill="#3a414e" /><path d={`M${soX - 14},${Y + HH - 96} l-46,-60 M${soX + 14},${Y + HH - 96} l46,-60`} stroke="#59616f" strokeWidth={6} strokeLinecap="round" />{[0, 1, 2, 3, 4].map(i => <rect key={i} x={soX - 60 + i * 26} y={Y + HH - 62} width={14} height={40} rx={4} fill="#2c323d" />)}
        </Room>
        {S.on('rw') ? <g opacity={S.lin('rw', 10)}>{[['unlocked', C.text], [`readers: ${st === 1 ? 3 : 'n'}`, C.teal], ['one writer', TH.B]].map(([t, c], i) => <g key={i} opacity={st === i ? 1 : 0.38}><rect x={1380} y={250 + i * 112} width={470} height={92} rx={18} fill={rgba(c, 0.12)} stroke={c} strokeWidth={st === i ? 4 : 2} /><Tx x={1615} y={296 + i * 112} s={42} c={c}>{t}</Tx></g>)}</g> : null}
      </Svg>
      <In at="call" x={1380} y={610} w={470}><T s={46} w={700} mono><span style={{color: C.teal}}>read()</span></T><T s={46} w={700} mono style={{marginTop: 4}}><span style={{color: TH.B}}>write()</span></T></In>
      <In at="worry" x={1380} y={745} w={470}><T s={38} w={800} c={C.red} lh={1.15}>writer starvation</T></In>
      <In at="call" d={20} x={1380} y={850} w={480}><T s={26} c={C.dim} lh={1.5}><Mn>Mutex&lt;T&gt;</Mn> to share: <Mn>T: Send</Mn></T><T s={26} c={C.dim} lh={1.5}><Mn>RwLock&lt;T&gt;</Mn>: <Mn>T: Send + Sync</Mn></T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0707: the lock and the thing it locks
export const S0707: React.FC = () => {
  const S = useS(); const Y = 380, HH = 470, L = 100, W = 850, R0 = 1000;
  const hl = interpolate(S.f, [S.at('know'), S.at('know', 22), S.at('know', 34), S.at('know', 58)], [0, 1, 1, 0], CL), took = S.on('know', 30), hr = S.on('rust') ? interpolate(S.f, [S.at('wrap', -6), S.at('wrap', 12), S.at('wrap', 18), S.at('wrap', 24), S.at('wrap', 50)], [0, 1, 0.9, 1, 0.35], CL) : 0;
  const cup = (x: number, open: boolean) => <g><rect x={x} y={Y + 60} width={360} height={330} rx={8} fill={H_.woodD} /><rect x={x + 16} y={Y + 76} width={328} height={298} fill="#2b1c12" /><rect x={x + 16} y={Y + 220} width={328} height={14} fill={H_.wood} />
    {[0, 1, 2].map(i => <g key={i} opacity={open && took && i === 1 ? 0 : 1}><rect x={x + 44 + i * 98} y={Y + 136} width={74} height={84} rx={10} fill={['#c9943f', '#4f9d94', '#8c6fb0'][i]} /><rect x={x + 50 + i * 98} y={Y + 124} width={62} height={16} rx={5} fill={H_.ironD} /></g>)}{[0, 1].map(i => <rect key={i} x={x + 60 + i * 130} y={Y + 292} width={104} height={82} rx={8} fill={['#7b8fb0', '#a9674f'][i]} />)}</g>;
  return (
    <>
      <H>The lock, and the thing it locks</H>
      <In at="cpp" x={L} y={240} w={W}><div style={{background: '#1b1e25', border: `2px solid ${rgba(C.slate, 0.4)}`, borderTop: `5px solid ${C.slate}`, borderRadius: 18, padding: '20px 32px', fontFamily: MONO, fontSize: 38}}><span style={{color: C.teal}}>std::mutex</span> m; <span style={{color: C.dim, fontStyle: 'italic'}}>// protects list?</span></div></In>
      <RustCard code={K.WRAPPED} x={R0} y={240} s={42} w={W} at="rust" style={{height: 92}} />
      <Svg>
        {S.on('cpp') ? <g opacity={S.lin('cpp', 12)}><Room id="s77a" x={L} y={Y} w={W} h={HH} floor={50} lx={0.6}>
          {cup(L + 380, true)}<g transform={`translate(${L + 740},${Y + 60})`}><path d="M0,0 l84,-26 v382 l-84,-26 z" fill={H_.wood} /><path d="M12,16 l58,-18 v338 l-58,-18 z" fill="none" stroke={H_.woodD} strokeWidth={5} /></g><path d={`M${L + 380},${Y + 60} l-60,-20 v370 l60,-20 z`} fill={H_.wood} />
          {/* the padlock on its hook, with a note */}
          <path d={`M${L + 160},${Y + 92} v20 q0,18 18,18`} stroke={H_.brassD} strokeWidth={9} fill="none" strokeLinecap="round" /><g transform={`translate(${L + 166},${Y + 190})`}><path d="M-30,0 V-34 A30,30 0 0 1 30,-34 V0" fill="none" stroke={H_.ironL} strokeWidth={13} /><rect x={-48} y={-4} width={96} height={80} rx={12} fill={H_.brass} /><rect x={-48} y={-4} width={96} height={16} rx={8} fill={H_.brassL} /><circle cx={0} cy={32} r={9} fill={H_.ink} /><rect x={-4} y={34} width={8} height={20} fill={H_.ink} /></g>
          <g transform={`rotate(-4 ${L + 170} ${Y + 340})`}><rect x={L + 40} y={Y + 296} width={252} height={96} rx={4} fill="#f5e9a8" /><Tx x={L + 166} y={Y + 326} s={30} c={H_.ink}>please lock</Tx><Tx x={L + 166} y={Y + 364} s={30} c={H_.ink}>before use</Tx></g>
          {hl > 0 ? <g transform={`translate(${(1 - hl) * 420},${(1 - hl) * 120})`}>{took ? <g><rect x={L + 522} y={Y + 136} width={74} height={84} rx={10} fill="#4f9d94" /><rect x={L + 528} y={Y + 124} width={62} height={16} rx={5} fill={H_.ironD} /></g> : null}<Hand who="A" x={L + 604} y={Y + 186} rot={196} s={1.1} grip len={420} flip /></g> : null}
        </Room></g> : null}
        {S.on('rust') ? <g opacity={S.lin('rust', 12)}><Room id="s77b" x={R0} y={Y} w={W} h={HH} floor={50} lx={0.4}>
          {cup(R0 + 250, false)}<rect x={R0 + 250} y={Y + 60} width={360} height={330} rx={8} fill={H_.wood} /><rect x={R0 + 272} y={Y + 82} width={316} height={286} rx={6} fill="none" stroke={H_.woodD} strokeWidth={7} /><rect x={R0 + 290} y={Y + 100} width={280} height={250} rx={4} fill={mix(H_.wood, '#ffffff', 0.07)} />
          <g transform={`translate(${R0 + 430},${Y + 225})`}><rect x={-52} y={-56} width={104} height={112} rx={14} fill={H_.brassD} /><rect x={-46} y={-50} width={92} height={100} rx={11} fill={H_.brass} /><rect x={-46} y={-50} width={92} height={16} rx={8} fill={H_.brassL} /><circle cx={0} cy={-6} r={12} fill={H_.ink} /><path d="M-5,0 h10 l5,30 h-20 z" fill={H_.ink} /></g><Tx x={R0 + 430} y={Y + 318} s={34} mono c="#2b1c12">list</Tx>
          {hr > 0.02 ? <Hand who="A" x={R0 + lerp(1100, 566, hr)} y={Y + 150} rot={188} s={1.1} len={420} flip /> : null}{S.on('wrap', 10) && S.f < S.at('wrap', 44) ? <path d={`M${R0 + 548},${Y + 112} l-18,-26 M${R0 + 530},${Y + 144} l-34,-4 M${R0 + 548},${Y + 182} l-20,24`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
        </Room></g> : null}
      </Svg>
      <Illus x={L + 630} y={Y + HH + 14} t="made-up line" at="cpp" d={8} />
      <In at="know" x={L} y={Y + HH + 18} w={600}><T s={36} w={800} c={C.red}>the lock doesn't know its data</T></In>
      <In at="wrap" x={R0} y={Y + HH + 18} w={W}><T s={36} w={800} c={C.green}>"wrap it in a mutex"</T></In>
      <In at="outside" x={100} y={944} w={1750}><T s={32} c={C.dim}>guarding something outside the program? make a small type for it, and put that in the mutex</T></In>
    </>
  );
};
void FONT; void seg; void Cap; void Shelf; void TerminalCard;
