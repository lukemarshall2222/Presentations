// Scenes for section 3: CBMC (S3-1 … S3-8)
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Code, Door, Rail, RAILS, Plate, Trap, Machine, MPlate, NumLine, DialRing, wedge, Duplicator, Padlock, Pin, Tx, Lb, Draw, Mark, Tag, lerp, clamp01, mix, bump, txt, lineY, codeGeo, brace, STEEL_F, STEEL_D, FAM} from '../motifs';
import {DOORS, Behind, spanBox} from './s0';

const CB = RAILS.cbmc;
/** CBMC's rail with the first `done` stages lit and further stages lighting on keys. */
const CbRail: React.FC<{done: number; keys?: (string | number)[]; o?: number}> = ({done, keys = [], o = 1}) => {
  const S = useS();
  const lit = CB.map((_, i) => i < done ? 1 : keys[i - done] !== undefined ? S.ease(keys[i - done], 12) : 0);
  return <Rail stages={CB} lit={lit} c={C.mc} o={o} />;
};

/** A door leaf seen flat after it has swung fully open: hinges at its right edge. */
export const OpenLeaf: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <svg width={w + 40} height={h} style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}}>
    <rect x={0} y={0} width={w} height={h} rx={6} fill={STEEL_F} stroke={C.steel} strokeWidth={3} />
    <rect x={18} y={18} width={w - 36} height={h - 36} fill="none" stroke={rgba(C.steel, 0.4)} strokeWidth={2} />
    {[0.15, 0.85].map(t => <rect key={t} x={w - 6} y={h * t - 26} width={16} height={52} rx={4} fill={C.steel} />)}
    <rect x={w + 10} y={0} width={26} height={h} fill={C.walnut} stroke="#4f3a2c" strokeWidth={2} />
  </svg>
);

/** The way in through door 1 (or 2, 3): the three doors, the chosen one swings open and the camera pushes through. */
export const DoorPush: React.FC<{i: number; at: string; open: string; out: string; sfx?: boolean}> = ({i, at, open, out, sfx}) => {
  const S = useS();
  if (S.f > S.at(out) + 14) return null;
  const DW = 360, DH = 540, DY = 230;
  const sw = S.ease(open, 22);
  const push = S.ease(open, 30, 8);
  const d = DOORS[i];
  const cx = d.x + DW / 2, cy = DY + DH / 2;
  const fw = Math.round(DW * 0.07);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: S.lin(at, 8) * (1 - S.lin(out, 12)), transformOrigin: `${cx}px ${cy}px`, transform: `scale(${1 + 2.2 * push})`}}>
      {DOORS.map((dd, k) => (
        <Door key={k} x={dd.x} y={DY} w={DW} h={DH} kind={dd.kind} open={k === i ? 95 * sw : 0} tag={dd.f.t} tagC={dd.f.c} tagP={1} o={k === i ? 1 : 1 - clamp01(push * 3)}
          behind={<Behind i={k} w={DW - 2 * fw} h={DH - 2 * fw} rot={0} />} />
      ))}
    </div>
  );
};

// S3-1: door 1 opening; every path fanned out up to a bound line
const fanPaths = (() => {
  // a binary tree of paths from one entry, each branch running on to the bound line
  const out: {d: string; depth: number}[] = [];
  const X0 = 820, Y0 = 600, XB = 1700;
  const rec = (x: number, y: number, depth: number, spread: number) => {
    const nx = x + 190;
    if (depth === 4) { out.push({d: `M${x},${y} L${XB},${y}`, depth}); return; }
    for (const s of [-1, 1]) {
      const ny = y + s * spread;
      out.push({d: `M${x},${y} C${x + 90},${y} ${nx - 90},${ny} ${nx},${ny}`, depth});
      rec(nx, ny, depth + 1, spread / 2);
    }
  };
  rec(X0, Y0, 0, 160);
  return out;
})();
export const F08: React.FC = () => {
  const S = useS();
  const bench = S.lin('1.8s', 12);
  return (
    <>
      <DoorPush i={0} at="0.6s" open="1.0s" out="2.0s" />
      <Sequence from={S.at('1.0s')}><Audio src={staticFile('sfx/door.mp3')} volume={0.5} /></Sequence>
      {bench > 0 ? <>
        <CbRail done={0} o={S.lin('2.3s', 14)} />
        <OpenLeaf x={80} y={240} w={540} h={740} o={bench} />
        <Svg>
          <line x1={700} y1={960} x2={1820} y2={960} stroke={C.walnut} strokeWidth={14} strokeLinecap="round" opacity={bench} />
          {S.on('16.2s') ? <g opacity={S.lin('16.2s', 10)}>
            <line x1={1700} y1={280} x2={1700} y2={S.at('16.2s') ? lerp(280, 930, S.ease('16.2s', 14)) : 280} stroke={C.mc} strokeWidth={4} strokeDasharray="14 10" />
            <Tx x={1700} y={262} s={32} c={C.mc} mono>bound k</Tx>
          </g> : null}
          {S.on('17.8s') ? <circle cx={820} cy={600} r={9} fill={C.text} /> : null}
          {fanPaths.map((p, i) => <Draw key={i} d={p.d} p={S.ease(S.at('17.8s') + p.depth * Math.round((S.at('19.0s') - S.at('17.8s')) / 5), 10)} c={rgba(C.blue, 0.85)} w={3} len={1000} />)}
        </Svg>
        <Plate x={120} y={290} w={460} lines={[
          {at: '3.8s', t: 'CBMC', s: 64},
          {at: '6.4s', t: 'the C Bounded Model Checker', s: 26},
          {at: '8.2s', t: 'model checker', badge: true, c: C.mc, s: 30},
          {at: '10.6s', t: 'academic research', s: 34},
          {at: '12.2s', t: 'early 2000s', s: 34},
          {at: '15.4s', t: 'checks C', s: 34},
          {at: '21.1s', t: 'known for: industrial C', s: 34},
          {at: '23.6s', t: 'Amazon Web Services', s: 34},
        ]} at="3.6s" />
        <Illus x={1600} y={990} at="1.8s" />
      </> : null}
    </>
  );
};

// S3-2: a combination dial pointing at every number at once; a stop pin at 100
const HARNESS = ['void harness(void) {', '  unsigned n = nondet_uint();', '  __CPROVER_assume(n <= 100);', '  unsigned s = sum_to(n);', '  assert(2*s == n*(n+1));', '}'];
export const F09: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 300, CS = 32;
  const type = S.lin('3.5s', 24);
  const blue = S.ease('5.5s', 10);
  const nd = S.ease('7.5s', 10), asm = S.ease('15.5s', 10), ast = S.ease('20.3s', 10);
  const DX = 1440, DY = 590, R = 230;
  const fan = S.ease('10.7s', 26), prune = S.ease('18.5s', 20);
  const PIN = 40; // the stop pin's angle (not to scale)
  const a1 = lerp(lerp(6, 360, fan), PIN, prune);
  const b = spanBox(CX, CY, CS, 1, 15, 12);
  return (
    <>
      <CbRail done={0} keys={['0.2s']} />
      <Code x={CX} y={CY} w={840} s={CS} lines={HARNESS} border={mix(C.line, C.blue, blue)}
        ln={i => ({show: clamp01(type * 6 - i), hl: i === 2 ? asm : i === 4 ? ast : 0, c: (i === 2 && asm > 0) || (i === 4 && ast > 0) ? C.amber : C.text})} />
      {nd > 0 ? <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 8, background: rgba(C.blue, 0.22 * nd), border: `2.5px solid ${rgba(C.blue, nd)}`}} /> : null}
      <Svg>
        {S.on('7.5s') ? <g opacity={S.lin('7.5s', 12)}>
          <DialRing cx={DX} cy={DY} r={R} />
          {/* the pointer's fan: one number, then every number, then 0 to 100 */}
          <path d={wedge(DX, DY, R - 4, 0, a1)} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={3} />
          {prune > 0 ? <path d={wedge(DX, DY, R - 4, PIN, 360)} fill={rgba('#000', 0.45 * prune)} /> : null}
          <circle cx={DX} cy={DY} r={R * 0.3} fill={STEEL_F} stroke={C.steel} strokeWidth={2.5} />
          <polygon points={`${DX},${DY - R - 22} ${DX - 12},${DY - R - 46} ${DX + 12},${DY - R - 46}`} fill={C.blue} />
        </g> : null}
        {S.on('12.8s') ? <g opacity={S.lin('12.8s', 10)}>
          <Tx x={DX + 18} y={DY - R - 60} s={28} c={C.text} mono a="start">0</Tx>
          <Tx x={DX - 18} y={DY - R - 60} s={28} c={C.text} mono a="end">4,294,967,295</Tx>
        </g> : null}
        {S.on('15.5s') ? (() => {
          const a = PIN * Math.PI / 180, dr = S.ease('15.5s', 12);
          const px = DX + (R + 6) * Math.sin(a), py = DY - (R + 6) * Math.cos(a) - (1 - dr) * 60;
          return <g opacity={dr}>
            <circle cx={px} cy={py} r={15} fill="#c9a24a" stroke="#f0d79a" strokeWidth={3} />
            <Tx x={px + 30} y={py - 14} s={32} c={C.amber} mono a="start">100</Tx>
          </g>;
        })() : null}
        {S.on('23.0s') ? <g opacity={S.lin('23.0s', 10)}>
          <path d={`M${CX + 860},${lineY(CY, CS, 1) - 20} q18,0 18,18 L${CX + 878},${lineY(CY, CS, 4) + 2} q0,18 -18,18`} fill="none" stroke={C.dim} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lb at="23.0s" x={CX + 440} y={CY + 340} w={420} right s={28} c={C.dim} wt={600} it>just another statement</Lb>
      <Lb at="25.8s" x={CX} y={CY + 420} s={40} c={C.amber}>the property lives inside the code</Lb>
      <Illus x={1690} y={900} at="7.5s" />
      <Lb at="18.5s" x={DX - 230} y={DY + R + 40} w={460} center s={24} c={C.dim} wt={600}>not to scale</Lb>
    </>
  );
};

// S3-3: a flat instruction list with its jumps drawn as arcs in the gutter
const CLOOP = ['while (i < n) {', '  i = i + 1;', '  s = s + i;', '}', 'assert(2*s == n*(n+1));'];
const GOTO = [
  {t: '   ASSUME n <= 100', k: 'assume'},
  {t: '   ASSIGN s := 0;  ASSIGN i := 0', k: 'b'},
  {t: '1: IF !(i < n) GOTO 2', k: 'jump'},
  {t: '   ASSERT !overflow(+, i, 1)', k: 'ov'},
  {t: '   ASSIGN i := i + 1', k: 'b'},
  {t: '   ASSERT !overflow(+, s, i)', k: 'ov'},
  {t: '   ASSIGN s := s + i', k: 'b'},
  {t: '   GOTO 1', k: 'jump'},
  {t: '2: ASSERT 2*s == n*(n+1)', k: 'assert'},
];
export const F10: React.FC = () => {
  const S = useS();
  const LX = 800, LY = 330, LS = 30, LH = 50;
  const flat = S.ease('6.3s', 20);
  const guard = S.ease('8.1s', 10);
  const ins = S.ease('28.6s', 18);
  const settle = S.ease('31.3s', 14);
  const pulse = bump(S.lin('23.9s', 18));
  // row of each line, with the overflow lines taking space as they slide in
  let acc = 0;
  const rowY = GOTO.map(g => { const r = acc; acc += g.k === 'ov' ? ins : 1; return LY + 24 + r * LH; });
  const listH = 48 + acc * LH;
  const ifY = rowY[2] + LH / 2, endY = rowY[8] + LH / 2, gotoY = rowY[7] + LH / 2;
  return (
    <>
      <CbRail done={1} keys={['3.2s', '6.3s']} />
      <Code x={100} y={330} w={560} s={30} lines={CLOOP} tag="illustrative" o={S.lin('3.2s', 10) * (1 - 0.6 * flat)} style={{transform: `scaleY(${1 - 0.15 * flat})`}} />
      {flat > 0 ? (
        <div style={{position: 'absolute', left: LX, top: LY, width: 1020, height: listH, opacity: flat}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#111419', border: `2.5px solid ${C.line}`}} />
          <div style={{position: 'absolute', right: 0, top: -34}}><Tag x={0} y={0} rel /></div>
        </div>
      ) : null}
      {flat > 0 ? GOTO.map((g, i) => {
        if (g.k === 'ov' && ins <= 0) return null;
        const lit = (i === 2 ? S.ease('11.8s', 8) : 0) + (i === 7 ? S.ease('16.6s', 8) : 0);
        const amber = g.k === 'assume' ? S.ease('19.4s', 8) : g.k === 'assert' ? S.ease('22.5s', 8) : 0;
        const col = amber > 0 ? mix(C.text, C.amber, amber) : g.k === 'jump' ? mix(C.text, C.blue, guard) : g.k === 'ov' ? mix(C.red, C.text, settle) : C.text;
        const isBlue = g.k === 'b' || g.k === 'jump';
        const glow = (amber > 0 || isBlue) ? pulse : 0;
        return (
          <div key={i} style={{position: 'absolute', left: LX + 70, top: rowY[i], height: LH, width: 930, display: 'flex', alignItems: 'center', opacity: flat * (g.k === 'ov' ? ins : 1), transform: g.k === 'ov' ? `translateX(${(1 - ins) * 60}px)` : undefined, borderRadius: 8, background: lit > 0 ? rgba(C.blue, 0.18 * clamp01(lit)) : glow > 0 ? rgba(amber > 0 ? C.amber : C.blue, 0.14 * glow) : undefined}}>
            <span style={{...txt(LS, 500, col, true), whiteSpace: 'pre'}}>{g.t}</span>
          </div>
        );
      }) : null}
      <Svg>
        {S.on('14.3s') ? <Draw d={`M${LX + 64},${ifY} C${LX - 30},${ifY} ${LX - 30},${endY} ${LX + 64},${endY}`} p={S.ease('14.3s', 18)} c={C.blue} w={4} len={900} /> : null}
        {S.on('14.3s') && S.ease('14.3s', 18) > 0.95 ? <polygon points={`${LX + 64},${endY} ${LX + 48},${endY - 9} ${LX + 48},${endY + 9}`} fill={C.blue} /> : null}
        {S.on('16.6s') ? <Draw d={`M${LX + 64},${gotoY} C${LX + 10},${gotoY} ${LX + 10},${ifY} ${LX + 64},${ifY}`} p={S.ease('16.6s', 16)} c={C.mc} w={4} len={700} /> : null}
        {S.on('16.6s') && S.ease('16.6s', 16) > 0.95 ? <polygon points={`${LX + 64},${ifY} ${LX + 48},${ifY - 9} ${LX + 48},${ifY + 9}`} fill={C.mc} /> : null}
      </Svg>
      {S.on('26.0s') ? <In at="26.0s" x={LX + 380} y={LY - 76} from="down"><span style={{...txt(28, 700, C.red, true), border: `2px solid ${rgba(C.red, 0.7)}`, background: rgba(C.red, 0.1), borderRadius: 10, padding: '4px 14px'}}>--unsigned-overflow-check</span></In> : null}
      <Lb at="32.5s" x={100} y={720} w={600} s={36} c={C.text} wrap>one graph: <span style={{color: C.blue}}>the code</span> and <span style={{color: C.amber}}>its properties</span></Lb>
    </>
  );
};

// S3-4: the back-edge snipped; a key duplicator copying the loop body 100 times
export const F11: React.FC = () => {
  const S = useS();
  const snip = S.ease('6.6s', 16);
  const intoClamp = S.ease('7.9s', 18);
  // copies: the first two drop on "k", then the stack runs on to 100 by "do."
  const nCopies = S.on('12.3s') ? Math.round(lerp(12, 100, S.lin('12.3s', S.at('14.0s') - S.at('12.3s')))) : S.on('9.8s') ? Math.round(lerp(2, 12, S.lin('9.8s', S.at('12.3s') - S.at('9.8s')))) : S.on('9.0s') ? (S.on('9.0s', 10) ? 2 : 1) : 0;
  const cut = S.on('9.0s') ? (S.f - S.at('9.0s')) / 10 % 1 : 0;
  const shown = Math.min(nCopies, 14);
  const DUX = 760, DUY = 220;
  const stackX = 800, stackY = 540;
  const lastY = stackY + (shown - 1) * 16 + 64;
  const unw = S.ease('15.3s', 14), farPulse = bump(S.lin('20.2s', 16));
  return (
    <>
      <CbRail done={3} keys={['0.3s']} />
      <Svg>
        {/* the loop as a small control-flow graph */}
        <g opacity={S.lin('0.3s', 10) * (1 - 0.5 * intoClamp)}>
          <rect x={150} y={260} width={240} height={80} rx={14} fill={rgba(C.blue, 0.15)} stroke={C.blue} strokeWidth={3} />
          <Tx x={270} y={311} s={28} c={C.text} mono>i &lt; n ?</Tx>
          <line x1={270} y1={340} x2={270} y2={400} stroke={C.dim} strokeWidth={3} />
          {intoClamp < 1 ? <g opacity={1 - intoClamp}>
            <rect x={150} y={400} width={240} height={80} rx={14} fill={rgba(C.blue, 0.15)} stroke={C.blue} strokeWidth={3} />
            <Tx x={270} y={451} s={28} c={C.text} mono>body</Tx>
          </g> : null}
          {/* the back-edge: whole until "cuts", then its two ends fall away */}
          <path d={`M390,440 C470,440 470,300 ${lerp(390, 420, snip)},${300 + snip * 40}`} fill="none" stroke={C.mc} strokeWidth={4} opacity={1 - snip} transform={`translate(0,${snip * 60})`} />
          {snip <= 0 ? <polygon points="390,300 404,292 404,308" fill={C.mc} /> : null}
          {snip > 0 && snip < 1 ? <path d="M430,350 l26,26 M456,350 l-26,26" stroke={C.red} strokeWidth={4} opacity={1 - snip} /> : null}
        </g>
        {/* the formula: straight sides, no room for an arc */}
        {S.on('1.9s') ? <g opacity={0.6 * S.lin('1.9s', 10)}>
          <rect x={150} y={560} width={240} height={190} rx={4} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
          <Tx x={270} y={665} s={30} c={C.dim} it>formula</Tx>
        </g> : null}
        {/* the duplicator */}
        {S.on('7.9s') ? <g opacity={S.lin('7.9s', 10)}>
          <Duplicator x={DUX} y={DUY} cut={cut} />
          <rect x={lerp(150, DUX + 100, intoClamp)} y={lerp(400, DUY + 44, intoClamp)} width={lerp(240, 160, intoClamp)} height={lerp(80, 28, intoClamp)} rx={8} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
          {intoClamp > 0.9 ? <Tx x={DUX + 180} y={DUY + 66} s={22} c={C.text} mono>body</Tx> : null}
        </g> : null}
        {/* the copies, stacked like cards */}
        {Array.from({length: shown}, (_, i) => (
          <g key={i}>
            <rect x={stackX + i * 6} y={stackY + i * 16} width={280} height={64} rx={10} fill="#1d2530" stroke={C.blue} strokeWidth={2.5} />
            <Tx x={stackX + i * 6 + 140} y={stackY + i * 16 + 42} s={24} c={C.text} mono>body</Tx>
          </g>
        ))}
        {unw > 0 ? <g opacity={unw}>
          <line x1={stackX - 20} y1={lastY + 26} x2={stackX + 380} y2={lastY + 26} stroke={C.amber} strokeWidth={4 + 4 * farPulse} strokeDasharray="14 10" />
        </g> : null}
        {S.on('23.2s') ? <Arrow x1={stackX + 400} y1={lastY + 26} x2={1300} y2={lastY + 26} at="23.2s" color={C.amber} w={4} /> : null}
        {S.on('24.5s') ? <line x1={1300} y1={606} x2={1300 + 190 * S.ease('24.5s', 10, 6)} y2={606} stroke={C.red} strokeWidth={5} /> : null}
      </Svg>
      {nCopies > 0 ? <div style={{position: 'absolute', left: 1300, top: 380, ...txt(64, 700, C.text, true)}}>k = {nCopies}</div> : null}
      {nCopies > 0 && nCopies < 100 ? <div style={{position: 'absolute', left: 1300, top: 466, ...txt(26, 600, C.dim)}}>copies so far</div> : null}
      <Lb at="15.3s" x={stackX - 20} y={lastY + 40} s={28} c={C.amber} mono>assert(!(i &lt; n))</Lb>
      <Lb at="15.3s" x={stackX - 20} y={lastY + 80} s={26} c={C.amber} wt={600} it>unwinding assertion</Lb>
      <Lb at="23.2s" x={1316} y={lastY + 6} s={30} c={C.amber} wt={700}>if not, CBMC tells you</Lb>
      <Lb at="24.5s" x={1300} y={584} s={36} c={C.dim} wt={700}>invariant</Lb>
      <Lb at="26.3s" x={1300} y={680} s={40} c={C.text}>just copying</Lb>
      <Illus x={DUX + 380} y={DUY + 230} at="7.9s" />
      <Sequence from={S.at('6.6s')}><Audio src={staticFile('sfx/snip.mp3')} volume={0.5} /></Sequence>
    </>
  );
};

/** The hundred-copy stack, small (callback S3-4). */
export const MiniStack: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({length: 10}, (_, i) => <rect key={i} x={i * 4} y={i * 12} width={150} height={36} rx={6} fill="#1d2530" stroke={C.blue} strokeWidth={2} />)}
    <Tx x={95} y={196} s={Math.max(24, 24 / s)} c={C.dim} mono>k = 100</Tx>
  </g>
);

// S3-5: one name smeared along a time axis, broken into one name per moment
const SSA = ['n₀ = nondet()', 'n₀ ≤ 100', 's₀ = 0            i₀ = 0', 'g₁ = (i₀ < n₀)', 'i₁ = i₀ + 1       s₁ = s₀ + i₁', 'i₂ = g₁ ? i₁ : i₀', 's₂ = g₁ ? s₁ : s₀', '…'];
export const F12: React.FC = () => {
  const S = useS();
  const AY = 600, AX0 = 360, AX1 = 1780;
  const T = [620, 1060, 1500];
  const axis = S.ease('6.3s', 16);
  const brk = S.ease('11.9s', 14);
  const fork = S.ease('16.8s', 16);
  const fade = S.ease('25.5s', 14);
  const col = S.ease('27.8s', 16);
  const UPY = AY - 150 * fork;
  const nameKeys = ['13.2s', '14.2s', '15.1s'];
  const ty = (k: number) => k === 1 ? UPY : AY;
  return (
    <>
      <CbRail done={4} keys={['0.3s']} />
      <Svg>
        <MiniStack x={lerp(800, 60, S.ease('3.1s', 18))} y={lerp(520, 250, S.ease('3.1s', 18))} s={lerp(1.4, 0.8, S.ease('3.1s', 18))} o={S.lin('0.3s', 10) * (1 - col)} />
        <g opacity={axis * (1 - fade)}>
          <line x1={AX0} y1={AY} x2={lerp(AX0, AX1, axis)} y2={AY} stroke={C.dim} strokeWidth={4} />
          <polygon points={`${AX1 + 4},${AY} ${AX1 - 14},${AY - 9} ${AX1 - 14},${AY + 9}`} fill={C.dim} opacity={axis > 0.95 ? 1 : 0} />
          <Tx x={AX1 - 10} y={AY + 46} s={26} c={C.dim} a="end" w={600}>time</Tx>
          {/* the fork: the upper path is taken when g₁ holds */}
          {fork > 0 ? <path d={`M${T[0] + 30},${AY} C${T[0] + 160},${AY} ${T[0] + 160},${UPY} ${T[1] - 120},${UPY} L${T[1] + 120},${UPY} C${T[2] - 160},${UPY} ${T[2] - 160},${AY} ${T[2] - 30},${AY}`} fill="none" stroke={C.blue} strokeWidth={4} opacity={fork} /> : null}
          {S.on('8.0s') ? T.map((x, k) => <g key={k} opacity={S.lin('8.0s', 8, k * 4)}>
            <line x1={x} y1={ty(k) - 14} x2={x} y2={ty(k) + 14} stroke={C.text} strokeWidth={3} />
            <Tx x={x} y={ty(k) + 50} s={28} c={C.dim} mono w={500}>{`t${'₀₁₂'[k]}`}</Tx>
          </g>) : null}
        </g>
        {/* the smear: one name stretched along the axis */}
        {S.on('6.3s') && brk < 1 ? <g opacity={axis * (1 - brk)}>
          <rect x={AX0 + 60} y={AY - 96} width={(AX1 - AX0 - 160) * axis} height={56} rx={28} fill={rgba(C.blue, 0.18)} />
          <text x={0} y={0} transform={`translate(${AX0 + 60 + (AX1 - AX0 - 160) / 2},${AY - 52}) scale(${lerp(1, 14, axis)},1)`} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={700} fill={rgba(C.blue, 0.7)}>s</text>
        </g> : null}
        {/* the names, one per moment */}
        {T.map((x, k) => S.on(nameKeys[k]) ? <g key={k} opacity={S.lin(nameKeys[k], 8) * (1 - col)}>
          <Tx x={x} y={ty(k) - 40} s={56} c={C.blue} mono>{`s${'₀₁₂'[k]}`}</Tx>
        </g> : null)}
        {S.on('16.8s') ? <Tx x={(T[0] + T[1]) / 2 - 60} y={UPY - 40} s={30} c={C.text} mono o={S.lin('16.8s', 10) * (1 - fade)}>g₁ = (i₀ &lt; n₀)</Tx> : null}
      </Svg>
      {/* equations under the names */}
      {T.map((x, k) => S.on(nameKeys[k]) ? (
        <div key={k} style={{position: 'absolute', left: x - 200, width: 400, top: k === 1 ? lerp(AY + 72, UPY - 150, fork) : ty(k) + 72, textAlign: 'center', opacity: S.lin(nameKeys[k], 8, 4) * (1 - col)}}>
          <span style={{...txt(32, 500, C.text, true)}}>{k === 0 ? 's₀ = 0' : k === 1 ? 's₁ = s₀ + i₁' : S.on('22.3s') ? <span style={{color: C.amber}}>s₂ = g₁ ? s₁ : s₀</span> : 's₂ = …'}</span>
        </div>
      ) : null)}
      <Lb at="20.2s" x={T[2] - 230} y={AY + 180} w={460} center s={32} c={C.amber} mono out="27.8s">i₂ = g₁ ? i₁ : i₀</Lb>
      {col > 0 ? <Code x={460} y={270} w={1000} s={36} lines={SSA} o={col} /> : null}
    </>
  );
};

// S3-6: the claim as a shut padlock whose shackle springs open into ¬P
export const F13: React.FC = () => {
  const S = useS();
  const gath = S.ease('1.0s', 20);
  const zoom = S.ease('9.5s', 24) * (1 - S.ease('18.6s', 18));
  const open = S.ease('12.8s', 14);
  const close = S.ease('18.6s', 22);
  const BX = lerp(300, 560, close), BY = lerp(300, 430, close), BW = lerp(620, 150, close), BH = lerp(520, 150, close);
  const PX = lerp(1320, 1180, close), PY = lerp(560, 505, close), PS = lerp(1.8, 1.1, close);
  const red = open;
  return (
    <>
      <CbRail done={5} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: '1320px 560px', transform: `scale(${1 + 0.18 * zoom})`}}>
        {/* the equations gathered into one block, C */}
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 20, background: rgba(C.blue, lerp(0.06, 0.25, gath)), border: `3px solid ${rgba(C.blue, gath)}`, overflow: 'hidden'}}>
          {close < 0.6 ? SSA.map((l, i) => <div key={i} style={{position: 'absolute', left: 30, top: lerp(20 + i * 70, 40 + i * 46, gath), ...txt(28, 500, rgba(C.text, lerp(0.9, 0.45, gath)), true), whiteSpace: 'pre', opacity: (1 - close * 1.6) * (1 - 0.8 * S.ease('4.2s', 12))}}>{l}</div>) : null}
          {S.on('4.2s') ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(lerp(150, 100, close), 800, C.blue, true), opacity: S.lin('4.2s', 8), textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>C</div> : null}
        </div>
        <Svg>
          {S.on('6.2s') ? <g opacity={S.lin('6.2s', 10)}>
            <Padlock x={PX} y={PY} s={PS} open={open} c={mix(C.amber, C.red, red)} />
          </g> : null}
          {close > 0 ? <Tx x={910} y={545} s={110} c={C.text} mono o={close}>∧</Tx> : null}
        </Svg>
        {S.on('6.2s') ? <div style={{position: 'absolute', left: PX - 260, width: 520, top: PY + lerp(170, 120, close), textAlign: 'center', opacity: S.lin('6.2s', 10)}}>
          <div style={{...txt(64, 800, red > 0.5 ? C.red : C.amber, true)}}>{red > 0.5 ? '¬P' : 'P'}</div>
          {close < 1 ? <div style={{...txt(30, 500, C.dim, true), opacity: 1 - close}}>2*s == n*(n+1)</div> : null}
          {close < 1 ? <div style={{...txt(28, 600, red > 0.5 ? C.red : C.amber), marginTop: 8, opacity: (1 - close) * (S.on('14.4s') || !S.on('12.8s') ? 1 : 0)}}>{S.on('14.4s') ? '¬P: the claim fails' : 'P holds: the lock stays shut'}</div> : null}
        </div> : null}
      </div>
      {S.on('15.5s') ? <div style={{position: 'absolute', left: 920, width: 800, top: 236, textAlign: 'center', opacity: S.lin('15.5s', 10)}}>
        <span style={{...txt(40, 600, C.dim), position: 'relative'}}>is P always true?
          <span style={{position: 'absolute', left: -10, top: '52%', height: 5, width: `calc(${S.ease('16.8s', 10) * 100}% + 20px)`, background: C.red, borderRadius: 3}} />
        </span>
      </div> : null}
      <Lb at="21.1s" x={0} y={850} w={1920} center s={40} c={C.text}>find me a way to make it <span style={{color: C.red}}>false</span></Lb>
      <Illus x={1600} y={900} at="6.2s" />
    </>
  );
};

// S3-7: a number fanned into 32 pins, gates dissolving into clauses fed to the solver
const CLAUSES = ['(x₁ ∨ ¬x₂ ∨ x₉)', '(¬x₃ ∨ x₄)', '(x₂ ∨ ¬x₇)', '(¬x₁ ∨ x₅ ∨ ¬x₆)', '(x₈ ∨ ¬x₄)', '(¬x₉ ∨ x₃ ∨ x₂)', '(x₆ ∨ x₇)', '(¬x₅ ∨ ¬x₈)', '(x₄ ∨ ¬x₁ ∨ x₇)', '(¬x₂ ∨ x₆)'];
const BITS = Array.from({length: 32}, (_, i) => ((i * 7 + 3) % 5) < 2 ? 1 : 0);
const TRACE = [{t: 'n₀ = 3', v: ''}, {t: '1: IF !(i < n) GOTO 2', v: 'i = 0'}, {t: '   ASSIGN i := i + 1', v: 'i = 1'}, {t: '   ASSIGN s := s + i', v: 's = 1'}, {t: '   …', v: ''}, {t: '2: ASSERT 2*s == n*(n+1)', v: 'fails'}];
export const F14: React.FC = () => {
  const S = useS();
  const SX = 230, SY = 560;
  const PX0 = 470, PX1 = 1090, PY = 400;
  const px = (i: number) => PX0 + (i / 31) * (PX1 - PX0);
  const wires = S.ease('5.7s', 18);
  const gates = S.ease('8.1s', 14);
  const rain = S.lin('10.5s', S.at('16.0s') - S.at('10.5s'));
  const eat = S.ease('16.0s', 30);
  const dimL = S.ease('18.6s', 14);
  const MX = 1560, MY = 400;
  const blink = S.on('16.0s') && !S.on('18.6s') ? (Math.floor((S.f - S.at('16.0s')) / 8) % 2 ? 0.15 : 1) : 1;
  const cnt = S.ease('11.5s', S.at('13.9s') - S.at('11.5s'));
  return (
    <>
      <CbRail done={5} keys={['0.3s', '16.0s', '23.7s']} />
      <Svg>
        <g opacity={1 - 0.75 * dimL - 0.25 * S.ease('23.7s', 10)}>
          <Tx x={SX} y={SY + 30} s={110} c={C.blue} mono o={S.lin('1.4s', 10)}>s₁</Tx>
          {wires > 0 ? Array.from({length: 32}, (_, i) => <g key={i}>
            <path d={`M${SX + 80},${SY} C${SX + 200},${SY} ${px(i) - 40},${PY + 60} ${px(i)},${PY + 10}`} fill="none" stroke={rgba(C.steel, 0.55)} strokeWidth={1.6} strokeDasharray="600" strokeDashoffset={600 * (1 - wires)} />
            {wires > 0.8 ? <Pin x={px(i)} y={PY} up={BITS[i]} w={10} h={46} o={clamp01((wires - 0.8) * 5) * (1 - 0.6 * rain)} /> : null}
          </g>) : null}
          {wires > 0.8 ? <Tx x={(PX0 + PX1) / 2} y={PY - 80} s={26} c={C.dim} w={600}>32 wires, 32 pins</Tx> : null}
          {/* a ripple-carry adder of gates under the pins */}
          {gates > 0 && rain < 0.3 ? <g opacity={gates * (1 - rain / 0.3)}>
            <Tx x={PX0 - 40} y={PY + 120} s={40} c={C.text} mono>+</Tx>
            {Array.from({length: 8}, (_, i) => <g key={i}>
              <path d={`M${PX0 + 10 + i * 78},${PY + 90} l50,0 a24,24 0 0 1 0,48 l-50,0 Z`} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={2.5} />
              {i < 7 ? <line x1={PX0 + 84 + i * 78} y1={PY + 114} x2={PX0 + 88 + i * 78} y2={PY + 114} stroke={C.slate} strokeWidth={2} /> : null}
            </g>)}
            <Tx x={(PX0 + PX1) / 2} y={PY + 180} s={24} c={C.dim} w={600}>adder</Tx>
          </g> : null}
        </g>
        {/* the clauses falling, then swallowed */}
        {S.on('10.5s') && eat < 1 ? CLAUSES.map((c, i) => {
          const fall = (rain * 2.2 + i * 0.11) % 1;
          const x0 = PX0 + (i % 4) * 160 + 20, y0 = PY + 110 + fall * 420;
          const x = lerp(x0, MX - 30, eat), y = lerp(y0, MY - 80, eat);
          return <Tx key={i} x={x} y={y} s={lerp(26, 12, eat)} c={C.text} mono a="start" o={clamp01(rain * 6) * (1 - eat)}>{c}</Tx>;
        }) : null}
        <Machine x={MX} y={MY} c={C.green} label="SAT solver" ls={28} o={S.lin('0.3s', 10)} hopper={S.ease('16.0s', 10) * (1 - S.ease('18.6s', 10))} eye={blink} />
        {S.on('18.6s') ? <g opacity={S.lin('18.6s', 8) * (1 - S.lin('21.0s', 8))}>
          {BITS.slice(0, 16).map((b, i) => <Tx key={i} x={MX - 240 + i * 32} y={MY + 150} s={28} c={C.green} mono>{b}</Tx>)}
        </g> : null}
        {S.on('27.3s') ? <g opacity={S.lin('27.3s', 10)}>
          <Padlock x={1400} y={850} s={0.8} c={C.green} />
        </g> : null}
      </Svg>
      {S.on('11.5s') ? <div style={{position: 'absolute', left: PX0, top: 960, opacity: (1 - 0.7 * dimL - 0.3 * S.ease('23.7s', 10)) * S.lin('11.5s', 6), ...txt(32, 700, C.text, true)}}>≈ {Math.round(40000 * cnt).toLocaleString('en-US')} clauses <span style={{...txt(24, 600, C.dim), marginLeft: 10}}>for example</span></div> : null}
      <Lb at="21.0s" x={MX - 260} y={MY + 120} w={520} center s={30} c={C.green} mono>n₀ = 3   i₁ = 1   s₁ = 1</Lb>
      {/* the trace, value by value, to the failing assertion */}
      {S.on('23.7s') ? <div style={{position: 'absolute', left: 120, top: 640, width: 1000, opacity: S.lin('23.7s', 8)}}>
        <div style={{position: 'absolute', left: 0, top: -36, display: 'flex', gap: 12}}><Tag x={0} y={0} t="for example" rel /></div>
        {TRACE.map((t, i) => {
          const at = S.at('23.7s') + Math.round(i * (S.at('25.2s') - S.at('23.7s')) / 5);
          const on = S.on(at);
          const bad = i === 5 && on;
          return <div key={i} style={{position: 'absolute', left: 0, top: 6 + i * 48, display: 'flex', gap: 30, alignItems: 'center', opacity: on ? 1 : 0.35}}>
            <span style={{...txt(28, 500, bad ? C.red : C.text, true), whiteSpace: 'pre', width: 560, display: 'inline-block'}}>{t.t}</span>
            {on && t.v ? <span style={{...txt(28, 700, bad ? C.red : C.green, true)}}>{t.v}</span> : null}
          </div>;
        })}
      </div> : null}
      <Lb at="27.3s" x={1480} y={790} s={34} c={C.green}>no bug</Lb>
      <Lb at="30.3s" x={1480} y={840} s={28} c={C.dim} mono>within n ≤ 100</Lb>
      <Illus x={PX1 + 30} y={PY - 60} at="5.7s" />
      <Sequence from={S.at('16.0s')}><Audio src={staticFile('sfx/chomp.mp3')} volume={0.5} /></Sequence>
    </>
  );
};

// S3-8: the lit stretch and the far-off trap; the duplicator overheating (zigzag); Meeting Point #1
export const F15: React.FC = () => {
  const S = useS();
  const LY = 860, X0 = 120;
  const slide = S.ease('9.9s', 36);
  // px per unit: 100 inputs span 500 px, then the camera slides out to 92,682
  const ppu = Math.exp(lerp(Math.log(5), Math.log(1500 / 92682), slide));
  const X = (v: number) => X0 + v * ppu;
  const dupIn = S.ease('14.1s', 12);
  const fxA = S.at('17.9s'), fxB = S.at('19.3s');
  const fxOn = S.f >= fxA && S.f <= fxB;
  const hp = clamp01((S.f - fxA) / (fxB - fxA));
  const hot = S.ease('18.0s', 8) * (S.on('19.2s') ? 1 : 1);
  const counterRun = S.lin('16.4s', S.at('19.2s') - S.at('16.4s'));
  const stall = 731456 + Math.round(1200000 * counterRun * counterRun);
  const mpIn = S.ease('27.6s', 16);
  const clear = mpIn;
  const DUX = 360, DUY = 250;
  return (
    <>
      <Svg>
        {/* the number line (callback S0-1), zoomed in on 0 … 100 */}
        <g opacity={S.lin('lit', 10) * (1 - 0.5 * clear)}>
          <line x1={X0} y1={LY} x2={1820} y2={LY} stroke="#3a404b" strokeWidth={6} strokeLinecap="round" />
          {S.on('3.9s') ? <rect x={X0} y={LY - 12} width={Math.max(3, X(100) - X0) * S.ease('3.9s', 14)} height={24} rx={12} fill={C.green} /> : null}
          {S.on('3.9s') && slide < 0.5 ? Array.from({length: 21}, (_, i) => <circle key={i} cx={X(i * 5)} cy={LY} r={5} fill={C.bg} opacity={S.ease('3.9s', 14) * (1 - slide * 2)} />) : null}
          <line x1={X0} y1={LY - 18} x2={X0} y2={LY + 18} stroke={C.dim} strokeWidth={3} />
          <Tx x={X0} y={LY + 54} s={28} c={C.dim} mono w={500}>0</Tx>
          {slide < 0.6 ? <Tx x={X(100)} y={LY + 54} s={28} c={C.green} mono o={1 - slide / 0.6}>100</Tx> : null}
          {/* the stop pin at 100, pulled out on "Drop" */}
          {S.on('3.9s') ? <g transform={`translate(${X(100)},${LY - 30 - 80 * S.ease('14.1s', 12)})`} opacity={1 - S.ease('14.1s', 12)}><circle r={12} fill="#c9a24a" stroke="#f0d79a" strokeWidth={3} /></g> : null}
          {slide > 0.3 ? <g opacity={clamp01((slide - 0.3) * 2)}>
            <line x1={X(92682)} y1={LY - 18} x2={X(92682)} y2={LY + 18} stroke={C.red} strokeWidth={3} />
            <Tx x={X(92682)} y={LY + 54} s={30} c={C.red} mono>92,682</Tx>
          </g> : null}
          {S.on('11.0s') ? <Trap x={X(92682)} y={LY - 30} s={1.6} o={S.lin('11.0s', 10)} /> : null}
        </g>
      </Svg>
      <Lb at="6.7s" x={X0} y={LY - 110} s={32} c={C.green} out="9.9s">every input, not sampled</Lb>
      {/* the duplicator (callback S3-4), restarting with no stop pin */}
      {dupIn > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: dupIn * (1 - clear)}}>
          <Svg><Duplicator x={DUX} y={DUY} cut={(S.f % 6) / 6} hot={hot} /></Svg>
          {/* the heat shimmer: zigzag bands masked to the machine, laid over it */}
          <Fx x={DUX - 20} y={DUY - 20} w={400} h={320} effects={fxOn ? [zigzag({colors: ['#ff6b6b', '#ff9f6b', '#3a1414'], direction: 'horizontal', thickness: 6, gap: 2, angle: 12, amplitude: Math.max(0, Math.min(500, 2 + 14 * bump(hp))), wavelength: 26, offset: (S.f - fxA) * 5, maskToSourceAlpha: true})] : []} style={{opacity: fxOn ? 0.8 * Math.sqrt(bump(hp)) : 0}}>
            <svg width={400} height={320}><g transform="translate(20,20)">
              <rect x={0} y={200} width={360} height={60} rx={10} fill="#fff" />
              <rect x={30} y={40} width={300} height={36} rx={8} fill="#fff" />
              <rect x={30} y={120} width={300} height={36} rx={8} fill="#fff" />
              <rect x={160} y={76} width={40} height={44} fill="#fff" />
            </g></svg>
          </Fx>
          <div style={{position: 'absolute', left: 820, top: 300, ...txt(56, 700, S.on('19.2s') ? C.red : C.text, true)}}>k = {S.on('16.4s') ? stall.toLocaleString('en-US') : '0'}</div>
          <div style={{position: 'absolute', left: 820, top: 380, ...txt(30, 600, C.dim, true)}}>of 4,294,967,295</div>
          {S.on('19.2s') ? <div style={{position: 'absolute', left: 820, top: 440, ...txt(40, 800, C.red), opacity: S.lin('19.2s', 8)}}>can't keep up</div> : null}
          <Illus x={DUX} y={DUY + 300} at="14.1s" />
        </div>
      ) : null}
      <Lb at="20.1s" x={360} y={600} s={38} c={C.text} out="27.6s">a bounded proof is exhaustive within its bound</Lb>
      <Lb at="24.5s" x={360} y={660} s={38} c={C.mc} out="27.6s">and the bound is a choice</Lb>
      <MPlate x={660} y={230} w={600} n="#1" kind="mc" k={[S.ease('29.4s', 20)]} o={mpIn} cap="code turns into constraints; the solver hunts for a bug" capP={S.lin('31.2s', 10)} capS={32} />
    </>
  );
};
