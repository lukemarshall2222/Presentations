// Chapter 5, first half: drivers on the prover side, detection, configuration.
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, MONO, In, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, W, B, Lb, M, Term, CC, Cmd, Mini, CHARMS, Tx, useBump, lerp, clamp01, mix, DRV, OCA, WML, PAPER, INK, type K} from './_shared';
import {TPTP, SMT_FILES} from '../model';
const RC = CHARMS[4].c;

// ================================================================ S0501 A radio dial
const ST = [['z3_4_12.drv', 230], ['cvc5.drv', 460], ['alt_ergo.drv', 670], ['vampire.drv', 890], ['coq.drv', 1100]] as [string, number][];
export const S0501: React.FC = () => {
  const S = useS();
  const at = (i: number) => ST[i][1];
  let nx = 150;
  nx = lerp(nx, at(0), S.ease('smt', 24)); nx = lerp(nx, at(3), S.ease('tptp', 26)); nx = lerp(nx, at(4), S.ease('pa', 22));
  const sel = S.on('pa', 14) ? 4 : S.on('tptp', 16) ? 3 : S.on('smt', 14) ? 0 : -1;
  const line: Record<number, [string, string]> = {0: ['SMT-LIB', '(assert (not (<= sum (* n max))))'], 3: ['TPTP', 'fof(goal, conjecture, …)'], 4: ['a proof assistant', 'Theorem G : …']};
  const kinds: [string, string, string][] = [['k1', '.drv', 'a full driver, linked to a prover in why3.conf'], ['k2', '.gen', 'a shared piece, imported by other drivers'], ['k3', '.aux', 'generated when Why3 is built']];
  return (
    <>
      <H color={RC}>One translator per prover</H>
      <Mini i={4} />
      <Svg>
        <g opacity={S.lin(0, 14)}>
          <path d="M1120,270 L1250,200" stroke="#9aa6cc" strokeWidth={8} strokeLinecap="round" />
          <rect x={100} y={258} width={1160} height={480} rx={44} fill="#5b3d24" stroke="#8f6a41" strokeWidth={8} />
          <rect x={136} y={292} width={1088} height={150} rx={18} fill="#f3e3bd" stroke="#3a220e" strokeWidth={5} />
          {Array.from({length: 49}, (_, i) => <line key={i} x1={160 + i * 21.5} x2={160 + i * 21.5} y1={304} y2={i % 4 ? 318 : 330} stroke="#7a5a30" strokeWidth={3} />)}
          {ST.map(([n, x], i) => <Tx key={n} x={x} y={400} s={26} mono c={sel === i ? '#9c2a1a' : '#4a3a1c'} wt={800}>{n}</Tx>)}
          <line x1={nx} x2={nx} y1={298} y2={436} stroke={C.red} strokeWidth={6} />
          <rect x={136} y={470} width={820} height={230} rx={18} fill="#2a1a0c" stroke="#3a220e" strokeWidth={5} />
          {Array.from({length: 13}, (_, i) => <line key={i} x1={150} x2={942} y1={486 + i * 17} y2={486 + i * 17} stroke="#4a3119" strokeWidth={5} />)}
          {[1035, 1155].map((x, i) => <g key={x} transform={`rotate(${nx * (i ? 0.7 : 0.4)} ${x} 585)`}><circle cx={x} cy={585} r={48} fill="#d8c48c" stroke="#3a220e" strokeWidth={5} /><line x1={x} y1={585} x2={x} y2={546} stroke="#3a220e" strokeWidth={6} /></g>)}
        </g>
      </Svg>
      {sel >= 0 ? <B x={156} y={505} w={780} h={160} style={{borderRadius: 14, background: 'rgba(8,12,26,0.9)', textAlign: 'center', paddingTop: 18}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.gold}}>{line[sel][0]}</div><div style={{fontFamily: MONO, fontSize: 33, color: C.text, marginTop: 14}}>{line[sel][1]}</div></B> : null}
      <Term at="drv" x={1310} y={430} w={520} word="prover driver" s={30} c={RC}>a driver that tells Why3 how to work with one prover, and how to print goals for it</Term>
      {kinds.map(([k, ext, d], i) => (
        <In key={k} at={k} x={100 + i * 580} y={778} w={556} from="down">
          <div style={{height: 160, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${[DRV, C.teal, C.slate][i]}`, background: C.panel, padding: '16px 24px', color: C.text}}>
            <div style={{fontFamily: MONO, fontSize: 42, fontWeight: 800, color: [DRV, C.teal, C.slate][i], lineHeight: 1.15}}>{ext}</div><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, lineHeight: 1.25, marginTop: 6}}>{d}</div>
          </div>
        </In>
      ))}
      <Lb at="three" x={1310} y={690} s={32} wt={800} c={C.text}>three kinds of driver file</Lb>
      <Illus x={1660} y={966} />
    </>
  );
};

// ================================================================ S0502 Water towers piping to houses
const GEN = '#4aa3e0', HSE = DRV, AUXC = '#8fd0c4';
const Tower: React.FC<{x: number; y: number; t: string; fill?: number; s?: number; k?: number; tank?: boolean}> = ({x, y, t, fill = 1, s = 26, k = 1, tank}) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    {tank ? null : <path d="M-44,40 L-60,120 M44,40 L60,120 M-52,80 H52" stroke="#8792b8" strokeWidth={7} />}
    <rect x={-66} y={-50} width={132} height={94} rx={14} fill="#16204a" stroke="#9aa6cc" strokeWidth={5} /><rect x={-61} y={lerp(39, -34, fill)} width={122} height={lerp(0, 73, fill)} rx={8} fill={tank ? AUXC : GEN} opacity={0.85} />
    {tank ? null : <path d="M-74,-48 L0,-84 L74,-48 Z" fill="#55618c" stroke="#9aa6cc" strokeWidth={4} />}
    <Tx x={0} y={tank ? 80 : -100} s={s / k} mono c={tank ? AUXC : '#9fd2ff'} wt={700}>{t}</Tx>
  </g>
);
const House: React.FC<{x: number; y: number; t: string; s?: number; k?: number; o?: number; c?: string}> = ({x, y, t, s = 26, k = 1, o = 1, c = HSE}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <rect x={-42} y={0} width={84} height={62} fill="#2d2538" stroke={c} strokeWidth={4} /><path d="M-56,2 L0,-44 L56,2 Z" fill={c} stroke="#1a1526" strokeWidth={4} strokeLinejoin="round" /><rect x={-13} y={26} width={26} height={36} fill={c} />
    <Tx x={0} y={62 + 36 / k} s={s / k} mono c={C.text} wt={600}>{t}</Tx>
  </g>
);
const Pipe: React.FC<{a: [number, number]; b: [number, number]; p: number; c?: string; w?: number; o?: number}> = ({a, b, p, c = GEN, w = 7, o = 1}) => {
  const my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.25;
  return p <= 0 ? null : <path d={`M${a[0]},${a[1]} C${a[0]},${my} ${b[0]},${my} ${b[0]},${b[1]}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} opacity={o} />;
};
// the SMT web, simplified: towers and houses read off the source's graph, with only arrows that are clear there
const TW: Record<string, [number, number]> = {'smt-libv2.gen': [230, 400], 'smt-libv2-bv.gen': [520, 480], 'smt-libv2-floats.gen': [820, 400], 'smtlib-strings.gen': [1110, 480], 'common-transformations.gen': [1420, 400], 'no-bv.gen': [1730, 480]};
const HS: [string, number, string[]][] = [
  ['yices-smt2', 150, ['smt-libv2.gen']], ['verit', 345, ['smt-libv2.gen']], ['alt_ergo_smt', 545, ['smt-libv2.gen', 'smt-libv2-floats.gen']],
  ['colibri2', 760, ['smt-libv2-bv.gen', 'smt-libv2-floats.gen', 'common-transformations.gen']],
  ['cvc5', 960, ['smt-libv2.gen', 'smt-libv2-bv.gen', 'smt-libv2-floats.gen', 'common-transformations.gen']],
  ['z3_4_12', 1220, ['smt-libv2.gen', 'smt-libv2-bv.gen', 'smt-libv2-floats.gen', 'smtlib-strings.gen', 'common-transformations.gen']],
  ['z3_432', 1500, ['no-bv.gen']], ['alt_ergo', 1720, ['common-transformations.gen', 'no-bv.gen']],
];
export const S0502: React.FC = () => {
  const S = useS();
  const oA = S.lin('tptp', 10, -20) * (1 - S.lin('same', 12, -70)), oB = S.lin('same', 12, -60) * (1 - S.lin('web', 12)), oC = S.lin('web', 14, 6);
  const fillA = S.ease('tptp', 26), pA = S.ease('tptp', 40, 16);
  const zoom = lerp(1.14, 1, S.ease('web', 50, 6)), pC = S.ease('web', 70, 10), an = S.ease('annex', 24);
  const sys = [['coq', 'Coq (now Rocq)'], ['isabelle', 'Isabelle'], ['pvs', 'PVS']];
  return (
    <>
      <H color={RC} sub="an import is a pipe: from the shared file (a tower) to the file that imports it (a house)">How drivers share</H>
      <Svg>
        {oA > 0 ? (
          <g opacity={oA}>
            {TPTP.map((t, i) => <Pipe key={t} a={[960, 590]} b={[230 + i * 292, 780]} p={pA} />)}
            <Tower x={960} y={470} t="tptp.gen" fill={fillA} s={34} />
            {TPTP.map((t, i) => <House key={t} x={230 + i * 292} y={818} t={t} s={28} c={pA > 0.9 ? HSE : '#6b7396'} />)}
          </g>
        ) : null}
        {oB > 0 ? (
          <g opacity={oB}>
            {sys.map(([n, name], i) => {
              const cx = 330 + i * 630, q = S.ease('common', 30, i * 6), a = S.ease('aux', 30, i * 6);
              return (
                <g key={n}>
                  <Pipe a={[cx - 170, 480]} b={[cx + 60, 600]} p={a} c={AUXC} />
                  <Pipe a={[cx + 60, 700]} b={[cx - 130, 800]} p={q} /><Pipe a={[cx + 60, 700]} b={[cx + 150, 846]} p={q} />
                  <Tx x={cx} y={300} s={34} c={C.text} wt={800}>{name}</Tx>
                  <Tower x={cx - 170} y={390} t={''} fill={a} tank k={0.9} /><Tx x={cx - 85} y={372} s={25} mono a="start" c={AUXC}>{`${n}-`}</Tx><Tx x={cx - 85} y={404} s={25} mono a="start" c={AUXC}>realizations.aux</Tx>
                  <g opacity={S.lin('aux', 12, 12)}><circle cx={cx - 170} cy={474} r={17} fill="#9aa6cc" /><path d={`M${cx - 182},474 h24 M${cx - 170},462 v24`} stroke="#16204a" strokeWidth={5} /><Tx x={cx - 268} y={558} s={24} c={C.dim} a="start" it wt={600}>generated at</Tx><Tx x={cx - 268} y={586} s={24} c={C.dim} a="start" it wt={600}>build time</Tx></g>
                  <Tower x={cx + 60} y={636} t="" fill={q} k={0.72} /><Tx x={cx + 120} y={610} s={25} mono a="start" c="#9fd2ff">{`${n}-`}</Tx><Tx x={cx + 120} y={642} s={25} mono a="start" c="#9fd2ff">common.gen</Tx>
                  <House x={cx - 130} y={834} t={`${n}.drv`} s={25} k={0.8} /><House x={cx + 150} y={880} t={`${n}-realize.drv`} s={25} k={0.8} />
                </g>
              );
            })}
          </g>
        ) : null}
        {oC > 0 ? (
          <g opacity={oC} transform={`translate(960,620) scale(${zoom}) translate(-960,-620)`}>
            {HS.flatMap(([h, x, imps], i) => imps.map((g, j) => <Pipe key={h + g} a={[TW[g][0] + (i - 4) * 9, TW[g][1] + 84]} b={[x + (j - (imps.length - 1) / 2) * 17, 742]} p={clamp01(pC * 1.5 - i * 0.06)} w={4.5} o={0.75} c={['#4aa3e0', '#6fc6b2', '#8e9bf0', '#d1a04f', '#c07fd0', '#e07b6a'][Object.keys(TW).indexOf(g)]} />))}
            {Object.entries(TW).map(([t, [x, y]]) => <Tower key={t} x={x} y={y} t={t} k={0.68} s={25} />)}
            {HS.map(([h, x], i) => <House key={h} x={x} y={i % 2 && false ? 800 : 776} t={h} k={0.72} s={25} />)}
            <g opacity={clamp01(an * 2)}>
              {([['cvc5', 960, 'cvc5_counterexample'], ['z3_4_12', 1220, 'z3_4_12_counterexample']] as [string, number, string][]).map(([m, x, t], i) => (
                <g key={t}><path d={`M${x + 32},806 H${x + 78} V${900}`} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="200 200" strokeDashoffset={200 * (1 - an)} /><House x={x + 78} y={918} t="" k={0.5} s={24} c={C.gold} /><Tx x={i ? x + 118 : x + 38} y={942} s={25} mono a={i ? 'start' : 'end'} c={C.gold}>{t}</Tx></g>
              ))}
            </g>
          </g>
        ) : null}
      </Svg>
      <Lb at="web" d={40} x={100} y={982} s={28} c={C.slate}>the SMT graph alone has <span style={{color: C.text, fontWeight: 800}}>{SMT_FILES}</span> driver files</Lb>
      <Illus x={1290} y={986} t="redrawn and simplified" />
    </>
  );
};

// ================================================================ S0503 A field guide
const ENT = [['Alt-Ergo', 'alt-ergo', true], ['cvc5', 'cvc5', false], ['Z3', 'z3', true], ['E', 'eprover', false], ['Vampire', 'vampire', false], ['Coq', 'coqtop', true]] as [string, string, boolean][];
export const S0503: React.FC = () => {
  const S = useS();
  const turn = S.ease('config', 40, 24);
  const entry = (i: number, x: number, y: number) => (
    <g key={i} transform={`translate(${x},${y})`}>
      <path d="M0,8 h74 l20,20 v86 h-94 Z" fill="#3a3f55" /><path d="M16,52 l22,14 l-22,14 M46,82 h28" fill="none" stroke={PAPER} strokeWidth={6} strokeLinecap="round" />
      <Tx x={124} y={40} s={36} c={INK} a="start" wt={800}>{ENT[i][0]}</Tx><Tx x={124} y={78} s={25} c="#5d5230" a="start" wt={600} it>how to recognise it:</Tx><Tx x={124} y={110} s={25} mono c="#5d5230" a="start" wt={600}>{`runs as ${ENT[i][1]}`}</Tx>
      {ENT[i][2] ? <path d="M470,40 l16,20 l32,-44" fill="none" stroke="#2c8a54" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100 100" strokeDashoffset={100 * (1 - S.ease('config', 14, i < 3 ? 12 + i * 8 : 62 + i * 4))} /> : null}
    </g>
  );
  const flip = turn * 180;
  const page = (x: number, dark: string) => <rect x={x} y={290} width={590} height={560} fill={PAPER} stroke={dark} strokeWidth={4} />;
  return (
    <>
      <H color={RC}>Recognising provers</H>
      <Cmd at="config" x={100} y={226} s={27} text="why3 config" />
      <Svg>
        <g opacity={S.lin(0, 14)}>
          <rect x={352} y={272} width={1236} height={604} rx={16} fill="#2d6b4c" stroke="#17402c" strokeWidth={6} />
          {page(380, '#cbbd94')}{page(970, '#cbbd94')}
          <Tx x={675} y={330} s={24} c="#8b7c50" it wt={600}>provers, and how to tell them apart</Tx>
          {[0, 1, 2].map(i => entry(i, 420, 352 + i * 162))}
          {turn > 0.5 || S.on('config', 60) ? [3, 4, 5].map(i => entry(i, 1010, 352 + (i - 3) * 162)) : <Tx x={1265} y={590} s={30} c="#8b7c50" it wt={600}>(next page)</Tx>}
        </g>
        {turn > 0 && turn < 1 ? <g transform={`translate(970,0) scale(${Math.cos(flip * Math.PI / 180)},1)`}><rect x={0} y={284} width={590} height={566} fill={turn < 0.5 ? '#f7f0dd' : '#e6dab8'} stroke="#cbbd94" strokeWidth={4} /></g> : null}
        {/* the cover, shown closed beside the book */}
        {S.on('cover') ? (
          <g opacity={S.lin('cover', 10)} transform={`translate(${1280 - 960 * 0.72},${205 - 550 * 0.56 - (1 - S.ease('cover', 18)) * 40}) scale(0.72,0.56)`}>
            <rect x={560} y={430} width={800} height={240} rx={14} fill="#2d6b4c" stroke="#e6c069" strokeWidth={7} /><rect x={584} y={454} width={752} height={192} rx={8} fill="none" stroke="#e6c069" strokeWidth={3} />
            </g>
        ) : null}
        {S.on('cover') ? (
          <g opacity={S.lin('cover', 10)} transform={`translate(0,${-(1 - S.ease('cover', 18)) * 40})`}>
            <Tx x={1280} y={195} s={26} c="#e6c069" wt={800}>A field guide to provers</Tx><Tx x={1280} y={236} s={30} mono c="#fff" wt={800}>provers-detection-data.conf</Tx>
          </g>
        ) : null}
        <g opacity={S.lin(0, 14)}><rect x={200} y={882} width={1520} height={22} rx={6} fill="#8f6a41" /><path d="M300,904 v40 M1620,904 v40" stroke="#6b4a2b" strokeWidth={16} /></g>
      </Svg>
      <In at="inst" x={620} y={916} w={680} from="up"><div style={{background: PAPER, color: INK, borderRadius: 8, border: '3px solid #b99a5c', fontFamily: FONT, fontWeight: 800, fontSize: 32, textAlign: 'center', padding: '10px 0'}}>Why3's installed data directory</div></In>
      <Illus x={1660} y={966} />
    </>
  );
};

// ================================================================ S0504 A rotary card drum
export const S0504: React.FC = () => {
  const S = useS();
  const R = 240, DW = Math.round(2 * Math.PI * R), DH = 250, FWd = DW / 4, LX = 90, LY = 420;
  // index of the card facing front: forward one per clause, then the replay from card 1, stopping at card 3
  const t = S.f - S.at('first');
  let pos = S.ease('c2', 22) + S.ease('c3', 22);
  if (t > 0) pos = interpolate(t, [0, 16, 30, 42, 56, 68], [2, 0, 0, 1, 1, 2], CL);
  const run = S.on('first'), green = run && t > 70;
  const faces: [string, string, string][] = [
    ['1', 'why3 --config <file>', run && t > 14 ? 'no option given' : 'the command line'],
    ['2', 'WHY3CONFIG', run && t > 14 ? 'not set' : 'environment variable'],
    ['3', '$HOME/.why3.conf', green ? 'found: used' : 'your home directory'],
    ['4', 'built-in defaults', 'if no file exists'],
  ];
  // card i sits at strip position (i + 1.5 cards) so that rotation = 90 * pos brings it to the front
  const rot = 90 * pos;
  const rows: [K, string, React.ReactNode, React.ReactNode][] = [
    ['c1', '1', <M>why3 --config &lt;file&gt;</M>, null],
    ['c2', '2', <M>WHY3CONFIG</M>, 'an environment variable naming a file'],
    ['c3', '3', <M>$HOME/.why3.conf</M>, <>Windows: <M>%USERPROFILE%\.why3.conf</M></>],
    ['c4', '4', 'built-in defaults', null],
  ];
  return (
    <>
      <H color={RC}>Where the configuration comes from</H>
      <Term at={0} d={8} x={100} y={226} word="why3.conf" c={DRV} s={28}>the configuration file: which provers, which driver for each, your settings</Term>
      <Svg>
        <g opacity={S.lin(0, 14)}>
          <path d={`M${LX + DW / 2 - 320},${LY + DH + 110} H${LX + DW / 2 + 320}`} stroke="#9aa6cc" strokeWidth={22} strokeLinecap="round" />
          <path d={`M${LX + DW / 2},${LY + DH} V${LY + DH + 104}`} stroke="#9aa6cc" strokeWidth={30} /><ellipse cx={LX + DW / 2} cy={LY + DH + 14} rx={R + 8} ry={22} fill="#39446d" stroke="#9aa6cc" strokeWidth={5} />
        </g>
      </Svg>
      <Fx x={LX} y={LY} w={DW} h={DH} effects={[cylinder({radius: R, rotation: rot, render: 'front', shading: 0.45})]}>
        <div style={{position: 'absolute', left: 0, top: 0, width: DW, height: DH, display: 'flex', color: INK}}>
          {[3, 0, 1, 2].map(i => {
            // strip order puts card 1 in the middle of the strip
            const [n, a, b] = faces[i], g = i === 2 && green;
            return (
              <div key={i} style={{position: 'absolute', left: ((i + 2) % 4) * FWd - FWd / 2 + (((i + 2) % 4) === 0 ? 0 : 0), width: FWd, height: DH, boxSizing: 'border-box', background: g ? '#bfe8cd' : run && i < 2 && t > 14 ? '#cfcab9' : PAPER, borderLeft: '4px solid #b99a5c', borderTop: `20px solid ${g ? W.proved : DRV}`, color: INK, textAlign: 'center'}}>
                <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: '#8a6a35', marginTop: 14}}>{n}</div>
                <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: INK, marginTop: 10, whiteSpace: 'nowrap'}}>{a}</div>
                <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: g ? '#1f6b40' : '#6b5d38', marginTop: 14}}>{b}</div>
              </div>
            );
          })}
          {/* the card that straddles the strip's seam, drawn again on the far edge */}
          {(() => { const [n, a, b] = faces[2], g = green; return (
            <div style={{position: 'absolute', left: 4 * FWd - FWd / 2, width: FWd, height: DH, boxSizing: 'border-box', background: g ? '#bfe8cd' : PAPER, borderLeft: '4px solid #b99a5c', borderTop: `20px solid ${g ? W.proved : DRV}`, color: INK, textAlign: 'center'}}>
              <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: '#8a6a35', marginTop: 14}}>{n}</div><div style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: INK, marginTop: 10, whiteSpace: 'nowrap'}}>{a}</div><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: g ? '#1f6b40' : '#6b5d38', marginTop: 14}}>{b}</div>
            </div>); })()}
        </div>
      </Fx>
      {rows.map(([k, n, a, b], i) => {
        const y = 320 + [0, 130, 270, 560][i];
        const hot = i === 2 && green;
        return (
          <In key={n} at={k} x={1180} y={y} w={660} from="right">
            <div style={{display: 'flex', gap: 22, color: C.text, alignItems: 'flex-start'}}>
              <div style={{width: 56, height: 56, borderRadius: 28, background: hot ? W.proved : DRV, color: INK, fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: 'center', lineHeight: '56px', flexShrink: 0}}>{hot ? '✓' : n}</div>
              <div><div style={{fontFamily: FONT, fontSize: 33, fontWeight: 700, color: hot ? W.proved : C.text, lineHeight: '56px'}}>{a}</div>{b ? <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 500, color: C.slate}}>{b}</div> : null}</div>
            </div>
          </In>
        );
      })}
      <Lb at="local" x={1258} y={700} w={580} s={27} c={C.slate} wt={500}>a local build: <M c={C.text}>why3.conf</M> at the top of the sources, instead of your home directory</Lb>
      <Lb at="first" x={1180} y={968} s={30} c={W.proved} wt={800}>the first one that exists is used</Lb>
      <Illus x={100} y={966} />
    </>
  );
};

// ================================================================ S0505 A train of coupled carriages
const Car: React.FC<{x: number; w: number; name: string; c: string; children?: React.ReactNode; o?: number}> = ({x, w, name, c, children, o = 1}) => (
  <g transform={`translate(${x},0)`} opacity={o}>
    <rect x={0} y={400} width={w} height={330} rx={20} fill="#1b2446" stroke={c} strokeWidth={6} /><path d={`M-8,400 Q${w / 2},362 ${w + 8},400 Z`} fill={c} />
    <rect x={16} y={418} width={w - 32} height={54} rx={8} fill={PAPER} /><Tx x={w / 2} y={455} s={27} mono c={INK} wt={800}>{name}</Tx>
    {[60, w - 60].map(cx => <g key={cx}><circle cx={cx} cy={748} r={30} fill="#0b1020" stroke="#9aa6cc" strokeWidth={7} /><circle cx={cx} cy={748} r={8} fill="#9aa6cc" /></g>)}
    {children}
  </g>
);
export const S0505: React.FC = () => {
  const S = useS();
  const roll = (1 - S.ease(0, 40)) * 1400, cpl = S.lin('until', 10);
  const ex = S.ease('extra', 36);
  const CW = 366, X = [360, 752, 1144, 1500];
  const win = (w: number, t: string, o: number) => <g opacity={o}><rect x={20} y={490} width={w - 40} height={64} rx={10} fill="#ffe9a8" /><Tx x={w / 2} y={532} s={27} mono c={INK} wt={700}>{t}</Tx></g>;
  const link = (x: number, lit: number, o = 1) => <g opacity={o}><path d={`M${x},706 h26`} stroke={mix('#55618c', C.gold, lit)} strokeWidth={14} strokeLinecap="round" />{lit > 0 ? <circle cx={x + 13} cy={706} r={24} fill="none" stroke={C.gold} strokeWidth={4} opacity={lit} /> : null}</g>;
  return (
    <>
      <H color={RC}>Sections and keys</H>
      <Svg>
        <path d="M60,786 H1860" stroke="#9aa6cc" strokeWidth={8} />{Array.from({length: 37}, (_, i) => <rect key={i} x={70 + i * 49} y={790} width={22} height={14} fill="#6b4a2b" />)}
        <g transform={`translate(${-roll},0)`}>
          <rect x={120} y={520} width={215} height={200} rx={20} fill={RC} stroke="#2b2150" strokeWidth={6} /><rect x={230} y={420} width={105} height={110} rx={12} fill={RC} stroke="#2b2150" strokeWidth={6} /><rect x={150} y={450} width={36} height={74} fill="#2b2150" /><rect x={250} y={442} width={64} height={46} rx={6} fill="#ffe9a8" /><path d="M120,720 L78,760 H150 Z" fill="#55618c" />
          {[165, 285].map(cx => <g key={cx}><circle cx={cx} cy={746} r={32} fill="#0b1020" stroke="#9aa6cc" strokeWidth={7} /><circle cx={cx} cy={746} r={8} fill="#9aa6cc" /></g>)}
          <Tx x={228} y={630} s={30} mono c={INK} wt={800}>why3.conf</Tx>
          {link(336, 0)}
          <Car x={X[0]} w={CW} name="[main]" c={S.on('main') ? C.blue : '#55618c'}>{win(CW, 'timelimit = 5', S.lin('kv', 12))}</Car>
          {link(X[0] + CW, cpl)}
          <Car x={X[1]} w={CW} name="[prover alt-ergo]" c={S.on('fam') ? C.teal : '#55618c'}>
            {win(CW, 'editor = "emacs"', S.lin('kv', 12, 8))}
            {[0, 1, 2].map(i => S.on('several', i * 8) ? <g key={i} opacity={S.lin('several', 8, i * 8)}><path d={`M${34 + i * 104},664 v-52 q0,-12 12,-12 h66 q12,0 12,12 v52 Z`} fill="#7a2e3a" stroke="#e58f8a" strokeWidth={3} /><Tx x={79 + i * 104} y={640} s={25} mono c="#fff">key</Tx><circle cx={79 + i * 104} cy={688} r={18} fill={C.gold} /><Tx x={79 + i * 104} y={698} s={26} c={INK} wt={800}>{i + 1}</Tx></g> : null)}
          </Car>
        </g>
        {ex > 0 ? <g transform={`translate(${(1 - ex) * 900},0)`}>
          {link(X[1] + CW, clamp01(ex * 3 - 2))}
          <Car x={X[2]} w={340} name="[prover_modifiers]" c={DRV}>{win(340, 'driver = …', 1)}</Car>
          {link(X[2] + 340 - 4, clamp01(ex * 3 - 2))}
          <Car x={X[3]} w={340} name="[prover_modifiers]" c={DRV}>{win(340, 'driver = …', 1)}</Car>
          <path d={`M${X[2]},352 v-20 H${X[3] + 340} v20`} fill="none" stroke={DRV} strokeWidth={4} /><rect x={X[2] + 235} y={304} width={230} height={50} rx={8} fill="#0d1430" /><Tx x={X[2] + 350} y={340} s={30} mono c={DRV}>from my.conf</Tx>
        </g> : null}
      </Svg>
      <Lb at="main" d={4} x={X[0]} y={320} w={CW} center s={28} c={C.blue} wt={700}>a single name</Lb>
      <Lb at="fam" d={4} x={X[1]} y={320} w={CW} center s={28} c={C.teal} wt={700}>a family and an argument</Lb>
      <Term at="main" d={14} x={100} y={236} word="section" s={28} c={DRV}>a header in square brackets, and every line up to the next header</Term>
      <In at="kv" d={14} x={100} y={828} w={1010} from="up">
        <div style={{display: 'flex', gap: 34, fontFamily: FONT, fontSize: 28, color: C.slate, background: C.panel, border: `2px solid ${C.line}`, borderRadius: 14, padding: '14px 24px', whiteSpace: 'nowrap', boxSizing: 'border-box', width: 1010, justifyContent: 'space-between'}}>
          <span><M c={W.num}>-555</M> integer</span><span><M c={W.kw}>true</M>, <M c={W.kw}>false</M> boolean</span><span><M c={W.str}>"emacs"</M> string</span>
        </div>
      </In>
      <Lb at="several" d={24} x={1140} y={842} s={30} c={C.gold} wt={700}>a repeated key: order matters</Lb>
      <Lb at="extra" d={20} x={100} y={916} s={28} c={C.slate} wt={500}><M c={DRV}>--extra-config</M> reads more files on top; also used to ship <b style={{color: C.text}}>realizations</b>: proofs of a theory's axioms in an interactive prover</Lb>
      <Illus x={1660} y={236} />
    </>
  );
};
