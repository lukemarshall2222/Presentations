// Scenes for section 5: Verus (S5-1 … S5-7)
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Code, Rail, RAILS, Plate, Trap, Machine, MPlate, Duplicator, Padlock, Pin, Key, FacePlate, Hand, Tx, Lb, Draw, Mark, Tag, lerp, clamp01, mix, bump, txt, lineY, codeGeo, brace, wedge, STEEL_F, STEEL_D, PAPER} from '../motifs';
import {SUM_TO} from './s0';
import {OpenLeaf, DoorPush} from './s3';

// S5-1: a searchlight on a dark line, then one symbol lifting every point into light (curves)
export const F20: React.FC = () => {
  const S = useS();
  const LX = 120, LW = 1680, LY = 820;
  const FXX = 100, FXY = LY - 60, FXW = 1720, FXH = 120;
  const fxA = S.at('27.4s'), fxB = S.at('28.4s');
  const fxOn = S.f >= fxA && S.f < fxB;
  const lift = clamp01((S.f - fxA) / (fxB - fxA));
  const lit = S.f >= fxB;
  const pts: [number, number][] = [[0, 0], [0.1, lerp(0.1, 0.7, lift)], [0.25, lerp(0.25, 0.86, lift)], [1, 1]];
  const DARK = '#262a32', LIT = '#cfd4dc';
  const stretch = S.on('24.4s') ? -1 : S.on('21.7s', 20) ? 2 : S.on('21.7s') ? 1 : S.on('19.8s') ? 0 : -1;
  const SX = [LX + 160, LX + 520, LX + 880];
  const lineArt = (col: string) => (
    <svg width={FXW} height={FXH}>
      <line x1={LX - FXX} y1={60} x2={LX - FXX + LW} y2={60} stroke={col} strokeWidth={5} strokeLinecap="round" />
      {Array.from({length: 90}, (_, i) => <circle key={i} cx={LX - FXX + (i / 89) * LW} cy={60} r={4.5} fill={col} />)}
    </svg>
  );
  return (
    <>
      <DoorPush i={1} at="0.1s" open="0.4s" out="1.4s" />
      {S.on('1.3s') ? <>
        <OpenLeaf x={80} y={220} w={520} h={420} o={S.lin('1.3s', 10)} />
        <Plate x={110} y={250} w={460} at="1.5s" lines={[
          {at: '1.7s', t: 'Verus', s: 56},
          {at: '1.7s', t: 'deductive verifier', badge: true, c: C.dv, s: 28},
          {at: '4.3s', t: 'CMU · Microsoft Research', s: 32},
          {at: '6.8s', t: 'in the Dafny tradition', s: 32},
        ]} />
      </> : null}
      {/* a small function outline with its contract at the edges */}
      <Svg>
        {S.on('8.4s') ? <g opacity={S.lin('8.4s', 10)}>
          <rect x={760} y={300} width={380} height={230} rx={16} fill={rgba(C.blue, 0.12)} stroke={C.blue} strokeWidth={3} />
          <Tx x={950} y={428} s={36} c={C.text} mono>fn</Tx>
          {S.on('9.7s') ? <path d="M740,322 L740,282 L1160,282 L1160,322" fill="none" stroke={C.amber} strokeWidth={7} strokeLinecap="round" opacity={S.lin('9.7s', 8)} /> : null}
          {S.on('11.0s') ? <path d="M740,508 L740,548 L1160,548 L1160,508" fill="none" stroke={C.amber} strokeWidth={7} strokeLinecap="round" opacity={S.lin('11.0s', 8)} /> : null}
        </g> : null}
      </Svg>
      <Lb at="9.7s" x={760} y={232} s={30} c={C.amber} mono>requires</Lb>
      <Lb at="11.0s" x={760} y={562} s={30} c={C.amber} mono>ensures</Lb>
      <Lb at="14.0s" x={1240} y={330} s={40} c={C.text}>for every input</Lb>
      <Lb at="15.6s" x={1240} y={400} s={40} c={C.dv}>no bounds</Lb>
      {/* the number line, very dark; the searchlight; the curve that lifts it */}
      {S.on('17.2s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('17.2s', 12)}}>
          <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={fxOn ? [curves({points: pts, channel: 'rgb', interpolation: 'linear', amount: 1})] : []}>
            {lineArt(lit ? LIT : DARK)}
          </Fx>
        </div>
      ) : null}
      <Svg>
        {stretch >= 0 ? <g>
          <circle cx={SX[stretch] + 150} cy={680} r={16} fill={C.text} opacity={0.8} />
          <path d={`M${SX[stretch] + 140},${692} L${SX[stretch]},${LY - 10} L${SX[stretch] + 300},${LY - 10} L${SX[stretch] + 160},${692} Z`} fill={rgba('#fff3c4', 0.16)} />
          <rect x={SX[stretch]} y={LY - 10} width={300} height={20} rx={10} fill={rgba('#fff3c4', 0.55)} />
        </g> : null}
        {S.on('17.2s') ? <g opacity={S.lin('17.2s', 12)}>
          <Tx x={LX} y={LY + 56} s={28} c={C.dim} mono w={500}>0</Tx>
          <Tx x={LX + LW} y={LY + 56} s={28} c={C.dim} mono w={500} a="end">4,294,967,295</Tx>
        </g> : null}
        {S.on('25.5s') ? <g opacity={S.lin('25.5s', 10)}>
          <Draw d={brace(LX, LX + LW, LY - 50, 26, false)} p={S.ease('25.5s', 18)} c={C.amber} w={4} len={2400} />
          <text x={LX + LW / 2} y={LY - 110} textAnchor="middle" fontFamily={MONO} fontStyle="italic" fontSize={88} fontWeight={700} fill={C.amber}>n</text>
        </g> : null}
      </Svg>
      <Lb at="29.7s" x={0} y={920} w={1920} center s={40} c={C.text}>
        instead of exploring executions<span style={{color: C.dv, opacity: S.lin('31.8s', 8)}}>, we describe them</span>
      </Lb>
    </>
  );
};

// S5-2: the code as a maker's drawing: the cutter traces only the blue lines into steel
export const VERUS = ['spec fn tri(n: nat) -> nat decreases n {', '    if n == 0 { 0 } else { n + tri((n - 1) as nat) } }', '', 'fn sum_to(n: u32) -> (s: u32)', '    requires n <= 92681', '    ensures s == tri(n as nat)', '{', '    let mut s: u32 = 0; let mut i: u32 = 0;', '    while i < n', '        invariant i <= n, n <= 92681, s == tri(i as nat)', '        decreases n - i', '    {', '        i += 1;', '        proof { lemma_tri_le(i as nat); }', '        s += i;', '    }', '    s', '}'];
export const VROLE = ['a', 'a', '', 'b', 'a', 'a', 'b', 'b', 'b', 'a', 'a', 'b', 'b', 'v', 'b', 'b', 'b', 'b'];
const PLAIN = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0; let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s }'];
export const F21: React.FC = () => {
  const S = useS();
  const PENCIL = '#7d838d';
  const exec = S.ease('3.2s', 10);
  const specK = (i: number) => i <= 1 ? '9.0s' : i === 4 ? '9.6s' : i === 5 ? '10.4s' : '11.3s';
  const ink = (i: number) => {
    const r = VROLE[i];
    if (r === 'b') return mix(PENCIL, C.blue, exec);
    if (r === 'a') return mix(PENCIL, C.amber, S.ease(specK(i), 10));
    if (r === 'v') return mix(PENCIL, C.violet, S.ease('15.4s', 18));
    return PENCIL;
  };
  const under = S.ease('17.5s', 12);
  const trace = S.lin('17.5s', S.at('19.8s') - S.at('17.5s'));
  const out = S.ease('20.7s', S.at('22.4s') - S.at('20.7s'));
  const lift = S.ease('23.6s', S.at('26.9s') - S.at('23.6s'));
  const turn = S.ease('29.2s', 16);
  const bars = clamp01((lift - 0.25) * 3);
  const DX = lerp(80, 1040, lift), DY = lerp(220, 620, lift), DS = lerp(1, 0.44, lift);
  const CS = 23;
  const stylusLine = Math.floor(trace * 18);
  // the steel plate: under the drawing, then out on its own
  const PX = lerp(110, 1040, out), PY = lerp(250, 280, out), PW = lerp(880, 780, out), PH = lerp(700, 230, out);
  return (
    <>
      {under > 0 ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: under, transform: `perspective(1400px) rotateX(${180 * turn}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: STEEL_F, border: `3px solid ${C.steel}`}} />
          {out > 0.6 && turn < 0.5 ? PLAIN.map((l, i) => <div key={i} style={{position: 'absolute', left: 28, top: 26 + i * 44, ...txt(26, 600, '#e3e6ea', true), whiteSpace: 'pre', textShadow: '0 1px 0 rgba(0,0,0,0.6)', opacity: clamp01((out - 0.6) * 3)}}>{l}</div>) : null}
        </div>
      ) : null}
      <div style={{position: 'absolute', left: DX, top: DY, transformOrigin: '0 0', transform: `scale(${DS})`}}>
        <Code x={0} y={0} w={880} s={CS} lines={VERUS} bg="#172031" border={rgba(PAPER, 0.35)} o={S.lin('0.0s', 8)} tag={bars > 0.5 ? null : 'illustrative'}
          ln={i => ({c: ink(i), o: 1 - bars, hl: trace > 0 && trace < 1 && VROLE[i] === 'b' && i <= stylusLine ? 0.6 * (1 - out) : 0, hc: C.blue})} />
        {/* once it shrinks, the text becomes bars of the same ink (no unreadably small text) */}
        {bars > 0 ? <svg width={880} height={lineY(0, CS, VERUS.length)} style={{position: 'absolute', left: 0, top: 0, opacity: bars}}>
          {VERUS.map((l, i) => {
            const lead = l.length - l.trimStart().length, len = l.trim().length;
            return len ? <rect key={i} x={CS * 0.8 + lead * CS * 0.6} y={lineY(0, CS, i) - 7} width={len * CS * 0.6} height={14} rx={7} fill={ink(i)} /> : null;
          })}
        </svg> : null}
        {trace > 0 && trace < 1 ? <svg width={60} height={60} style={{position: 'absolute', left: -46, top: lineY(0, CS, stylusLine) - 30}}><polygon points="10,10 50,30 10,50" fill={C.steel} /></svg> : null}
      </div>
      <Illus x={lift > 0.5 ? 1440 : 100} y={lift > 0.5 ? 960 : 960} at="0.3s" />
      {bars > 0.5 ? <div style={{position: 'absolute', left: DX + 880 * DS - 130, top: DY - 34}}><Tag x={0} y={0} rel /></div> : null}
      {/* the key of three swatches */}
      {[['runs', C.blue], ['describes', C.amber], ['connects', C.violet]].map(([t, c], i) => (
        <Lb key={i} at="1.4s" d={i * 3} x={1040 + i * 260} y={200} s={32} c={c as string} out="20.7s">■ {t}</Lb>
      ))}
      {S.on('22.4s') ? <In at="22.4s" x={1040} y={530} from="up"><span style={{...txt(30, 700, C.blue, true), border: `2px solid ${C.blue}`, borderRadius: 10, padding: '3px 14px'}}>rustc</span></In> : null}
      <Svg>
        <Machine x={1690} y={780} c={C.green} label="Z3" ls={34} o={S.lin('26.9s', 10)} />
      </Svg>
      <Lb at="29.2s" x={1200} y={530} s={34} c={C.text}>ghost code: zero runtime cost</Lb>
    </>
  );
};

// S5-3: a tree pressed flat into AIR, each line then wrapped in parentheses
const VR = RAILS.verus;
const AIR = ['havoc i, s', 'assume inv(i, s)', 'assume i < n', 'i′ = i + 1', 's′ = s + i′', 'assert inv(i′, s′)'];
const SMT = ['(declare-const n Int)', '(declare-const i Int)', '(assert (<= 0 n 92681))', '(assert (not (=> … …)))', '(check-sat)'];
const TREE = [
  {t: 'while', x: 350, y: 340, d: 0, p: -1},
  {t: '<', x: 170, y: 470, d: 1, p: 0}, {t: 'invariant', x: 350, y: 470, d: 1, p: 0}, {t: '+=', x: 530, y: 470, d: 1, p: 0},
  {t: 'i', x: 120, y: 600, d: 2, p: 1}, {t: 'n', x: 220, y: 600, d: 2, p: 1}, {t: 's', x: 480, y: 600, d: 2, p: 3}, {t: 'i', x: 580, y: 600, d: 2, p: 3},
];
export const F22: React.FC = () => {
  const S = useS();
  const lit = VR.map((_, i) => [S.lin('rustc', 8), S.ease('0.4s', 10), S.ease('3.0s', 10), S.ease('9.1s', 10), S.ease('9.1s', 10, 6), S.ease('15.0s', 10), S.ease('17.9s', 10)][i]);
  const n = VR.length, gap = 24, bw = (1720 - gap * (n - 1)) / n;
  const sx = (i: number) => 100 + i * (bw + gap);
  const card = S.lin('2.56s', 8) * (1 - S.ease('3.0s', 14));
  const depthAt = (d: number) => S.at('3.0s') + Math.round(d * (S.at('7.4s') - S.at('3.0s')) / 2.5);
  const press = S.ease('9.1s', 16);
  const wrap = S.ease('15.0s', S.at('17.9s') - S.at('15.0s'));
  const loopPulse = S.on('29.8s') ? 1 + 0.3 * bump(S.lin('29.8s', 14)) : 1;
  const loopLit = S.ease('29.8s', 8);
  const airK = (i: number) => i === 0 ? '11.4s' : i <= 2 ? '12.3s' : i === 5 ? '12.9s' : null;
  const intHL = S.ease('23.4s', 10);
  return (
    <>
      <Rail stages={VR} lit={lit} c={C.dv} />
      <Lb at="0.4s" x={sx(1)} y={200} w={bw} center s={26} c={C.green}>types ✓</Lb>
      <Lb at="1.7s" x={sx(1)} y={234} w={bw} center s={26} c={C.green}>borrows ✓</Lb>
      {card > 0 ? <Code x={110} y={400} w={500} s={26} lines={['while i < n', 'invariant …', '{ i += 1; s += i; }']} o={card} /> : null}
      {/* VIR: a tree */}
      <div style={{position: 'absolute', left: 90, top: 290, width: 560, height: 420, borderRadius: 18, border: `2px solid ${C.line}`, opacity: S.lin('3.0s', 10)}} />
      <Lb at="3.0s" x={110} y={300} s={28} c={C.dv} mono>VIR</Lb>
      <Svg>
        {TREE.map((nd, i) => {
          const at = depthAt(nd.d);
          if (!S.on(at)) return null;
          const p = S.sp(at);
          const par = nd.p >= 0 ? TREE[nd.p] : null;
          const isLoop = i === 0;
          const col = isLoop ? mix(C.blue, C.amber, loopLit) : nd.t === 'invariant' ? C.amber : C.blue;
          const w = nd.t.length * 18 + 40;
          return <g key={i} opacity={clamp01(p * 1.5) * lerp(1, 0.45, press * (isLoop ? 1 - loopLit : 1))}>
            {par ? <line x1={par.x} y1={par.y + 26} x2={nd.x} y2={nd.y - 26} stroke={C.dim} strokeWidth={2.5} /> : null}
            <g transform={`translate(${nd.x},${nd.y}) scale(${isLoop ? loopPulse : 0.6 + 0.4 * p})`}>
              <rect x={-w / 2} y={-26} width={w} height={52} rx={12} fill={rgba(col, isLoop ? 0.15 + 0.2 * loopLit : 0.15)} stroke={col} strokeWidth={isLoop ? 3 + 2 * loopLit : 2.5} />
              <Tx x={0} y={10} s={28} c={C.text} mono>{nd.t}</Tx>
            </g>
          </g>;
        })}
      </Svg>
      {/* AIR: a flat list */}
      {press > 0 ? <div style={{position: 'absolute', left: 690, top: 290, width: 540, height: 420, borderRadius: 18, border: `2px solid ${C.line}`, background: '#111419', opacity: press}}>
        <div style={{position: 'absolute', left: 20, top: 10, ...txt(28, 700, C.dv, true)}}>AIR</div>
        <div style={{position: 'absolute', right: 0, top: -34}}><Tag x={0} y={0} rel /></div>
        {AIR.map((l, i) => {
          const k = airK(i);
          const hl = k ? S.ease(k, 8) : 0;
          return <div key={i} style={{position: 'absolute', left: 24, top: 60 + i * 56 + (1 - press) * -30, height: 50, display: 'flex', alignItems: 'center', ...txt(30, 500, hl > 0 ? mix(C.text, C.amber, hl) : C.text, true), opacity: clamp01(press * 1.5 - i * 0.1)}}>{l}</div>;
        })}
      </div> : null}
      {/* SMT-LIB: every line wrapped in parentheses */}
      {wrap > 0 ? <div style={{position: 'absolute', left: 1270, top: 290, width: 550, height: 420, borderRadius: 18, border: `2px solid ${C.line}`, background: '#111419', opacity: clamp01(wrap * 2)}}>
        <div style={{position: 'absolute', left: 20, top: 10, ...txt(28, 700, C.dv, true)}}>SMT-LIB</div>
        <div style={{position: 'absolute', right: 0, top: -34}}><Tag x={0} y={0} rel /></div>
        {SMT.map((l, i) => {
          const p = clamp01(wrap * 5 - i);
          if (p <= 0) return null;
          const parts = l.split('Int');
          return <div key={i} style={{position: 'absolute', left: 20, top: 66 + i * 64, ...txt(26, 500, C.text, true), whiteSpace: 'pre', opacity: p, transform: `scale(${0.9 + 0.1 * p})`, transformOrigin: 'left'}}>
            {parts.length > 1 ? <>{parts[0]}<span style={{color: mix(C.text, C.dv, intHL), background: rgba(C.dv, 0.18 * intHL), borderRadius: 4}}>Int</span>{parts[1]}</> : l}
          </div>;
        })}
      </div> : null}
      <Lb at="21.7s" x={0} y={740} w={1920} center s={40} c={C.text}>one logical language</Lb>
      <Lb at="27.8s" x={1270} y={810} s={30} c={C.amber} mono>0 ≤ i ≤ 4,294,967,295</Lb>
      <Lb at="27.8s" d={4} x={1270} y={860} s={30} c={C.amber} mono>0 ≤ s ≤ 4,294,967,295</Lb>
      <Lb at="27.8s" x={1270} y={914} s={24} c={C.dim} wt={600}>range facts for each u32</Lb>
    </>
  );
};

// S5-4: the loop ring cut open into three obligations; a state drawn blind from a sack (burlap)
const SACK = 'M-110,-60 Q-130,40 -100,120 Q0,160 100,120 Q130,40 110,-60 Q60,-90 40,-110 L-40,-110 Q-60,-90 -110,-60 Z';
export const F23: React.FC = () => {
  const S = useS();
  const RX = 960, RY = 600, RR = 190;
  const cut = S.ease('5.4s', 22);
  const CARDS = [{x: 100, t: '1 · entry'}, {x: 690, t: '2 · preservation'}, {x: 1280, t: '3 · exit'}];
  const CW = 540, CH = 300, CY = 240;
  const fxA = S.at('12.4s'), fxB = S.at('13.6s');
  const fxOn = S.f >= fxA && S.f <= fxB;
  const bp = clamp01((S.f - fxA) / (fxB - fxA));
  const amt = bp < 0.5 ? bp * 2 : 1 - (bp - 0.5) * 2;
  const sack = S.ease('12.6s', 10);
  const draw = S.ease('12.9s', 14);
  const bl = S.ease('27.1s', 10);
  const SKX = 870, SKY = 790;
  const lines2 = [{t: 'assume inv ∧ i < n', k: '14.3s'}, {t: 'run the body once', k: '17.1s'}, {t: 'assert inv', k: '18.8s'}];
  return (
    <>
      {/* the loop as a ring, wrapped in its invariant band */}
      {cut < 1 ? <Svg>
        <g opacity={S.lin('1.6s', 10) * (1 - cut)} transform={`translate(${RX},${RY}) scale(${1 + 0.3 * cut})`}>
          <circle r={RR} fill="none" stroke={rgba(C.amber, 0.35)} strokeWidth={46} />
          <circle r={RR} fill="none" stroke={C.blue} strokeWidth={6} />
          <g transform={`rotate(${(S.f % 120) * 3})`}><rect x={-60} y={-RR - 30} width={120} height={60} rx={12} fill="#1d2530" stroke={C.blue} strokeWidth={3} /></g>
          <Tx x={0} y={-6} s={30} c={C.text} mono>body</Tx>
          <Tx x={0} y={RR + 76} s={32} c={C.amber} mono>i ≤ n ∧ s = tri(i)</Tx>
        </g>
        {S.on('2.6s') ? <g opacity={0.5 * S.lin('2.6s', 10) * (1 - cut)}>
          <Duplicator x={1360} y={420} s={0.8} />
          <line x1={1340} y1={660} x2={1680} y2={420} stroke={C.red} strokeWidth={6} />
        </g> : null}
      </Svg> : null}
      {S.on('2.6s') && cut < 1 ? <Illus x={1380} y={680} /> : null}
      {/* three obligation cards */}
      {cut > 0 ? CARDS.map((c, i) => {
        const a = (i * 120 - 90) * Math.PI / 180;
        const x = lerp(RX + RR * Math.cos(a) - CW / 2 * 0.3, c.x, cut), y = lerp(RY + RR * Math.sin(a), CY, cut);
        const lit = i === 1 ? S.ease('11.4s', 10) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: CW * lerp(0.3, 1, cut), height: CH * lerp(0.2, 1, cut), borderRadius: 18, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.06 + 0.1 * lit), opacity: cut, overflow: 'hidden'}}>
            {S.on('6.6s') ? <div style={{position: 'absolute', left: 24, top: 16, ...txt(34, 800, C.amber), opacity: S.lin('6.6s', 8, i * 3)}}>{c.t}</div> : null}
            {i === 0 && S.on('10.4s') ? <div style={{position: 'absolute', left: 24, top: 110, ...txt(30, 500, C.text, true), whiteSpace: 'pre', opacity: S.lin('10.4s', 8)}}>{'s = 0, i = 0  ⇒  invariant'}</div> : null}
            {i === 1 ? lines2.map((l, k) => S.on(l.k) ? <div key={k} style={{position: 'absolute', left: 24, top: 90 + k * 60, ...txt(30, 500, C.text, true), opacity: S.lin(l.k, 8)}}>{l.t}</div> : null) : null}
            {i === 2 && S.on('21.0s') ? <div style={{position: 'absolute', left: 24, top: 100, ...txt(28, 500, C.text, true), whiteSpace: 'pre', opacity: S.lin('21.0s', 8)}}>{'inv ∧ ¬(i < n)\n  ⇒  postcondition'}</div> : null}
          </div>
        );
      }) : null}
      {/* the sack an arbitrary state is drawn from */}
      {sack > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: sack}}>
          <Fx x={SKX - 150} y={SKY - 140} w={300} h={300} effects={fxOn ? [burlap({amount: clamp01(amt), size: 5, roughness: 0.7, seed: 4, color: '#2a1c12'})] : []}>
            <svg width={300} height={300}><g transform="translate(150,150)">
              <path d={SACK} fill="#a2836a" stroke="#5a4433" strokeWidth={4} />
              <path d="M-50,-100 Q0,-80 50,-100" fill="none" stroke="#5a4433" strokeWidth={6} />
            </g></svg>
          </Fx>
          <div style={{position: 'absolute', left: SKX - 150, top: SKY + 170, width: 300, textAlign: 'center', ...txt(30, 700, C.text)}}>every state</div>
        </div>
      ) : null}
      <Svg>
        {draw > 0 ? <g transform={`translate(${lerp(SKX, SKX + 260, draw)},${lerp(SKY - 120, SKY - 40, draw)}) rotate(${lerp(-60, 0, draw)})`} opacity={clamp01(draw * 2)}>
          <circle cx={-30} cy={0} r={22} fill={rgba(C.steel, 0.2 + 0.5 * bl)} stroke={mix(C.steel, C.amber, bl)} strokeWidth={4} />
          <rect x={-8} y={-10} width={150} height={20} rx={3} fill={rgba(C.steel, 0.4 + 0.4 * bl)} stroke={mix(C.steel, C.amber, bl)} strokeWidth={3} />
          {bl > 0 ? <rect x={-60} y={-36} width={220} height={72} rx={14} fill="none" stroke={C.amber} strokeWidth={3} opacity={bl} /> : null}
        </g> : null}
        {S.on('23.1s') ? <Arrow x1={1550} y1={CY + CH + 6} x2={1550} y2={CY + CH + 70} at="23.1s" color={C.amber} w={4} /> : null}
      </Svg>
      {draw > 0 ? <div style={{position: 'absolute', left: SKX + 230, top: SKY + 10, ...txt(28, 700, C.text, true), opacity: draw}}>i, s</div> : null}
      <Illus x={SKX - 150} y={SKY + 220} at="12.6s" />
      <Lb at="23.1s" x={1280} y={CY + CH + 84} s={28} c={C.amber} mono>ensures s == tri(n as nat)</Lb>
      {[{t: 'overflow check: s + i ≤ 4,294,967,295 at s += i', k: '24.5s'}, {t: 'termination: n − i decreases each pass', k: '25.8s'}].map((c, i) => (
        <In key={i} at={c.k} x={100} y={600 + i * 90} w={600} from="down">
          <div style={{...txt(25, 600, C.amber), whiteSpace: 'normal', border: `2px solid ${rgba(C.amber, 0.6)}`, borderRadius: 12, padding: '8px 14px', background: rgba(C.amber, 0.06)}}>{c.t}</div>
        </In>
      ))}
      <Lb at="30.6s" x={1180} y={900} w={680} wrap s={34} c={C.text}>one arbitrary iteration stands in for all</Lb>
    </>
  );
};

// S5-5: a function body shrinking to its face plate; the padlock's negation (callback S3-6)
const CALLER = ['fn caller(k: u32) {', '    // needs k <= 92681', '    let t = sum_to(k);', '    …', '}'];
export const F24: React.FC = () => {
  const S = useS();
  const shrink = S.ease('7.9s', S.at('9.1s') - S.at('7.9s'));
  const BX = 1040, BY = 240;
  const FPX = 1040, FPY = 300, FPW = 700, FPH = 170;
  const ob = S.ease('19.7s', 30);
  const OX = lerp(160, 1060, ob), OY = 820;
  const open = S.ease('22.2s', 10) * (1 - S.ease('29.0s', 10));
  const green = S.ease('29.0s', 10);
  const callY = lineY(240, 30, 2);
  return (
    <>
      <Code x={100} y={240} w={680} s={30} lines={CALLER} tag="illustrative · for example" o={S.lin('3.3s', 8)} />
      {shrink < 1 ? <Code x={BX} y={BY} w={760} s={30} lines={SUM_TO} border={rgba(C.blue, 0.6)} o={S.lin('3.3s', 8) * (1 - shrink)} style={{transform: `scale(${1 - 0.5 * shrink})`, transformOrigin: 'center'}} /> : null}
      <Svg>
        {/* the faint call graph: every function its own face plate */}
        {S.on('15.8s') ? <g opacity={0.3 * S.lin('15.8s', 12)}>
          {[[860, 560], [1250, 580], [1640, 560]].map(([x, y], i) => <FacePlate key={i} x={x - 90} y={y} w={180} h={64} />)}
          <line x1={860} y1={560} x2={1100} y2={FPY + FPH} stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" />
          <line x1={1640} y1={560} x2={1600} y2={FPY + FPH} stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" />
        </g> : null}
        {S.on('6.2s') ? <g opacity={S.lin('6.2s', 8) * (1 - shrink)}>
          <line x1={700} y1={callY} x2={BX - 8} y2={callY} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
          <line x1={BX - 8} y1={callY - 24} x2={BX - 8} y2={callY + 24} stroke={C.red} strokeWidth={5} />
        </g> : null}
        {shrink > 0 ? <g opacity={shrink}>
          <FacePlate x={FPX} y={FPY} w={FPW} h={FPH} />
          <Tx x={FPX + 30} y={FPY + 62} s={30} c={C.amber} mono a="start">requires n ≤ 92681</Tx>
          <Tx x={FPX + FPW - 30} y={FPY + 130} s={30} c={C.amber} mono a="end">ensures s = tri(n)</Tx>
        </g> : null}
        {S.on('11.3s') ? <Arrow x1={700} y1={callY - 10} x2={FPX - 6} y2={FPY + 52} at="11.3s" color={C.amber} w={4} bend={-30} /> : null}
        {S.on('12.8s') ? <Arrow x1={FPX - 6} y1={FPY + 122} x2={700} y2={callY + 14} at="12.8s" color={C.green} w={4} bend={-30} /> : null}
        <Machine x={1500} y={OY} c={C.green} label="Z3" ls={32} o={S.lin('19.7s', 10)} />
        {S.on('29.0s') && S.on('32.6s') ? <g opacity={S.lin('32.6s', 8) * (1 - S.ease('33.4s', 12))}>
          {Array.from({length: 32}, (_, i) => <Pin key={i} x={170 + i * 14} y={960} up={(i * 7 + 3) % 5 < 2 ? 1 : 0} w={7} h={36} />)}
        </g> : null}
      </Svg>
      <Lb at="11.3s" x={820} y={callY - 120} s={28} c={C.amber}>check</Lb>
      <Lb at="12.8s" x={820} y={callY + 66} s={28} c={C.green}>assume</Lb>
      <Lb at="18.0s" x={1040} y={660} s={34} c={C.text} out="19.7s">each function checked alone</Lb>
      <Illus x={1600} y={FPY - 40} at="7.9s" />
      {/* the obligation card */}
      {S.on('19.7s') ? (
        <div style={{position: 'absolute', left: OX, top: OY - 70, width: 300, height: 140, borderRadius: 16, border: `3px solid ${mix(C.amber, C.green, green)}`, background: rgba(green > 0.5 ? C.green : C.amber, 0.1), opacity: S.lin('19.7s', 8)}}>
          <div style={{position: 'absolute', left: 18, top: 16, ...txt(26, 600, C.text, true)}}>assumptions</div>
          <div style={{position: 'absolute', left: 18, top: 56, ...txt(26, 600, C.text, true)}}>∧ ¬goal</div>
          {S.on('30.9s') ? <div style={{position: 'absolute', left: 18, top: 98, ...txt(24, 600, C.dv, true), opacity: S.lin('30.9s', 8)}}>Int · tri(·)</div> : null}
          <svg width={80} height={100} style={{position: 'absolute', right: 6, top: 18}}><Padlock x={40} y={50} s={0.45} open={open} c={green > 0.5 ? C.green : open > 0.3 ? C.red : C.amber} /></svg>
        </div>
      ) : null}
      {S.on('25.6s') ? <In at="25.6s" x={1600} y={OY - 40} from="left"><span style={{...txt(40, 800, C.green, true)}}>unsat</span></In> : null}
      <Lb at="33.9s" x={OX} y={OY + 90} s={30} c={C.dv}>no bound</Lb>
    </>
  );
};

// S5-6: a lemma slid in like a shim to free a stuck card; a bolt thrown until you say why
const LEMMA = ['proof fn lemma_tri(n: nat)', '    ensures 2 * tri(n) == n * (n + 1)', '    decreases n', '{ if n > 0 { lemma_tri((n - 1) as nat); }', '  /* + nonlinear_arith hint */ }'];
const MINI = ['fn sum_to(n: u32) -> (s: u32)', '    requires n <= 92681', '    ensures s == tri(n as nat)', '{ …', '        s += i;', '  … }'];
export const F25: React.FC = () => {
  const S = useS();
  const RCX = 100, RCY = 480;
  const shim = S.ease('18.5s', 16);
  const green = S.ease('19.5s', 10);
  const STRIP = [{t: 'edit', k: '9.5s'}, {t: 'verify (seconds)', k: '10.2s'}, {t: 'error at a line', k: '12.0s'}, {t: 'edit', k: '13.2s'}];
  const MX = 1080, MY = 240, MS = 26;
  const strike = S.ease('25.3s', 10);
  const bolt = S.ease('36.4s', 14);
  return (
    <>
      {/* the stuck obligation */}
      {S.on('1.9s') ? (
        <div style={{position: 'absolute', left: RCX, top: RCY, width: 760, height: 100, borderRadius: 16, border: `3px solid ${mix(C.red, C.green, green)}`, background: rgba(green > 0.5 ? C.green : C.red, 0.1), opacity: S.lin('1.9s', 8), display: 'flex', alignItems: 'center', paddingLeft: 26}}>
          <span style={{...txt(30, 700, mix(C.red, C.green, green), true)}}>{green > 0.5 ? 'invariant proven' : 'error: invariant not satisfied'}</span>
          <div style={{position: 'absolute', right: 0, top: -34}}><Tag x={0} y={0} rel /></div>
          <div style={{position: 'absolute', right: -12, top: 30, width: 14, height: 40, background: '#0b0c10', border: `2px solid ${C.dim}`, borderRadius: 3}} />
        </div>
      ) : null}
      <Lb at="3.5s" x={RCX} y={RCY + 120} s={28} c={C.red} out="19.5s">nonlinear arithmetic</Lb>
      <Lb at="6.6s" x={RCX + 340} y={RCY + 120} s={28} c={C.red} out="19.5s">needs induction</Lb>
      <Svg>
        {S.on('8.3s') ? <Hand x={930} y={RCY + 60} s={1} o={S.lin('8.3s', 8)} r={-20} /> : null}
        {/* the edit loop strip, hooking back to its start */}
        {S.on('9.5s') ? <g>
          {STRIP.map((s, i) => S.on(s.k) ? <g key={i} opacity={S.lin(s.k, 8)}>
            <rect x={120 + i * 250} y={900} width={220} height={56} rx={12} fill={rgba(C.you, 0.06)} stroke={C.dim} strokeWidth={2.5} />
            {i < 3 ? <line x1={340 + i * 250} y1={928} x2={370 + i * 250} y2={928} stroke={C.dim} strokeWidth={3} /> : null}
          </g> : null)}
          {S.on('13.2s') ? <Draw d="M1050,956 Q1050,1000 600,1000 Q230,1000 230,960" p={S.ease('13.2s', 14)} c={C.dim} w={3} len={1200} /> : null}
        </g> : null}
        {/* the shim */}
        {S.on('18.5s') && green < 1 ? <rect x={lerp(RCX + 200, RCX + 760, shim)} y={lerp(RCY - 120, RCY + 30, shim)} width={lerp(500, 14, shim)} height={lerp(60, 40, shim)} rx={3} fill={rgba(C.violet, 0.6)} stroke={C.violet} strokeWidth={2} opacity={1 - green} /> : null}
      </Svg>
      {STRIP.map((s, i) => S.on(s.k) ? <div key={i} style={{position: 'absolute', left: 120 + i * 250, width: 220, top: 912, textAlign: 'center', ...txt(24, 700, C.text), opacity: S.lin(s.k, 8)}}>{s.t}</div> : null)}
      {/* the hint and the lemma */}
      <Lb at="14.9s" x={RCX} y={RCY + 180} s={26} c={C.violet} mono>assert(…) by (nonlinear_arith)</Lb>
      {S.on('15.8s') ? <Code x={RCX} y={220} w={760} s={22} lines={LEMMA} border={C.violet} o={S.lin('15.8s', 8) * (1 - 0.7 * shim)}
        ln={i => ({c: C.violet, hl: i === 3 ? S.ease('16.9s', 8) : 0, hc: C.violet})} /> : null}
      <Lb at="21.5s" x={RCX} y={RCY + 250} s={32} c={C.text}>the solver: the bookkeeping</Lb>
      <Lb at="23.3s" x={RCX} y={RCY + 300} s={32} c={C.amber}>you: the insight</Lb>
      {/* the trap */}
      {S.on('24.5s') ? <Code x={MX} y={MY} w={740} s={MS} lines={MINI} border={rgba(C.blue, 0.6)} o={S.lin('24.5s', 8)}
        ln={i => ({st: i === 1 ? strike : 0, o: i === 1 ? 1 - 0.5 * strike : 1, c: i === 1 || i === 2 ? C.amber : C.text})} /> : null}
      <Svg>
        {S.on('24.5s') ? <Trap x={MX + 400} y={lineY(MY, MS, 4) + 8} s={1.4} o={S.lin('24.5s', 8)} /> : null}
        {S.on('32.4s') ? <g opacity={0.8 * S.lin('32.4s', 8) * (1 - S.ease('34.0s', 20))}>
          <line x1={MX} y1={720} x2={MX + 700} y2={720} stroke={C.line} strokeWidth={4} />
          <line x1={MX + 560} y1={700} x2={MX + 560} y2={740} stroke={C.red} strokeWidth={3} />
          <Tx x={MX + 560} y={690} s={26} c={C.red} mono>92,682</Tx>
        </g> : null}
        {S.on('36.4s') ? <g opacity={S.lin('36.4s', 8)}>
          <FacePlate x={MX + 60} y={800} w={560} h={110} bolt={bolt}>
            <Tx x={MX + 340} y={868} s={28} c={C.text} mono>sum_to</Tx>
          </FacePlate>
        </g> : null}
      </Svg>
      {S.on('39.7s') ? <In at="39.7s" x={MX + 560} y={lineY(MY, MS, 1) - 22} from="left"><span style={{display: 'inline-block', width: 150, height: 40, border: `3px dashed ${C.amber}`, borderRadius: 8}} /></In> : null}
      <Lb at="39.7s" x={MX + 60} y={940} s={30} c={C.amber}>until you say why</Lb>
      {S.on('27.4s') ? <In at="27.4s" x={MX} y={560} from="left"><span style={{...txt(30, 700, C.red, true), border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.1), borderRadius: 12, padding: '6px 16px'}}>possible overflow: s += i</span></In> : null}
      <Lb at="29.8s" x={MX} y={630} s={30} c={C.text}>for every n</Lb>
      <Lb at="30.9s" x={MX + 240} y={630} s={30} c={C.dv}>no bound needed</Lb>
      <Illus x={MX + 640} y={920} at="36.4s" />
    </>
  );
};

// S5-7: one violet key passed between functions; Meeting Point #2
export const F26: React.FC = () => {
  const S = useS();
  const mp = S.ease('13.8s', 16);
  const fade = 1 - 0.75 * mp;
  const pass = S.ease('10.4s', 20);
  const doorR = S.ease('11.5s', 12);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: fade}}>
        <Svg>
          {/* aliased mutation refused */}
          {S.on('1.36s') ? <g opacity={S.lin('1.36s', 8)}>
            <g opacity={0.5 * (1 - S.ease('6.4s', 14))}>
              {Array.from({length: 6}, (_, i) => <line key={'h' + i} x1={120} y1={260 + i * 60} x2={760} y2={260 + i * 60} stroke={C.line} strokeWidth={2} />)}
              {Array.from({length: 11}, (_, i) => <line key={'v' + i} x1={120 + i * 64} y1={260} x2={120 + i * 64} y2={560} stroke={C.line} strokeWidth={2} />)}
            </g>
            <rect x={380} y={350} width={140} height={110} rx={14} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={3} />
            {S.on('3.2s') ? <Arrow x1={200} y1={330} x2={372} y2={385} at="3.2s" color={C.blue} w={4} /> : null}
            {S.on('3.2s') ? <Tx x={250} y={318} s={28} c={C.text} mono>&amp;mut</Tx> : null}
            {S.on('3.7s') ? <g><Arrow x1={200} y1={500} x2={340} y2={440} at="3.7s" color={C.dim} w={4} />
              <path d="M262,448 l28,28 M290,448 l-28,28" stroke={C.red} strokeWidth={5} opacity={S.lin('3.7s', 8, 8)} /></g> : null}
          </g> : null}
        </Svg>
        <Lb at="6.4s" x={120} y={590} s={32} c={C.dim} wt={600}>no heap model needed</Lb>
        <Svg>
          {S.on('9.1s') ? <g opacity={S.lin('9.1s', 10)}>
            {[1060, 1460].map((x, i) => <g key={i}>
              <rect x={x} y={300} width={300} height={240} rx={16} fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={3} />
              <Tx x={x + 150} y={350} s={28} c={C.text} mono>{i ? 'g' : 'f'}</Tx>
              <g transform={`translate(${x + 110},${400})`}>
                <rect x={0} y={0} width={80} height={110} fill="#0b0c10" stroke={C.steel} strokeWidth={2} />
                <rect x={0} y={0} width={80 * (1 - (i === 1 ? 0.85 * doorR : 0))} height={110} fill={STEEL_F} stroke={C.steel} strokeWidth={2} />
              </g>
            </g>)}
            <Key x={lerp(1110, 1510, pass)} y={lerp(560, 560, pass) + -60 * bump(pass)} len={110} cuts={[0.6, 0.2, 0.8]} c={C.violet} s={0.8} />
          </g> : null}
        </Svg>
        <Lb at="9.1s" x={1060} y={620} s={28} c={C.violet} mono>tracked <span style={{fontFamily: FONT}}>permission</span></Lb>
        <Illus x={1660} y={240} at="9.1s" />
      </div>
      <MPlate x={660} y={300} w={600} n="#2" kind="dv" k={[S.ease('15.7s', 20), S.ease('18.0s', 12), S.ease('19.0s', 14)]} o={mp}
        cap="code turns into obligations; each function checked alone" capP={S.lin('21.0s', 8)} capS={32} />
    </>
  );
};
