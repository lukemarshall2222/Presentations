// Chapter 5: forwards.
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, In, H, Svg, Chip, rgba, useS, rnd} from '../kit';
import {
  W, Fx, Illus, Lbl, CodeLine, Sheet, sheetH, lineTop, colX, LH, FAM, lerp, clamp01, type P2,
} from './_shared';
import {Rule} from './d';

const T1 = 'Γ ⊢ h : n = 0', T2 = 'Γ, h : n = 0 ⊢ G';
/** A child task written as the rule writes it. */
const Jud: React.FC<{x: number; y: number; w?: number; t: string; o?: number; s?: number; c?: string}> = ({x, y, w = 420, t, o = 1, s = 32, c = FAM.fwd}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '12px 10px', borderRadius: '8px 22px 8px 8px', background: 'linear-gradient(180deg, #1f2950, #151d3c)', border: `3px solid ${rgba(c, 0.8)}`,
    boxShadow: '0 12px 26px rgba(0,0,0,0.45)', textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
);

// ---------------------------------------------------------------- S0501 assert (a bridge to a midstream pier)
export const S0501: React.FC = () => {
  const S = useS();
  const rise = S.ease('prove', 30);
  const span = S.ease('hyp', 26);
  const cross = S.ease('hyp', 60, 24);
  const name = S.on('as', 14);
  const deckY = 560, seaY = 720;
  const top = lerp(seaY + 40, deckY, rise);
  const first = S.ease('prove', 22, 34);
  return (
    <>
      <H color={FAM.fwd}>assert</H>
      <Rule y={252} at="assert" a="Γ ⊢ G" bs={[T1, T2]} s={32} />
      <Illus x={1590} y={150} />
      <Svg>
        <defs><linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24538c" /><stop offset="1" stopColor="#12264a" /></linearGradient></defs>
        <rect x={400} y={seaY} width={1120} height={200} fill="url(#riv)" />
        {[0, 1, 2].map(i => <path key={i} d={Array.from({length: 57}, (_, k) => `${k ? 'L' : 'M'}${400 + k * 20},${seaY + 22 + i * 44 + 5 * Math.sin(k * 0.7 + i * 2 + S.f / 20)}`).join(' ')} fill="none" stroke={rgba(C.blue, 0.55)} strokeWidth={3} />)}
        {/* pier */}
        {rise > 0 ? <g><path d={`M890,${top} L1030,${top} L1050,920 L870,920 Z`} fill="#77809d" stroke="#a9b3d3" strokeWidth={4} /><rect x={860} y={top - 16} width={200} height={22} rx={5} fill="#a9b3d3" /></g> : null}
        {/* banks */}
        <path d={`M60,${deckY} L420,${deckY} L470,920 L60,920 Z`} fill="#3c5340" stroke="#6d8f70" strokeWidth={4} />
        <path d={`M1500,${deckY} L1860,${deckY} L1860,920 L1450,920 Z`} fill="#3c5340" stroke="#6d8f70" strokeWidth={4} />
        {/* spans: bank to pier with the first task, pier to bank with the second */}
        {first > 0 ? <line x1={420} y1={deckY - 6} x2={lerp(420, 864, first)} y2={deckY - 6} stroke="#c79a5e" strokeWidth={18} /> : null}
        {span > 0 ? <line x1={1056} y1={deckY - 6} x2={lerp(1056, 1500, span)} y2={deckY - 6} stroke="#c79a5e" strokeWidth={18} /> : null}
        {rise > 0.6 ? <g opacity={clamp01((rise - 0.6) * 3)}>
          <rect x={884} y={top + 34} width={152} height={64} rx={8} fill="#151d3c" stroke={FAM.fwd} strokeWidth={4} />
          <text x={960} y={top + 77} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={700} fill={C.text}>{name ? 'x = 0' : 'n = 0'}</text>
        </g> : null}
      </Svg>
      <Lbl x={240} y={640} s={34} center>context Γ</Lbl>
      <Lbl x={1680} y={640} s={34} center>goal G</Lbl>
      <Lbl at={0} d={10} out="prove" x={960} y={640} s={30} c={C.dim} center>too wide for one span</Lbl>
      <Jud x={640} y={lerp(380, 400, first)} t={T1} o={S.lin('prove', 10, 16) * (1 - 0.7 * S.lin('as', 10))} />
      <Lbl at="prove" d={34} out="as" x={640} y={474} s={28} c={FAM.fwd} center>load test: does it stand?</Lbl>
      <Jud x={lerp(1180, 1300, cross)} y={400} t={T2} o={S.lin('hyp', 10, 6) * (1 - 0.7 * S.lin('as', 10))} />
      <Lbl at="hyp" d={40} out="as" x={1300} y={474} s={28} c={FAM.fwd} center>crosses on h</Lbl>
      {S.on('as') ? <>
        <In at="as" x={560} y={954} w={800}><div style={{textAlign: 'center'}}><Chip mono color={FAM.fwd} size={34}>assert (x = 0) as x0</Chip></div></In>
        <Svg><g opacity={S.lin('as', 10, 14)}><rect x={912} y={top + 112} width={96} height={54} rx={8} fill={FAM.fwd} /><text x={960} y={top + 150} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={700} fill={C.bg}>x0</text></g></Svg>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 cut (funicular)
export const S0502: React.FC = () => {
  const S = useS();
  const p = S.ease('opp', 64, 4);
  const A: P2 = [420, 850], B: P2 = [1500, 400];
  const q = (t: number, side: number): P2 => {
    const bulge = side * 104 * Math.sin(Math.PI * t) ** 0.8; // the passing loop
    return [lerp(A[0], B[0], t) + bulge * 0.5, lerp(A[1], B[1], t) + bulge];
  };
  const track = (side: number) => Array.from({length: 41}, (_, i) => q(i / 40, side)).map((v, i) => `${i ? 'L' : 'M'}${v[0]},${v[1]}`).join(' ');
  const a = q(1 - p, -1), b = q(p, 1);
  const Car: React.FC<{at: P2; t: string; c: string}> = ({at: v, t, c}) => (
    <div style={{position: 'absolute', left: v[0] - 215, top: v[1] - 104, width: 430, height: 100, color: C.text}}>
      <div style={{position: 'absolute', left: 14, right: 14, top: 0, height: 12, borderRadius: 6, background: c}} />
      <div style={{position: 'absolute', inset: '10px 0 14px 0', borderRadius: 12, background: '#182149', border: `4px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
      {[60, 340].map(x => <div key={x} style={{position: 'absolute', left: x, bottom: 0, width: 26, height: 26, borderRadius: 13, background: '#0a0f1f', border: `4px solid ${C.slate}`, boxSizing: 'border-box'}} />)}
    </div>
  );
  return (
    <>
      <H color={FAM.fwd}>cut</H>
      <Illus x={1590} y={150} />
      <Svg>
        <path d={`M60,960 L${A[0]},${A[1] + 60} L${B[0]},${B[1] + 60} L1860,${B[1] + 40} L1860,1000 L60,1000 Z`} fill={rgba('#3c5340', 0.55)} />
        {[-1, 1].map(s => <path key={s} d={track(s)} fill="none" stroke={C.slate} strokeWidth={8} />)}
      </Svg>
      {/* stations */}
      <Lbl x={1590} y={250} s={32} c={C.gold} center>first</Lbl>
      <Lbl x={420} y={870} s={32} c={C.gold} center>second</Lbl>
      <Car at={[a[0], a[1]]} t={T1} c={FAM.fwd} />
      <Car at={[b[0], b[1]]} t={T2} c={C.teal} />
      <In at={0} d={6} x={120} y={270}><Chip mono color={FAM.fwd} size={34} style={{opacity: 1 - 0.65 * p}}>assert (n = 0)</Chip></In>
      <Lbl at="opp" x={120} y={350} s={34} c={C.text}><span style={{fontFamily: MONO, color: FAM.fwd}}>cut (n = 0)</span> swaps the order</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0503 pose (sparkler)
const PO = {x: 410, y: 330, w: 1100, s: 38};
const Sparks: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <g>
    <line x1={x + 6} y1={y + 6} x2={x + 110} y2={y + 150} stroke="#8d95ad" strokeWidth={6} strokeLinecap="round" />
    {Array.from({length: 22}, (_, i) => {
      const a = rnd(`a${i}${Math.floor(f / 2)}`) * Math.PI * 2, l = 18 + 52 * rnd(`l${i}${Math.floor(f / 2)}`);
      return <line key={i} x1={x + Math.cos(a) * 8} y1={y + Math.sin(a) * 8} x2={x + Math.cos(a) * l} y2={y + Math.sin(a) * l} stroke={i % 3 ? '#ffd56b' : '#fff6d8'} strokeWidth={3} strokeLinecap="round" />;
    })}
    <circle cx={x} cy={y} r={12} fill="#fffbe9" />
  </g>
);
export const S0503: React.FC = () => {
  const S = useS();
  const t1 = S.on('const') ? clamp01((S.f - S.at('const')) / 24) : 0, t2 = S.on('hyp') ? clamp01((S.f - S.at('hyp')) / 34) : 0;
  const h1 = S.on('const', 28) ? S.lin('const', 10, 28) : 0, h2 = S.on('hyp', 38) ? S.lin('hyp', 10, 38) : 0;
  const wx = 700, wy = 660, cw = 110 * 0.6;
  const txt = '= (x + 2)';
  // the cursive t: a stem then a bar
  const stem = clamp01(t1 / 0.62), bar = clamp01((t1 - 0.62) / 0.38);
  const tip: P2 = t1 < 0.62 ? [wx + 30 + 10 * Math.sin(stem * 2.4), wy + 110 * stem] : [wx + 60 * bar, wy + 34];
  const tip2: P2 = [wx + 110 + t2 * txt.length * cw * 0.62, wy + 56 + 18 * Math.sin(t2 * 26)];
  return (
    <>
      <H color={FAM.fwd}>pose</H>
      <Sheet x={PO.x} y={PO.y} w={PO.w} s={PO.s} name="task" tag="copied from the source" lines={['constant x : int', {t: 'constant t : int', o: h1}, {t: 'axiom H : t = (x + 2)', o: h2}, 'goal G : true']}>
        {[h1, h2].map((h, i) => h > 0 && h < 1 ? <div key={i} style={{position: 'absolute', left: 12, right: 12, top: 14 + (i + 1) * LH(PO.s), height: LH(PO.s), borderRadius: 8, background: rgba('#ffd56b', 0.5 * (1 - h))}} /> : null)}
      </Sheet>
      <Svg style={{filter: 'drop-shadow(0 0 10px #ffb638)'}}>
        {t1 > 0 ? <g fill="none" stroke="#ffe7a3" strokeWidth={9} strokeLinecap="round" opacity={1 - 0.45 * h1}>
          <path d={`M${wx + 30},${wy} C${wx + 24},${wy + 60} ${wx + 28},${wy + 110} ${wx + 62},${wy + 104}`} pathLength={1} strokeDasharray={`${stem} 1`} />
          {bar > 0 ? <path d={`M${wx},${wy + 34} L${wx + 60},${wy + 34}`} pathLength={1} strokeDasharray={`${bar} 1`} /> : null}
        </g> : null}
      </Svg>
      {t2 > 0 ? <div style={{position: 'absolute', left: wx + 106, top: wy - 4, width: txt.length * cw * t2 * 0.82 + 4, overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 90, fontWeight: 500, color: '#ffe7a3', textShadow: '0 0 18px #ffb638', opacity: 1 - 0.45 * h2}}>{txt}</div> : null}
      <Svg>
        {t1 > 0 && t1 < 1 ? <Sparks x={tip[0]} y={tip[1]} f={S.f} /> : null}
        {t2 > 0 && t2 < 1 ? <Sparks x={wx + 106 + txt.length * cw * t2 * 0.82} y={tip2[1]} f={S.f} /> : null}
      </Svg>
      <Lbl at="nothing" x={960} y={890} s={34} c={C.text} center>no new task: the goal is unchanged</Lbl>
      <In at={0} d={8} x={1240} y={236}><Chip mono color={FAM.fwd} size={30}>pose t (x + 2)</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0504 instantiate and inst_rem (speckle)
const IN = {x: 90, y: 320, w: 960, s: 30};
const GR = {x: 1180, y: 300, d: 560};
export const S0504: React.FC = () => {
  const S = useS();
  const gen = S.lin('gen', 14), rem = S.ease('rem', 24, 10);
  const px = GR.x + GR.d / 2, py = GR.y + GR.d / 2 - GR.d / 8; // (0, 1), one unit = d / 8
  const flare = S.ease('inst', 16), dr = S.on('inst') ? clamp01((S.f - S.at('inst') - 34) / 40) : 0, de = dr * dr * (3 - 2 * dr);
  const tx = colX(IN.x, IN.s, 16), ty = lineTop(IN.y, IN.s, 2) + 20;
  const landed = S.lin('inst', 8, 72);
  const un = GR.d / 8;
  return (
    <>
      <H color={FAM.fwd}>instantiate and inst_rem</H>
      <Sheet x={IN.x} y={IN.y} w={IN.w} s={IN.s} name="task" tag="copied from the source" lines={['predicate p int', {t: 'axiom h : forall x:int, y:int. x <= y -> p x /\\ p y', o: 1 - rem}, {t: 'axiom Hinst : 0 <= 1 -> p 0 /\\ p 1', o: landed}, 'goal G : p 0']} />
      {gen > 0 && rem < 1 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: gen * (1 - rem), color: C.text}}>
        <div style={{position: 'absolute', left: GR.x, top: GR.y, width: GR.d, height: GR.d, borderRadius: 18, background: 'radial-gradient(circle, #ffe0bd, #ff9d4d)'}} />
        <Fx x={GR.x} y={GR.y} w={GR.d} h={GR.d} effects={[speckle({density: 0.55, size: 7, randomness: 0.9})]}>
          <div style={{width: GR.d, height: GR.d, background: '#10183a'}} />
        </Fx>
        <Svg>
          <rect x={GR.x} y={GR.y} width={GR.d} height={GR.d} rx={18} fill="none" stroke={FAM.fwd} strokeWidth={4} />
          <line x1={GR.x} y1={GR.y + GR.d / 2} x2={GR.x + GR.d} y2={GR.y + GR.d / 2} stroke={rgba(C.text, 0.55)} strokeWidth={3} />
          <line x1={px} y1={GR.y} x2={px} y2={GR.y + GR.d} stroke={rgba(C.text, 0.55)} strokeWidth={3} />
          {[-3, -2, -1, 1, 2, 3].map(k => <g key={k}><line x1={px + k * un} y1={GR.y + GR.d / 2 - 8} x2={px + k * un} y2={GR.y + GR.d / 2 + 8} stroke={C.text} strokeWidth={3} /><line x1={px - 8} y1={GR.y + GR.d / 2 + k * un} x2={px + 8} y2={GR.y + GR.d / 2 + k * un} stroke={C.text} strokeWidth={3} /></g>)}
        </Svg>
        <Lbl x={GR.x + GR.d + 18} y={GR.y + GR.d / 2 - 22} s={32} mono>x</Lbl>
        <Lbl x={px} y={GR.y - 48} s={32} mono center>y</Lbl>
      </div> : null}
      <Lbl at="gen" d={10} x={px} y={GR.y + GR.d + 18} s={28} c={FAM.fwd} center o={1 - rem}>every speck: one pair (x, y)</Lbl>
      {flare > 0 ? <>
        <Svg><g opacity={1 - rem}>
          <circle cx={px} cy={py} r={14 + 16 * Math.sin(Math.PI * clamp01(flare))} fill="#ffffff" />
          <circle cx={px} cy={py} r={34} fill="none" stroke={C.gold} strokeWidth={4} />
        </g>
          {dr > 0 && dr < 1 ? <circle cx={lerp(px, tx, de)} cy={lerp(py, ty, de) - 90 * Math.sin(Math.PI * de)} r={16} fill="#fff6d8" stroke={C.gold} strokeWidth={5} /> : null}
        </Svg>
        <Lbl at="inst" d={8} x={px + 46} y={py - 24} s={32} c={C.gold} mono o={1 - rem}><span style={{background: rgba(C.bg, 0.85), borderRadius: 8, padding: '2px 10px'}}>(0, 1)</span></Lbl>
      </> : null}
      <In at="inst" x={90} y={570}><Chip mono color={FAM.fwd} size={34} style={{opacity: 1 - 0.65 * rem}}>instantiate h 0, 1</Chip></In>
      <In at="rem" x={90} y={660}><Chip mono color={FAM.fwd} size={34}>inst_rem h 0, 1</Chip></In>
      <Lbl at="rem" d={50} x={90} y={780} s={30} c={C.text}>h gives Hinst, and Hinst gives p 0,</Lbl>
      <Lbl at="rem" d={50} x={90} y={824} s={30} c={W.unknown}>but Hinst alone does not give h back</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0505 use_th (tea bag)
const CUPS = [380, 960, 1540];
const CT = 440, CBt = 850; // rim and base
const cupD = (cx: number) => `M${cx - 225},${CT} L${cx - 185},${CBt} Q${cx - 180},${CBt + 16} ${cx - 160},${CBt + 16} L${cx + 160},${CBt + 16} Q${cx + 180},${CBt + 16} ${cx + 185},${CBt} L${cx + 225},${CT} Z`;
export const S0505: React.FC = () => {
  const S = useS();
  const dip = S.ease('dip', 34, 4);
  const bag = lerp(210, 470, dip);
  const tint = S.on('dip') ? clamp01((S.f - S.at('dip') - 34) / 70) : 0;
  const ax = S.lin('ax', 24);
  const SYM: [string, number, number][] = [['+', -130, 692], ['-', -70, 692], ['*', -10, 692], ['lemmas', -70, 756]];
  return (
    <>
      <H color={FAM.fwd}>use_th</H>
      <Illus x={1590} y={150} />
      <Svg>
        <defs>
          <radialGradient id="tea" gradientUnits="userSpaceOnUse" cx={960} cy={560} r={lerp(60, 520, tint)}><stop offset="0" stopColor="#b06a24" stopOpacity={0.85} /><stop offset="0.75" stopColor="#8f5220" stopOpacity={0.62} /><stop offset="1" stopColor="#8f5220" stopOpacity={0} /></radialGradient>
          <clipPath id="cupw"><path d={`M${960 - 218},${CT + 46} L${960 - 185},${CBt} Q780,${CBt + 14} 800,${CBt + 14} L1120,${CBt + 14} Q1140,${CBt + 14} 1145,${CBt} L${960 + 218},${CT + 46} Z`} /></clipPath>
        </defs>
        {CUPS.map((cx, i) => <g key={cx}>
          <path d={`M${cx - 220},${CT + 46} L${cx - 185},${CBt} Q${cx - 180},${CBt + 14} ${cx - 160},${CBt + 14} L${cx + 160},${CBt + 14} Q${cx + 180},${CBt + 14} ${cx + 185},${CBt} L${cx + 220},${CT + 46} Z`} fill={rgba('#9fd0ff', 0.12)} />
          {i === 1 && tint > 0 ? <rect x={700} y={CT} width={520} height={440} fill="url(#tea)" clipPath="url(#cupw)" /> : null}
          <path d={cupD(cx)} fill="none" stroke="#cfe2ff" strokeWidth={6} strokeLinejoin="round" />
          <line x1={cx - 219} y1={CT + 46} x2={cx + 219} y2={CT + 46} stroke={rgba('#cfe2ff', 0.6)} strokeWidth={3} />
        </g>)}
        {/* the bag, its string and tag */}
        <path d={`M1010,${bag} C1030,${bag - 80} 1120,${bag - 60} ${1190},${Math.min(bag - 60, CT - 60)}`} fill="none" stroke="#f3eddc" strokeWidth={3} />
        <g opacity={S.lin('dip', 8)}>
          <path d={`M965,${bag + 22} L1010,${bag} L1055,${bag + 22} L1055,${bag + 92} L965,${bag + 92} Z`} fill={rgba('#efe6cf', 0.92)} stroke="#b9ad8f" strokeWidth={3} strokeLinejoin="round" />
          <path d={`M976,${bag + 48} L1044,${bag + 48} L1044,${bag + 84} L976,${bag + 84} Z`} fill="#8f5220" opacity={0.75} />
        </g>
        {ax > 0 ? <path d={`M1040,${bag + 92} C1120,${bag + 110} 1130,${bag + 170} 1086,${bag + 210} S 1060,${bag + 290} 1112,${bag + 320} S 1090,${bag + 376} 1040,${bag + 374}`} fill="none" stroke="#2a1206" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${S.ease('ax', 40)} 1`} clipPath="url(#cupw)" /> : null}
      </Svg>
      <div style={{position: 'absolute', left: 1180, top: Math.min(bag - 88, CT - 88), opacity: S.lin('dip', 8), padding: '6px 16px', borderRadius: 8, background: '#f3eddc', border: `4px solid ${FAM.fwd}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#2a2216'}}>int.Int</div>
      {CUPS.map((cx, i) => i === 1 ? null : <div key={cx} style={{position: 'absolute', left: cx - 150, top: 600, width: 300, color: C.text}}>
        {[210, 260, 170].map((w, k) => <div key={k} style={{width: w, height: 18, borderRadius: 9, background: rgba(C.slate, 0.3), marginBottom: 26}} />)}
      </div>)}
      <div style={{position: 'absolute', left: 790, top: 588, color: C.text}}>
        <CodeLine t="predicate p int" s={30} x={0} y={0} /><CodeLine t="goal G : p 5" s={30} x={0} y={212} />
      </div>
      {SYM.map(([t, dx, y], i) => { const p = S.ease('dip', 24, 66 + i * 10); return p > 0 ? <div key={t} style={{position: 'absolute', left: 960 + dx - 70, top: y + 60 * (1 - p) - 40, width: 140, textAlign: 'center', opacity: p, fontFamily: t === 'lemmas' ? FONT : MONO, fontSize: t === 'lemmas' ? 28 : 46, fontWeight: 700, color: '#ffe3ba'}}>{t}</div> : null; })}
      <Lbl at="small" x={CUPS[0]} y={890} s={30} center>still clear:</Lbl><Lbl at="small" x={CUPS[0]} y={928} s={30} center>a small context</Lbl>
      <Lbl at="small" d={6} x={CUPS[2]} y={890} s={30} center>still clear:</Lbl><Lbl at="small" d={6} x={CUPS[2]} y={928} s={30} center>a small context</Lbl>
      <In at="rep" x={760} y={890} w={400}><div style={{textAlign: 'center'}}><Chip mono color={FAM.fwd} size={30}>replace 5 (2 + 3)</Chip></div></In>
      <Lbl at="ax" d={20} x={1196} y={560} s={28} c={W.unknown}>axioms</Lbl><Lbl at="ax" d={20} x={1196} y={594} s={28} c={W.unknown}>come too</Lbl>
      <Lbl at="ax" d={60} x={960} y={964} s={30} c={W.unknown} center>they could make the context inconsistent</Lbl>
    </>
  );
};
