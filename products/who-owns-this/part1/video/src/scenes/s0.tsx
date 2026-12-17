// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, useS, rgba, interpolate, CL, Svg} from '../kit';
import {monoStack} from '../palette';
import {Lab, useFade, Illus, Mo} from '../motifs';

// ------------------------------------------------------------------ F01 Three ways to give memory back
const MX = 223, MW = 110, MG = 14, MY = 170, MH = 80;
const mx = (i: number) => MX + i * (MW + MG);
const COLS = [100, 690, 1280], CW = 540, CY = 330, CH = 670;

export const F01: React.FC = () => {
  const S = useS();
  const F = useFade();
  // memory row
  const used = [1, 4, 5, 9];
  const scanA0 = S.at('11.12s'), scanA1 = S.at('12.48s'), scanB1 = S.at('14.7s'), park = S.at('15s');
  const xL = MX - 24, xR = mx(11) + MW + 24;
  let scanX = -1, scanO = 0;
  if (S.f >= scanA0 && S.f < scanA1) { scanX = interpolate(S.f, [scanA0, scanA1], [xL, xR]); scanO = 1; }
  else if (S.f >= scanA1 && S.f < scanB1) { scanX = interpolate(S.f, [scanA1, scanB1], [xL, xR]); scanO = 1; }
  else if (S.f >= scanB1) { scanX = xL; scanO = interpolate(S.f, [scanB1, park], [0, 0.85], CL); }
  const off = S.at('38.48s');
  if (S.f >= off) { const k = S.f - off; scanO *= k < 12 ? (Math.floor(k / 2) % 2 ? 0.15 : 0.9) : 0; }
  const b4x = mx(4) + MW / 2;
  const b4dim = S.f >= scanA0 ? interpolate(S.f, [scanA0 + (b4x - xL) / (xR - xL) * (scanA1 - scanA0), scanA0 + (b4x - xL) / (xR - xL) * (scanA1 - scanA0) + 8], [0, 1], CL) : 0;
  const blockCol = (i: number) => {
    if (!used.includes(i)) return 0;
    let g = S.lin('1.6s', 10, used.indexOf(i) * 3);
    if (i === 9) g *= 1 - S.lin('5.36s', 12);
    if (i === 4) g *= 1 - b4dim;
    return g;
  };
  const colO = F('6.6s');
  // middle column state
  const st1 = S.on('19.2s'), st2 = S.on('20.72s'), st3 = S.on('23.28s'), st4 = S.on('26.24s');
  const swap = S.ease('23.28s', 14) * (1 - S.ease('26.24s', 14));
  const LX = COLS[1] + 36, LY = CY + 130, LS = 66;
  const useY = LY + LS * (1 + swap), freeY = LY + LS * (2 - swap);
  const blk = !S.on('17.88s') ? 0 : st4 ? 3 : st3 ? 2 : st2 ? 1 : st1 ? 2 : 1; // 1 gold (in use), 2 slate (freed), 3 red (freed twice)
  const blkC = blk === 1 ? C.gold : blk === 2 ? C.slate : C.red;
  const BX = COLS[1] + 400, BY = LY + 40;
  // right column
  const flash = S.on('35.76s') ? (S.f - S.at('35.76s') < 16 ? (Math.floor((S.f - S.at('35.76s')) / 3) % 2 ? 0.4 : 1) : 1) : 0;
  const bar = S.sp('35.76s', 6);
  const loop = S.f >= scanA0 && S.f < park ? (S.f - scanA0) * 6 : 0;
  return (<>
    <Lab x={MX} y={118} s={26} c={C.dim} o={F('1.6s')}>memory</Lab>
    {Array.from({length: 12}, (_, i) => {
      const g = blockCol(i);
      const o = S.lin('1.6s', 14, -10 + i);
      return <div key={i} style={{position: 'absolute', left: mx(i), top: MY, width: MW, height: MH, borderRadius: 10, opacity: o,
        background: g > 0 ? rgba(C.gold, 0.15 + 0.35 * g) : rgba(C.slate, 0.12), border: `3px solid ${g > 0.5 ? C.gold : rgba(C.slate, 0.6)}`}} />;
    })}
    <Svg>
      {[1, 5, 9].map(i => {
        const o = F('1.6s') * (i === 9 ? 1 - S.lin('5.36s', 12) : 1);
        return o > 0 ? <g key={i} opacity={o}>
          <line x1={mx(i) + MW / 2} y1={MY + MH + 50} x2={mx(i) + MW / 2} y2={MY + MH + 12} stroke={C.blue} strokeWidth={4} />
          <polygon points={`${mx(i) + MW / 2},${MY + MH + 4} ${mx(i) + MW / 2 - 9},${MY + MH + 18} ${mx(i) + MW / 2 + 9},${MY + MH + 18}`} fill={C.blue} />
        </g> : null;
      })}
      {scanO > 0 ? <g opacity={scanO}>
        <line x1={scanX} y1={MY - 18} x2={scanX} y2={MY + MH + 18} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
        <rect x={scanX - 26} y={MY - 18} width={26} height={MH + 36} fill={rgba(C.slate, 0.12)} />
      </g> : null}
    </Svg>
    {/* three columns */}
    {COLS.map((x, k) => {
      const c = [C.slate, C.gold, C.green][k];
      return <div key={k} style={{position: 'absolute', left: x, top: CY, width: CW, height: CH, opacity: colO, transform: `scaleY(${0.6 + 0.4 * colO})`, transformOrigin: 'top',
        borderRadius: 22, background: rgba(c, 0.06), border: `2px solid ${rgba(c, 0.35)}`, borderTop: `6px solid ${rgba(c, 0.8)}`}} />;
    })}
    {/* left: a garbage collector */}
    <Lab x={COLS[0] + 36} y={CY + 30} s={38} c={C.text} wt={800} o={F('9.52s')}>a garbage collector</Lab>
    {S.on('9.52s') ? <svg width={200} height={200} viewBox="-100 -100 200 200" style={{position: 'absolute', left: COLS[0] + CW / 2 - 100, top: CY + 170, opacity: F('9.52s') * (S.on('38.48s') ? 1 - 0.7 * S.lin('38.48s', 12) : 1)}}>
      <g transform={`rotate(${loop})`}>
        <path d="M 0 -70 A 70 70 0 1 1 -66 24" fill="none" stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
        <polygon points="-82,14 -52,14 -70,44" fill={C.slate} transform="rotate(-14 -66 24)" />
      </g>
      <text x={0} y={12} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={30} fontWeight={700}>scan</text>
    </svg> : null}
    <Lab x={COLS[0] + 36} y={CY + 430} w={CW - 72} s={32} c={C.slate} wt={700} o={F('15s')}>extra work while the program runs</Lab>
    {/* middle: by hand */}
    <Lab x={COLS[1] + 36} y={CY + 30} s={38} c={C.text} wt={800} o={F('17.88s')}>by hand</Lab>
    {S.on('17.88s') ? <Illus x={COLS[1] + CW - 210} y={CY + 38} t="sketch, not Rust" /> : null}
    <Lab x={LX} y={LY} s={34} mono c={C.gold} o={F('17.88s')}>p = alloc(64)</Lab>
    <Lab x={LX} y={useY} s={34} mono c={C.text} o={F('19.2s')}>…use p…</Lab>
    {S.on('19.2s') ? <div style={{position: 'absolute', left: LX, top: freeY, opacity: F('19.2s'), fontFamily: monoStack(MONO), fontSize: 34, color: C.gold, whiteSpace: 'pre'}}>
      free(p)
      {st2 && !st3 ? <div style={{position: 'absolute', left: -6, top: 22, height: 4, width: 150 * S.ease('20.72s', 10), background: C.red, borderRadius: 2}} /> : null}
    </div> : null}
    <Lab x={LX} y={LY + LS * 3} s={34} mono c={C.red} wt={700} o={F('26.24s')}>free(p)</Lab>
    {blk ? <div style={{position: 'absolute', left: BX, top: BY, width: 96, height: 96, borderRadius: 12, opacity: F('17.88s'),
      background: rgba(blkC, blk === 3 ? 0.12 : 0.28), border: `4px solid ${blkC}`, boxShadow: blk === 1 && st2 && !st3 ? `0 0 26px ${rgba(C.gold, 0.6)}` : undefined}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 24, color: C.dim}}>64 B</div>
    </div> : null}
    {st3 && !st4 ? <Svg>
      <path d={`M ${LX + 210} ${useY + 22} C ${BX - 40} ${useY + 22}, ${BX - 50} ${BY + 48}, ${BX - 6} ${BY + 48}`} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={S.ease('23.28s', 12, 8)} />
    </Svg> : null}
    <Lab x={LX} y={CY + 450} s={32} c={C.gold} wt={700} o={F('20.72s')}>forget ⇒ leak</Lab>
    <Lab x={LX} y={CY + 510} s={32} c={C.slate} wt={700} o={F('23.28s')}>too early ⇒ still in use</Lab>
    <Lab x={LX} y={CY + 570} s={32} c={C.red} wt={700} o={F('26.24s')}>twice ⇒ double free</Lab>
    {/* right: rules the compiler checks */}
    <Lab x={COLS[2] + 36} y={CY + 30} w={CW - 72} s={38} c={C.text} wt={800} o={F('30s')}>rules the compiler checks</Lab>
    {[0, 1, 2].map(i => {
      const o = S.lin('32.48s', 10, i * 4);
      const red = i === 1 ? flash : 0;
      return o > 0 ? <div key={i} style={{position: 'absolute', left: COLS[2] + 36, top: CY + 190 + i * 74, width: CW - 72, height: 40, opacity: o, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: red ? C.red : C.green, width: 24}}>{i + 1}</div>
        <div style={{flex: 1, height: 14, borderRadius: 7, background: red ? rgba(C.red, 0.3 + 0.5 * red) : rgba(C.green, 0.25)}} />
      </div> : null;
    })}
    {S.on('35.76s') ? <div style={{position: 'absolute', left: COLS[2] + 20, top: CY + 230 + interpolate(bar, [0, 1], [-60, 0]), width: CW - 40, height: 84, opacity: Math.min(1, bar * 1.5), borderRadius: 14,
      background: '#3a2228', border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.red, transform: 'rotate(-3deg)'}}>no build</div> : null}
    <Lab x={COLS[2] + 36} y={CY + 450} w={CW - 72} s={32} c={C.green} wt={700} o={F('38.48s')}>nothing extra at run time</Lab>
  </>);
};

// ------------------------------------------------------------------ F02 Title and road map
const STOPS: {t: React.ReactNode; c: string; at: string}[] = [
  {t: '1 · stack and heap', c: C.gold, at: '10.56s'},
  {t: '2 · three rules', c: C.green, at: '12.88s'},
  {t: '3 · move', c: C.violet, at: '18.48s'},
  {t: <>4 · clone and <span style={{fontFamily: monoStack(MONO)}}>Copy</span></>, c: C.teal, at: '19.92s'},
  {t: '5 · functions', c: C.blue, at: '25.28s'},
];
export const F02: React.FC = () => {
  const S = useS();
  const F = useFade();
  const TY = 660, TH = 130, TEND = 1868;
  const un = S.ease('8.16s', 50);
  const X = interpolate(un, [0, 1], [0, TEND]);
  const torn = S.on('25.28s', 10);
  const fall = S.ease('25.28s', 18, 10);
  const zig = Array.from({length: 7}, (_, i) => `${TEND + (i % 2 ? 0 : 16)},${TY + (i * TH) / 6}`).join(' ');
  const t = S.sp('0.8s');
  return (<>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 280, textAlign: 'center', opacity: Math.min(1, t * 1.5), transform: `translateY(${(1 - t) * 30}px)`,
      fontFamily: FONT, fontSize: 116, fontWeight: 800, color: C.text, letterSpacing: -1}}>One Owner at a Time</div>
    <Lab x={0} y={448} w={1920} center s={42} c={C.dim} wt={500} o={F('6.56s')}>how Rust manages memory with no garbage collector</Lab>
    {un > 0 ? <Svg>
      <defs>
        <linearGradient id="tape" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={rgba(C.gold, 0.26)} /><stop offset="0.45" stopColor={rgba(C.gold, 0.16)} /><stop offset="1" stopColor={rgba(C.gold, 0.22)} />
        </linearGradient>
      </defs>
      {torn ? <polygon points={`0,${TY} ${TEND},${TY} ${zig} 0,${TY + TH}`} fill="url(#tape)" />
        : <rect x={0} y={TY} width={X} height={TH} fill="url(#tape)" />}
      <line x1={0} y1={TY} x2={torn ? TEND : X} y2={TY} stroke={rgba(C.gold, 0.6)} strokeWidth={2} />
      <line x1={0} y1={TY + TH} x2={torn ? TEND : X} y2={TY + TH} stroke={rgba(C.gold, 0.6)} strokeWidth={2} />
      {fall < 1 ? <g opacity={1 - fall} transform={`translate(${X + 10 + fall * 60},${TY + TH / 2 + fall * 260}) rotate(${fall * 50})`}>
        <circle r={78} fill={rgba(C.gold, 0.18)} stroke={rgba(C.gold, 0.7)} strokeWidth={3} />
        <circle r={60} fill="none" stroke={rgba(C.gold, 0.35)} strokeWidth={2} />
        <circle r={36} fill={C.bg} stroke={C.slate} strokeWidth={4} />
      </g> : null}
    </Svg> : null}
    <div style={{position: 'absolute', left: 54, top: TY, height: TH, display: 'flex', alignItems: 'center', gap: 62}}>
      {STOPS.map((s, i) => {
        const p = S.on(s.at) ? S.lin(s.at, 14) : 0;
        return <div key={i} style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, color: s.c, whiteSpace: 'nowrap', transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)`,
          clipPath: `inset(-20px ${100 - p * 100}% -20px -10px)`, opacity: p > 0 ? 1 : 0}}>{s.t}</div>;
      })}
    </div>
    {S.on('8.16s') ? <Illus x={54} y={TY + TH + 30} at="8.16s" /> : null}
  </>);
};
void Mo;
