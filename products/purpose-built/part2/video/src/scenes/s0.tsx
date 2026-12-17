// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, rgba, useS, Svg, In} from '../kit';
import {Illus} from '../fx';
import {Lb, Draw, Device, FileIcon, txt, clamp01, lerp} from '../motifs';

type K = string | number;
// the file grid: 6 × 3 source files in the right two thirds
const FW = 150, FH = 172, GX = 660, GY = 268, DX = 190, DY = 192;
const fpos = (r: number, c: number) => [GX + c * DX, GY + r * DY];
// rings: [row, col, code line, key]
const RED: [number, number, number, string][] = [[0, 1, 2, '16.40s'], [2, 3, 4, '17.28s'], [0, 5, 1, '18.40s'], [1, 5, 3, '18.40s'], [1, 4, 5, '18.40s']];
const BLUE: [number, number, number, string][] = [[1, 0, 1, '24.40s'], [2, 1, 3, '24.40s'], [0, 3, 5, '24.40s'], [2, 3, 1, '26.56s'], [1, 5, 5, '26.56s']];
const ringXY = (r: number, c: number, l: number) => { const [x, y] = fpos(r, c); return [x + 75, y + 47 + l * 18]; };

const Slip: React.FC<{x: number; y: number; w: number; c: string; at: K; rot?: number; children: React.ReactNode}> = ({x, y, w, c, at, rot = -1.5, children}) => (
  <In at={at} x={x} y={y} w={w} from="down">
    <div style={{transform: `rotate(${rot}deg)`, background: rgba(C.text, 0.06), border: `2.5px solid ${rgba(c, 0.8)}`, borderRadius: 8, padding: '10px 22px', ...txt(32, 700, c), fontStyle: 'italic', textAlign: 'center', position: 'relative'}}>
      <div style={{position: 'absolute', left: '50%', top: -10, width: 18, height: 18, marginLeft: -9, borderRadius: 9, background: c}} />
      {children}
    </div>
  </In>
);

/** The grid of files with its rings and threads (shared by F01 and F02's opening). */
const FileGrid: React.FC<{settle?: number; threads?: number}> = ({settle, threads}) => {
  const S = useS();
  const tint = S.ease('26.56s', 14);
  const thr = threads ?? S.ease('33.20s', 22);
  return (
    <>
      {Array.from({length: 18}, (_, i) => {
        const r = Math.floor(i / 6), c = i % 6;
        const [x, y] = fpos(r, c);
        const p = settle ?? S.sp('6.48s', i * 1.6);
        if (p <= 0.001) return null;
        const both = (r === 2 && c === 3) || (r === 1 && c === 5);
        return <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 24}px)`}}><FileIcon x={x} y={y} w={FW} h={FH} seed={i} tint={C.rose} ta={both ? tint : 0} /></div>;
      })}
      <Svg>
        {thr > 0 ? (
          <g>
            {RED.map(([r, c, l], i) => { const [x, y] = ringXY(r, c, l); return <Draw key={'tr' + i} d={`M1240,236 Q${lerp(1240, x, 0.5) - 120},${lerp(236, y, 0.5) + 60} ${x},${y}`} p={thr} c={C.red} w={2.5} len={1400} o={0.85} />; })}
            {BLUE.map(([r, c, l], i) => { const [x, y] = ringXY(r, c, l); return <Draw key={'tb' + i} d={`M1240,870 Q${lerp(1240, x, 0.5) + 140},${lerp(846, y, 0.5) - 40} ${x},${y}`} p={thr} c={C.blue} w={2.5} len={1400} o={0.85} />; })}
          </g>
        ) : null}
        {RED.map(([r, c, l, k], i) => {
          const p = S.ease(k, 12, i >= 2 ? (i - 2) * 4 : 0);
          const [x, y] = ringXY(r, c, l);
          return p > 0 ? <ellipse key={'r' + i} cx={x} cy={y} rx={68} ry={15} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="440 440" strokeDashoffset={440 * (1 - p)} transform={`rotate(-3 ${x} ${y})`} /> : null;
        })}
        {BLUE.map(([r, c, l, k], i) => {
          const p = S.ease(k, 12, (i % 3) * 5);
          const [x, y] = ringXY(r, c, l);
          return p > 0 ? <ellipse key={'b' + i} cx={x} cy={y + 2} rx={62} ry={13} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="420 420" strokeDashoffset={420 * (1 - p)} transform={`rotate(3 ${x} ${y})`} /> : null;
        })}
      </Svg>
    </>
  );
};

// S0-1: errata pencilled into scattered files, red and blue rings, threads back to each slip
export const F01: React.FC = () => {
  const S = useS();
  const pic = S.ease('3.28s', 14), line = S.ease('3.84s', 18);
  const settle = S.on('8.48s') ? 1 : undefined;
  return (
    <>
      <Svg>{S.on('0.80s') ? <Device x={330} y={520} s={1.25} o={S.ease('0.80s', 14)} pic={pic} line={line} /> : null}</Svg>
      <Lb at="0.80s" x={170} y={740} w={320} s={30} c={C.dim} center wt={600}>a small device with a screen</Lb>
      <FileGrid settle={settle} />
      <Lb at="8.48s" x={130} y={790} w={400} s={30} c={C.dim} center wt={600}>behind it: its code, a pile of source files →</Lb>
      <Slip x={940} y={170} w={600} c={C.red} at="11.04s">The flash chip is changing.</Slip>
      <Slip x={900} y={850} w={680} c={C.blue} at="23.12s" rot={1.2}>Every unit needs a serial number.</Slip>
      <Illus x={1640} y={196} at="16.40s" />
      <In at="27.76s" x={130} y={930} w={760} from="left">
        <div style={{...txt(46, 800, C.text)}}>Which code do they touch?</div>
      </In>
    </>
  );
};

// S0-2: each of the four sketches drawn in one stroke; the two changes drop into one bar each
const FR = [{x: 150, k: '6.80s', t: 'context'}, {x: 570, k: '10.88s', t: 'block'}, {x: 990, k: '16.04s', t: 'organigram'}, {x: 1410, k: '19.60s', t: 'layering'}];
const FY = 190, FWD = 360, FHT = 300;
const GLYPH = [
  // a box with four short arrows leaving it, in one stroke
  'M135,110 L225,110 L225,190 L135,190 Z M180,110 L180,50 M170,62 L180,50 L190,62 M225,150 L300,150 M288,140 L300,150 L288,160 M180,190 L180,250 M170,238 L180,250 L190,238 M135,150 L60,150 M72,140 L60,150 L72,160',
  // a box inside a box, two stubs leaving the outer one
  'M80,60 L280,60 L280,240 L80,240 Z M140,110 L220,110 L220,190 L140,190 Z M280,110 L330,110 M280,190 L330,190',
  // a small tree
  'M150,50 L210,50 L210,90 L150,90 Z M180,90 L180,125 M90,125 L270,125 M90,125 L90,160 M180,125 L180,160 M270,125 L270,160 M65,160 L115,160 L115,195 L65,195 Z M155,160 L205,160 L205,195 L155,195 Z M245,160 L295,160 L295,195 L245,195 Z',
  // three stacked bars of different widths
  'M70,190 L290,190 L290,240 L70,240 Z M70,130 L210,130 L210,180 L70,180 Z M220,130 L290,130 L290,180 L220,180 Z M110,70 L290,70 L290,120 L110,120 Z',
];
export const F02: React.FC = () => {
  const S = useS();
  const off = S.ease('0.40s', 22);
  const fr = S.ease('2.16s', 16);
  const sight = S.ease('5.28s', 20);
  const title = S.ease('28.88s', 18);
  const DXC = 960, DYC = 760;
  const drop = S.ease('25.52s', 20), land = S.ease('26.48s', 14), quiet = S.ease('27.76s', 14);
  return (
    <>
      {off < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - off, transform: `translateX(${-1300 * off}px)`}}><FileGrid settle={1} threads={1} /></div> : null}
      <Svg>
        {FR.map((f, i) => {
          const sx = f.x + FWD / 2;
          const ends = [[DXC, DYC - 92], [DXC - 72, DYC], [DXC + 72, DYC], [DXC, DYC + 92]];
          const [ex, ey] = ends[i];
          const path = i === 0 ? `M${sx},${FY + FHT} L${ex},${ey}` : i === 1 ? `M${sx},${FY + FHT} Q${sx},${ey} ${ex},${ey}` : i === 2 ? `M${sx},${FY + FHT} Q${sx},${ey} ${ex},${ey}` : `M${sx},${FY + FHT} Q${sx + 60},${ey + 140} ${ex},${ey}`;
          return <g key={i} opacity={(1 - title) * fr}>
            <Draw d={path} p={sight} c={C.dim} w={2.5} dash="8 10" o={0.55} />
          </g>;
        })}
        {S.on('2.16s') && title < 1 ? <Device x={DXC} y={DYC} s={0.5} o={fr * (1 - title)} pic={1} line={1} /> : null}
      </Svg>
      {FR.map((f, i) => {
        const p = S.ease(f.k, 30);
        const hl = i === 3 ? 1 : 1 - 0.45 * quiet;
        return (
          <div key={i} style={{position: 'absolute', left: f.x, top: FY, width: FWD, height: FHT, opacity: fr * hl, transform: `translateY(${(1 - fr) * 30}px)`, borderRadius: 18, border: `3px solid ${rgba(C.dim, 0.45)}`, background: rgba(C.panel, 0.6)}}>
            <svg width={FWD} height={FHT} style={{position: 'absolute', left: 0, top: 0}}>
              <Draw d={GLYPH[i]} p={p} c={i === 3 ? C.teal : C.text} w={5} len={2600} />
              {i === 3 && drop > 0 ? (
                <g>
                  <rect x={lerp(240, 120, land)} y={lerp(-120, 82, drop)} width={lerp(60, 150, land)} height={lerp(26, 30, land)} rx={6} fill={rgba(C.red, 0.35 + 0.3 * land)} stroke={C.red} strokeWidth={3} />
                  <rect x={lerp(200, 90, land)} y={lerp(-160, 202, drop)} width={lerp(60, 180, land)} height={lerp(26, 30, land)} rx={6} fill={rgba(C.blue, 0.35 + 0.3 * land)} stroke={C.blue} strokeWidth={3} />
                </g>
              ) : null}
            </svg>
          </div>
        );
      })}
      {FR.map((f, i) => <Lb key={i} at={f.k} d={6} x={f.x} y={FY + FHT + 16} w={FWD} s={34} c={i === 3 ? C.teal : C.text} center>{f.t}</Lb>)}
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 640, width: 1920, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
          <div style={{...txt(108, 800, C.text)}}>Draw It Four Ways</div>
          <div style={{height: 8, width: 520 * title, background: C.blue, borderRadius: 4, margin: '18px auto 0'}} />
          <div style={{...txt(40, 500, C.dim), marginTop: 22, opacity: clamp01(S.ease('30.48s', 16))}}>sketch the system, then design it for change</div>
        </div>
      ) : null}
    </>
  );
};
