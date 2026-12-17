// Scenes for section 9: Getting set up (S9-1, S9-2)
import React from 'react';
import {C, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Downlink, Strike, Draw, RUN, lerp, clamp01, mix, txt} from '../motifs';
import {SBox, Fly, Console} from './s8';

const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c}}>{t}</span>;

/** A toggle switch: a slot with a lever that flips up on a key. */
const Toggle: React.FC<{x: number; y: number; k: string}> = ({x, y, k}) => {
  const S = useS();
  const p = S.ease(k, 10);
  return (
    <g>
      <rect x={x} y={y} width={44} height={84} rx={22} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
      <circle cx={x + 22} cy={lerp(y + 62, y + 22, p)} r={15} fill={mix(C.slate, C.green, p)} />
    </g>
  );
};

// ---------------------------------------------------------------- S9-1: a pre-flight switch panel flipped item by item
export const F30: React.FC = () => {
  const S = useS();
  const ITEMS: [string, React.ReactNode][] = [
    ['3.20s', <>Rust 1.95.0, pinned <span style={{...txt(24, 500, C.dim, true)}}>rust-toolchain.toml</span></>],
    ['6.08s', <>vendored · builds {mo('--frozen', C.text)}, no network</>],
    ['10.24s', <span style={{...txt(24, 600, C.text, true)}}>rustup target add thumbv7em-none-eabihf</span>],
    ['11.28s', <>{mo('qemu-system-arm')} on the PATH</>],
  ];
  const n = S.on('31.04s') ? (S.f - S.at('31.04s')) / 1.2 : 0;
  const lines: {t: string; c?: string}[] = [];
  if (S.on('33.28s')) lines.push({t: 'RSK-SAFE-STATE', c: C.copper}, {t: 'control=20 sensor=9 log=5 pulse=9', c: C.text}, {t: 'echo=6 blocked_releases=9 filter=8 …', c: C.text});
  if (S.on('35.44s')) lines.push({t: 'RSK-OK', c: C.green});
  return (
    <>
      <In at="1.76s" x={100} y={190} w={800} h={700} from="left">
        <div style={{width: 800, height: 700, boxSizing: 'border-box', borderRadius: 22, background: rgba(C.slate, 0.07), border: `3px solid ${rgba(C.slate, 0.7)}`}}>
          <div style={{...txt(24, 800, C.slate), letterSpacing: 3, textTransform: 'uppercase', padding: '16px 26px'}}>pre-flight</div>
        </div>
      </In>
      {S.on('1.76s') ? (
        <Svg>
          <g opacity={S.lin('1.76s', 10)}>
            {ITEMS.map(([k], i) => <Toggle key={k} x={136} y={262 + i * 118} k={k} />)}
          </g>
          {S.on('13.28s') ? (
            <g opacity={S.lin('13.28s', 10)}>
              <rect x={136} y={734} width={44} height={84} rx={22} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
              <circle cx={158} cy={796} r={15} fill={C.slate} />
              <rect x={124} y={722} width={68} height={108} rx={14} fill={rgba(C.amber, 0.18)} stroke={C.amber} strokeWidth={3} />
              {[0, 1, 2, 3].map(j => <line key={j} x1={128} y1={736 + j * 26} x2={188} y2={756 + j * 26} stroke={rgba(C.amber, 0.7)} strokeWidth={3} />)}
            </g>
          ) : null}
        </Svg>
      ) : null}
      {ITEMS.map(([k, t], i) => <Lb key={k} at={k} x={220} y={282 + i * 118} s={28} c={C.text} wt={600}>{t}</Lb>)}
      <Lb at="13.28s" x={220} y={736} s={28} c={C.text} wt={600}>Verus · Kani · Creusot:</Lb>
      <Lb at="13.28s" x={220} y={774} s={26} c={C.dim} wt={600}>full verification job only</Lb>
      <Illus x={720} y={844} at="1.76s" />
      <In at="37.36s" x={640} y={170} from="down"><Pill c={C.amber} s={24}>decoded later</Pill></In>
      {/* the commands */}
      <In at="17.04s" x={960} y={190} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 18}}><SBox c={C.slate} mono s={28}><span style={{color: C.green}}>$ </span>cargo xtask check</SBox><span style={{...txt(28, 700, C.amber)}}>≈ 1 min</span></div></In>
      <In at="19.92s" x={960} y={270} from="left"><SBox c={C.slate} mono s={28}><span style={{color: C.green}}>$ </span>cargo xtask qemu</SBox></In>
      <In at="22.48s" x={1300} y={278} from="left"><Pill c={C.slate} s={26}>release build</Pill></In>
      {/* the emulated board and the host */}
      {S.on('24.32s') ? (
        <Svg>
          <g opacity={S.lin('24.32s', 10)}>
            <rect x={960} y={380} width={300} height={180} rx={14} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={4} />
            <rect x={1060} y={420} width={100} height={70} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
            {[0, 1, 2, 3, 4].map(k => <line key={k} x1={1068 + k * 21} y1={490} x2={1068 + k * 21} y2={502} stroke={C.slate} strokeWidth={3} />)}
            <Tx x={1110} y={465} s={24} c={C.text}>M4</Tx>
          </g>
          {S.on('25.92s') ? (
            <g opacity={S.lin('25.92s', 10)}>
              <rect x={1520} y={380} width={300} height={150} rx={14} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={3} />
              <Tx x={1670} y={465} s={30} c={C.slate}>host</Tx>
              <Draw d="M1262,455 L1518,455" p={S.ease('25.92s', 16)} c={C.slate} w={3} />
              <Tx x={1390} y={440} s={24} c={C.slate} w={600}>semihosting</Tx>
            </g>
          ) : null}
        </Svg>
      ) : null}
      <Lb at="24.32s" x={960} y={568} s={24} c={C.slate} mono wt={600}>-M mps2-an386 -cpu cortex-m4</Lb>
      <Lb at="28.80s" x={1030} y={512} s={24} c={C.dim} wt={600}>cycle counter</Lb>
      {S.on('28.80s') ? <Svg><Strike x1={1026} x2={1188} y={529} p={S.ease('29.20s', 10)} /></Svg> : null}
      {/* the downlink */}
      <Console x={960} y={610} w={860} h={380} text={RUN} n={n} s={30} o={S.lin('31.04s', 8)} lines={lines} />
    </>
  );
};

// ---------------------------------------------------------------- S9-2: a folder tree tagged by who writes each folder; the habit loop
export const F31: React.FC = () => {
  const S = useS();
  const ROWS: [string, string, React.ReactNode, string][] = [
    ['decl/', '3.92s', <>you write: the {mo('rsk::app!', C.lilac)} block only</>, C.text],
    ['system/', '6.88s', <>{mo('rsk_system!()', C.lilac)} + the safe state</>, C.text],
    ['part/', '10.08s', <>the manifest + the task bodies</>, C.text],
    ['bin/', '12.72s', <>{mo('use rsk_entry as _;')} + a short {mo('build.rs')}</>, C.text],
    ['gen/', '17.92s', <>the generator writes</>, C.lilac],
  ];
  const ry = (i: number) => 300 + i * 96;
  const seal = S.ease('19.28s', 12);
  const loop = S.ease('30.12s', 30);
  const LX = 1390, LY = 420, LR = 150;
  const NODES: [number, React.ReactNode, string][] = [
    [-90, 'change the declaration', '25.52s'],
    [30, mo('cargo xtask gen', C.lilac), '30.12s'],
    [150, <>read {mo('gen/summary.txt', C.lilac)}</>, '31.52s'],
  ];
  const BARS: [string, number][] = [['check', 80], ['gen --check', 80], ['tests', 80], ['qemu', 80]];
  const vlen = lerp(120, 560, S.ease('34.64s', 24));
  return (
    <>
      <Lb at="2.56s" x={100} y={200} s={34} c={C.text} mono wt={700}>apps/&lt;name&gt;/</Lb>
      <Svg>
        {ROWS.map(([, k], i) => S.on(k) ? (
          <g key={i} opacity={S.lin(k, 10)}>
            <path d={`M130,${i === 0 ? 250 : ry(i - 1) + 24} L130,${ry(i) + 24} L170,${ry(i) + 24}`} fill="none" stroke={i === 4 ? C.lilac : C.dim} strokeWidth={3} />
          </g>
        ) : null)}
      </Svg>
      {ROWS.map(([t, k, tag, c], i) => (
        <In key={t} at={k} x={180} y={ry(i)} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <span style={{...txt(32, 700, i === 4 ? C.lilac : C.text, true), width: 150}}>{t}</span>
            <span style={{...txt(28, 600, c)}}>{tag}</span>
          </div>
        </In>
      ))}
      {seal > 0 ? (
        <div style={{position: 'absolute', left: 160, top: ry(4) - 12, width: 560, height: 72, borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.1 * seal), opacity: seal}}>
          <div style={{position: 'absolute', right: -250, top: 16, ...txt(26, 700, C.lilac)}}>never edit by hand</div>
        </div>
      ) : null}
      <In at="21.20s" x={100} y={830} w={800} from="up">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}><span style={{...txt(30, 700, C.text, true)}}>apps/hil-stimulus/</span><span style={{...txt(28, 600, C.dim)}}>one partition, one task</span></div>
      </In>
      {/* the habit loop */}
      {S.on('25.52s') ? (
        <Svg>
          <g opacity={S.lin('25.52s', 12)}>
            <circle cx={LX} cy={LY} r={LR} fill="none" stroke={rgba(C.lilac, 0.35)} strokeWidth={4} strokeDasharray="10 8" />
            {loop > 0 ? <path d={`M${LX},${LY - LR} A${LR},${LR} 0 ${loop > 0.5 ? 1 : 0} 1 ${LX + LR * Math.sin(2 * Math.PI * loop * 0.95)},${LY - LR * Math.cos(2 * Math.PI * loop * 0.95)}`} fill="none" stroke={C.lilac} strokeWidth={5} /> : null}
            {NODES.map(([a], i) => <circle key={i} cx={LX + LR * Math.cos(a * Math.PI / 180)} cy={LY + LR * Math.sin(a * Math.PI / 180)} r={12} fill={S.on(NODES[i][2]) ? C.lilac : C.panel2} stroke={C.lilac} strokeWidth={3} />)}
          </g>
        </Svg>
      ) : null}
      <Lb at="25.52s" x={LX} w={500} center y={LY - LR - 62} s={28} c={C.text}>change the declaration</Lb>
      <Lb at="25.52s" x={LX + LR * 0.87 + 24} y={LY + LR * 0.5 - 8} s={28} c={C.text}>{NODES[1][1]}</Lb>
      <Lb at="25.52s" x={LX - LR * 0.87 - 24} w={420} right y={LY + LR * 0.5 - 8} s={28} c={C.text}>{NODES[2][1]}</Lb>
      {/* cheap checks vs the long job */}
      {BARS.map(([t], i) => (
        <In key={t} at="33.28s" d={i * 3} x={1000 + i * 196} y={780} from="up">
          <div style={{width: 160, height: 40, borderRadius: 8, background: rgba(C.green, 0.3), border: `2.5px solid ${C.green}`}} />
          <div style={{...txt(24, 600, C.text, true), marginTop: 6, width: 170, whiteSpace: 'normal', lineHeight: 1.1}}>{t}</div>
        </In>
      ))}
      <In at="33.28s" d={12} x={1000} y={900} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: vlen, height: 40, borderRadius: 8, background: rgba(C.lilac, 0.3), border: `2.5px solid ${C.lilac}`, ...txt(26, 700, C.text, true), paddingLeft: 12, boxSizing: 'border-box', lineHeight: '36px'}}>verify</div>
          <span style={{...txt(28, 700, C.amber), opacity: S.lin('34.64s', 10)}}>≈ 40 min</span>
        </div>
      </In>
    </>
  );
};
