// Scenes for section 2: Impurity
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tx, Pill, Mx, Frac, Ic, Mark, Leaf, Edge, kf, lerp, X, D, H2, CURVE, CCOL, Box, cpt, curvePath, fnOf, DrawPath, CurveAxes, CurveLabels, PauseTicks, PAPER, PAPER2, INK} from '../motifs';

/** A sorting tray of letters (HTML box + SVG marks), centred on (x, y). */
export const Tray: React.FC<{x: number; y: number; w: number; h?: number; ks: number[]; o?: number; c?: string; r?: number; gap?: number; jig?: number; dimL?: number; glow?: number}> = ({x, y, w, h = 100, ks, o = 1, c = C.slate, r = 17, gap, jig = 0, dimL = 0, glow = 0}) => {
  if (o <= 0.001) return null;
  const sp = gap ?? Math.min(54, (w - 40) / Math.max(1, ks.length));
  const x0 = -((ks.length - 1) * sp) / 2;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${rgba(C.panel2, 0.95)}, ${rgba(C.panel, 0.95)})`, border: `3px solid ${c}`, boxShadow: glow ? `0 0 0 6px ${rgba(c, 0.25 * glow)}` : '0 12px 28px rgba(0,0,0,0.4)'}} />
      <div style={{position: 'absolute', left: 10, right: 10, bottom: 8, height: 6, borderRadius: 3, background: rgba(C.slate, 0.25)}} />
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {ks.map((k, i) => <Mark key={i} x={w / 2 + x0 + i * sp + (jig ? Math.sin(i * 2.1 + jig * 12) * 7 * Math.sin(jig * Math.PI) : 0)} y={h / 2 - 2 + (jig ? Math.cos(i * 1.7 + jig * 10) * 5 * Math.sin(jig * Math.PI) : 0)} k={k} r={r} o={1 - dimL} />)}
      </svg>
    </div>
  );
};
const ks = (a: number, b: number) => [...Array(a).fill(0), ...Array(b).fill(1)];

// ---------------------------------------------------------------- F06 Pure and impure (halftone)
const TR = [{x: 420, k: ks(6, 0)}, {x: 960, k: [0, 1, 0, 1, 0, 1]}, {x: 1500, k: [1, 1, 0, 1, 1, 1]}];
export const F06: React.FC = () => {
  const S = useS();
  const BW = 400, BY = 560, BH = 64;
  const slide = S.ease('10.8s', 18);
  const htOn = S.on('16.32s') && !S.on('19.36s');
  const htIn = S.lin('16.32s', 8) * (1 - S.lin('19.36s', 8, -8));
  const pure = S.lin('21.2s', 10);
  const close = S.ease('30.32s', 18);
  return (
    <>
      <H color={C.blue}>Pure and impure</H>
      <Illus x={1640} y={150} t="for example" at={0} d={8} />
      {TR.map((t, i) => {
        const share = t.k.filter(k => k === 0).length / 6;
        const o = S.lin(0, 12, i * 5);
        const trayO = i === 0 ? 1 - close : 1;
        return (
          <React.Fragment key={i}>
            <Tray x={t.x} y={345} w={BW} h={150} ks={t.k} o={o * trayO} r={22} gap={60} jig={i === 1 ? S.lin('2.88s', 18) * (S.f < S.at('2.88s', 18) ? 1 : 0) : 0} dimL={0.7 * slide} c={i === 0 && pure > 0 ? C.green : C.slate} glow={i === 0 ? pure : 0} />
            <Pill x={t.x} y={436} a="c" s={32} c={C.text} at="7.6s" d={i * 3}><Mx t="N_m = 6" /></Pill>
            {/* the share bar */}
            {S.on('10.8s') ? <div style={{position: 'absolute', left: t.x - BW / 2, top: BY, width: BW, height: BH, borderRadius: 10, overflow: 'hidden', opacity: (1 - htIn) * S.lin('10.8s', 8), border: `2px solid ${i === 0 && pure > 0 ? C.green : C.line}`}}>
              <div style={{position: 'absolute', left: 0, top: 0, height: BH, width: BW * share * slide, background: rgba(C.blue, 0.85)}} />
              <div style={{position: 'absolute', right: 0, top: 0, height: BH, width: BW * (1 - share) * slide, background: rgba(C.gold, 0.85)}} />
            </div> : null}
            <Tx x={t.x} y={642} s={34} a="c" at="13.28s" d={i * 3}>
              <span style={{color: C.blue, fontFamily: MONO, fontWeight: 700}}><Ic k={0} s={0.7} /> <Frac n={String(Math.round(share * 6))} d="6" /></span>
              <span style={{color: C.dim}}>{'   '}</span>
              <span style={{color: C.gold, fontFamily: MONO, fontWeight: 700, marginLeft: 26}}><Ic k={1} s={0.7} /> <Frac n={String(6 - Math.round(share * 6))} d="6" /></span>
            </Tx>
          </React.Fragment>
        );
      })}
      {htOn ? (
        <div style={{opacity: htIn}}>
          <Fx x={TR[0].x - BW / 2 - 10} y={BY - 10} w={TR[2].x - TR[0].x + BW + 20} h={BH + 20} effects={[halftone({dotSize: 16, dotSpacing: 16, colorMode: 'solid', dotColor: C.blue, shape: 'circle'} as any)]}>
            {TR.map((t, i) => {
              const share = t.k.filter(k => k === 0).length / 6;
              const v = Math.round(255 * (1 - share));
              return <div key={i} style={{position: 'absolute', left: t.x - TR[0].x + 10, top: 10, width: BW, height: BH, background: `rgb(${v},${v},${v})`}} />;
            })}
          </Fx>
        </div>
      ) : null}
      <Tx x={960} y={742} s={32} c={C.dim} a="c" at="16.32s" out="19.36s">a share between 0 and 1 prints as a tone</Tx>
      {/* the formula */}
      <Tx x={960} y={820} s={48} w={600} a="c" at="13.28s" d={10}><span style={{fontStyle: 'italic'}}><Mx t="p_m^i = " /><Frac n={<Mx t="N_m^i" />} d={<Mx t="N_m" />} /></span><span style={{color: C.dim, fontSize: 32, fontStyle: 'normal', marginLeft: 30}}>estimates P(class i) at node m</span></Tx>
      {/* pure: shares 0 and 1 */}
      <Pill x={TR[0].x - 90} y={730} a="c" s={30} c={C.gold} at="22.72s"><Ic k={1} s={0.7} /> 0</Pill>
      <Pill x={TR[0].x + 90} y={730} a="c" s={30} c={C.blue} at="23.6s"><Ic k={0} s={0.7} /> 1</Pill>
      <Tx x={TR[0].x - 84} y={440} s={32} c={C.green} w={800} a="r" at="21.2s">pure</Tx>
      {close > 0 ? <>
        <Leaf x={TR[0].x} y={345} z={lerp(150, 120, close)} w={lerp(BW, 120, close)} o={close} s={56}><Ic k={0} s={0.9} /></Leaf>
        <Tx x={TR[0].x + 80} y={345} s={30} c={C.green} w={700} mid at="30.32s" d={10}>leaf</Tx>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F07 Entropy (a telegraph key and its tape)
export const F07: React.FC = () => {
  const S = useS();
  const B: Box = {x: 1140, y: 290, w: 620, h: 400};
  const draw = kf(S.f, [S.at('6.24s'), S.at('12.48s')], [0, 1], false);
  const stage = S.on('39.52s') ? 4 : S.on('28.72s') ? 3 : S.on('24.88s') ? 2 : S.on('22.56s') ? 1 : S.on('17.04s') ? 0 : -1;
  const letters: number[] = stage === 4 ? [0, 1, 2, 3, 0, 1, 2, 3] : stage === 3 ? [0, 0, 0, 0, 1, 0, 0, 0, 0, 0] : stage === 2 ? [0, 1, 0, 1, 0, 1, 0, 1, 0, 1] : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const holes = stage === 4 ? 16 : stage === 3 ? 5 : stage === 2 ? 10 : 0;
  const stKey = ['17.04s', '22.56s', '24.88s', '28.72s', '39.52s'][Math.max(0, stage)];
  const punch = S.lin(stKey, 26);
  const nH = Math.floor(holes * punch + 0.001);
  const dotP = S.on('32.0s') ? kf(S.f, [S.at('32.0s'), S.at('32.0s', 14)], [0.5, 0.9]) : S.on('24.88s') ? kf(S.f, [S.at('24.88s'), S.at('24.88s', 14)], [0, 0.5]) : 0;
  const dotOn = S.on('22.56s') && !S.on('39.52s');
  const [dx, dy] = cpt(B, dotP, H2(dotP));
  const dotLbl = S.on('32.0s') ? '0.469 bits per letter' : S.on('24.88s', 10) ? '1 bit' : '0 bits';
  const KX = 150, KY = 640, TX0 = 330, TY = 640;
  const press = stage >= 2 && punch < 1 ? Math.abs(Math.sin(punch * holes * Math.PI)) : 0;
  return (
    <>
      <H color={C.violet}>Entropy</H>
      {/* formula */}
      <Tx x={110} y={248} s={32} c={C.dim} w={600} at="4.08s">two classes, shares <span style={{color: C.blue, fontFamily: MONO, fontWeight: 700}}>p</span> and <span style={{color: C.gold, fontFamily: MONO, fontWeight: 700}}>1 − p</span></Tx>
      <Tx x={110} y={306} s={50} w={600} c={C.text} at="6.8s" style={{fontStyle: 'italic'}}><Mx t="−p log_2 p" /></Tx>
      <Tx x={392} y={306} s={50} w={600} c={C.text} at="9.12s" style={{fontStyle: 'italic'}}><Mx t="− (1 − p) log_2(1 − p)" /></Tx>
      <Tx x={110} y={392} s={44} w={600} c={C.violet} at="s2" style={{fontStyle: 'italic'}}><span style={{color: C.dim, fontStyle: 'normal', fontSize: 30, marginRight: 18}}>K classes:</span><Mx t="I_m = −Σ_i p_m^i log_2 p_m^i" /></Tx>
      {/* the curve */}
      <Svg>
        <CurveAxes B={B} o={S.lin('6.24s', 10)} />
        <DrawPath d={curvePath(B, 'ent')} p={draw} c={C.violet} w={6} />
        {dotOn ? <g>
          <line x1={dx} y1={B.y + B.h} x2={dx} y2={dy} stroke={rgba(C.text, 0.5)} strokeWidth={2} strokeDasharray="6 6" />
          <circle cx={dx} cy={dy} r={13} fill={C.text} stroke={C.bg} strokeWidth={3} />
        </g> : null}
      </Svg>
      <CurveLabels B={B} o={S.lin('6.24s', 10)} />
      <Tx x={cpt(B, 0.5, 1)[0]} y={B.y - 44} s={28} c={C.violet} w={700} a="c" at="12.48s"><span style={{color: C.dim, fontWeight: 600}}>peak </span>1 bit at p = 1/2</Tx>
      {dotOn ? <Tx x={Math.min(dx + 22, B.x + B.w - 10)} y={dy + (dotP > 0.8 ? 30 : dotP < 0.1 ? -54 : 22)} s={30} c={C.text} w={800} a={dotP > 0.8 ? 'r' : 'l'} style={{background: rgba(C.bg, 0.85), padding: '2px 10px', borderRadius: 8}}>{dotLbl}</Tx> : null}
      {/* the telegraph key and tape */}
      {S.on('s1') ? <>
        <Svg>
          <g opacity={S.lin('s1', 12)}>
            <rect x={KX - 70} y={KY + 22} width={170} height={26} rx={6} fill="#3a4150" stroke={C.slate} strokeWidth={2} />
            <g transform={`rotate(${-8 + 8 * press} ${KX + 80} ${KY + 18})`}>
              <rect x={KX - 60} y={KY + 6} width={150} height={14} rx={6} fill="#b9c0cc" />
              <circle cx={KX - 52} cy={KY + 2} r={16} fill={C.panel2} stroke="#b9c0cc" strokeWidth={4} />
            </g>
            <circle cx={KX + 80} cy={KY + 18} r={7} fill="#b9c0cc" />
            {/* tape */}
            <rect x={TX0} y={TY - 2} width={Math.max(60, 40 + holes * 40 * Math.max(punch, stage === 1 ? S.lin(stKey, 30) : 0))} height={48} fill={PAPER} stroke={PAPER2} strokeWidth={2} opacity={stage >= 1 ? 1 : 0.6} />
            {Array.from({length: nH}, (_, i) => <circle key={i} cx={TX0 + 36 + i * 40} cy={TY + 22} r={11} fill={C.bg} />)}
          </g>
        </Svg>
        {/* the ten letters waiting at the key */}
        <Svg>
          {letters.map((k, i) => {
            const o = S.lin('17.04s', 8, i * 2);
            const x = TX0 + 30 + i * 58, y = 552;
            return stage <= 0 ? <rect key={i} x={x - 20} y={y - 14} width={40} height={28} rx={3} fill={PAPER} stroke={PAPER2} strokeWidth={2} opacity={o} />
              : k < 2 ? <Mark key={i} x={x} y={y} k={k} r={17} /> : k === 2 ? <polygon key={i} points={`${x},${y - 18} ${x + 18},${y + 14} ${x - 18},${y + 14}`} fill={rgba(C.green, 0.35)} stroke={C.green} strokeWidth={3} /> : <polygon key={i} points={`${x},${y - 19} ${x + 19},${y} ${x},${y + 19} ${x - 19},${y}`} fill={rgba(C.red, 0.35)} stroke={C.red} strokeWidth={3} />;
          })}
        </Svg>
        <Illus x={110} y={480} t="for example" at="17.04s" />
        <Tx x={TX0} y={716} s={30} c={C.dim} w={600} at="22.56s" out="24.88s">all one class: the tape runs on blank, 0 holes</Tx>
        <Tx x={TX0} y={716} s={30} c={C.dim} w={600} at="24.88s" out="28.72s">fifty-fifty: one hole per letter, 10 holes</Tx>
        <Tx x={TX0} y={716} s={30} c={C.dim} w={600} at="28.72s" out="39.52s">ninety to ten: a short code for the common class</Tx>
        {!S.on('39.52s') ? <Illus x={TX0} y={770} t="illustration" at="28.72s" /> : null}
        <Tx x={TX0} y={716} s={30} c={C.dim} w={600} at="39.52s">four classes, equally common: two holes per letter</Tx>
        <Illus x={TX0} y={770} t="K = 4, for example" at="39.52s" />
      </> : null}
      <Tx x={1450} y={800} s={40} c={C.violet} w={700} a="c" at="41.92s">at most <Mx t="log_2 K" /><span style={{color: C.dim, fontWeight: 600}}>  (here 2 bits)</span></Tx>
    </>
  );
};

// ---------------------------------------------------------------- F08 Three measures (one probe, three riders)
export const F08: React.FC = () => {
  const S = useS();
  const B: Box = {x: 220, y: 290, w: 960, h: 540};
  const sc = 1 + S.ease('24.48s', 24);
  const scl = {ent: 1, gini: sc, mis: sc} as Record<string, number>;
  const draw = {ent: 1, gini: S.ease('2.64s', 26), mis: S.ease('6.4s', 26)} as Record<string, number>;
  const a = S.at('s1');
  const pp = kf(S.f, [a, S.at('13.76s'), S.at('13.76s', 16), S.at('15.76s'), S.at('15.76s', 22), S.at('15.76s', 30), S.at('15.76s', 50), S.at('17.84s'), S.at('17.84s', 26), S.at('18.8s'), S.at('18.8s', 28)],
    [0.25, 0.25, 0.5, 0.5, 1, 1, 0, 0, 0.5, 0.5, 1]);
  const probe = S.on('s1') ? S.lin('s1', 10) * (1 - S.lin('s2', 10)) : 0;
  const gapPath = () => {
    const pts = Array.from({length: 61}, (_, i) => cpt(B, i / 60, CURVE.gini[i] * sc));
    const back = Array.from({length: 61}, (_, i) => cpt(B, (60 - i) / 60, CURVE.mis[60 - i] * sc));
    return 'M' + pts.concat(back).map(p => p.map(v => v.toFixed(1)).join(',')).join(' L') + ' Z';
  };
  const legend = [
    {k: 'ent', name: 'entropy', f: <Mx t="−p log_2 p − (1−p) log_2(1−p)" />, at: 0},
    {k: 'gini', name: 'Gini index', f: '2p(1 − p)', at: '3.84s'},
    {k: 'mis', name: 'misclassification error', f: '1 − max(p, 1 − p)', at: '8.8s'},
  ];
  return (
    <>
      <H color={C.teal}>Three measures</H>
      <Svg>
        <CurveAxes B={B} />
        {S.on('27.44s') ? <path d={gapPath()} fill={rgba(C.gold, 0.22 * S.lin('27.44s', 12))} stroke="none" /> : null}
        {['mis', 'gini', 'ent'].map(k => <DrawPath key={k} d={curvePath(B, k, scl[k])} p={draw[k]} c={CCOL[k]} w={6} />)}
        {probe > 0 ? <g opacity={probe}>
          <line x1={cpt(B, pp, 0)[0]} y1={B.y + B.h} x2={cpt(B, pp, 0)[0]} y2={B.y - 10} stroke={C.text} strokeWidth={3} strokeDasharray="8 7" />
          {['ent', 'gini', 'mis'].map(k => { const [x, y] = cpt(B, pp, fnOf(k)(pp)); return <circle key={k} cx={x} cy={y} r={14} fill={C.bg} stroke={CCOL[k]} strokeWidth={5} />; })}
        </g> : null}
      </Svg>
      <CurveLabels B={B} />
      {probe > 0 ? <Tx x={cpt(B, pp, 0)[0]} y={B.y - 50} s={28} c={C.text} w={700} a="c" o={probe} mono>{`p = ${pp.toFixed(2)}`}</Tx> : null}
      {legend.map((l, i) => (
        <React.Fragment key={l.k}>
          <Tx x={1280} y={300 + i * 150} s={34} c={CCOL[l.k]} w={800} at={i === 0 ? 0 : i === 1 ? '2.64s' : '6.4s'}><span style={{display: 'inline-block', width: 40, height: 6, background: CCOL[l.k], borderRadius: 3, verticalAlign: 'middle', marginRight: 16}} />{l.name}
            {S.on('21.44s', i * 4) ? <span style={{color: C.green, marginLeft: 16, opacity: S.lin('21.44s', 8, i * 4)}}>✓</span> : null}</Tx>
          <Tx x={1336} y={350 + i * 150} s={i === 0 ? 27 : 30} c={C.text} w={600} mono at={l.at}>{l.f}</Tx>
        </React.Fragment>
      ))}
      <Tx x={1280} y={780} s={28} c={C.dim} w={600} at="21.44s">largest at 1/2, zero when pure,<br />rising then falling in between</Tx>
      <Tx x={cpt(B, 0.5, 0)[0]} y={B.y - 52} s={30} c={C.dim} w={700} a="c" at="24.48s">scaled to the same height</Tx>
      <Tx x={1280} y={690} s={30} c={C.gold} w={800} at="27.44s"><span style={{display: 'inline-block', width: 34, height: 22, background: rgba(C.gold, 0.3), verticalAlign: 'middle', marginRight: 12, borderRadius: 4}} />not always the same splits</Tx>
    </>
  );
};

// ---------------------------------------------------------------- F09 Where counting mistakes goes blind (chords under the curves)
const BAR = {y: 244, h: 40, scale: 0.75};
const LetterBar: React.FC<{x: number; y: number; c: number; s: number; o?: number; glow?: number}> = ({x, y, c, s, o = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, height: BAR.h, width: (c + s) * BAR.scale, opacity: o, display: 'flex', borderRadius: 6, overflow: 'hidden', boxShadow: glow ? `0 0 0 ${4 * glow}px ${C.green}` : undefined}}>
    <div style={{width: c * BAR.scale, background: rgba(C.blue, 0.85)}} />
    <div style={{width: s * BAR.scale, background: rgba(C.gold, 0.85)}} />
  </div>
);
export const F09: React.FC = () => {
  const S = useS();
  const sA = S.ease('5.12s', 20), sB = S.ease('11.2s', 20);
  const PX = 660;
  const plots = ['mis', 'gini', 'ent'].map((k, i) => ({k, B: {x: 150 + i * 600, y: 480, w: 460, h: 330, ymax: k === 'ent' ? 1.08 : 0.54} as Box}));
  const showP = S.lin('s1', 14);
  const chordAt = {mis: '18.88s', gini: '21.2s', ent: '27.92s'} as Record<string, string>;
  const sc = X.blind;
  return (
    <>
      <H color={C.gold}>Where counting mistakes goes blind</H>
      {/* the bars */}
      <LetterBar x={PX} y={BAR.y} c={400} s={400} o={S.lin('2.64s', 10)} />
      <Tx x={PX + 620} y={BAR.y + 20} s={28} c={C.dim} w={600} mid at="2.64s">400 <Ic k={0} s={0.7} /> · 400 <Ic k={1} s={0.7} /></Tx>
      {S.on('5.12s') ? <>
        <Tx x={110} y={344} s={32} c={C.text} w={800} mid o={sA}>Split A</Tx>
        <LetterBar x={lerp(PX, 270, sA)} y={lerp(BAR.y, 324, sA)} c={300} s={100} o={sA} />
        <LetterBar x={lerp(PX + 300, 590, sA)} y={lerp(BAR.y, 324, sA)} c={100} s={300} o={sA} />
        <Tx x={420} y={372} s={24} c={C.dim} a="c" mono o={sA}>(300, 100)</Tx>
        <Tx x={740} y={372} s={24} c={C.dim} a="c" mono o={sA}>(100, 300)</Tx>
      </> : null}
      {S.on('11.2s') ? <>
        <Tx x={1000} y={344} s={32} c={C.text} w={800} mid o={sB}>Split B</Tx>
        <LetterBar x={lerp(PX, 1160, sB)} y={lerp(BAR.y, 324, sB)} c={200} s={400} o={sB} />
        <LetterBar x={lerp(PX + 450, 1640, sB)} y={lerp(BAR.y, 324, sB)} c={200} s={0} o={sB} glow={S.lin('15.96s', 10)} />
        <Tx x={1385} y={372} s={24} c={C.dim} a="c" mono o={sB}>(200, 400)</Tx>
        <Tx x={1715} y={372} s={24} c={C.dim} a="c" mono o={sB}>(200, 0)</Tx>
        <Tx x={1715} y={286} s={26} c={C.green} w={800} a="c" at="15.96s">pure</Tx>
      </> : null}
      {/* s1: chords under the curves */}
      {S.on('s1') ? <>
        <Svg>
          {plots.map(({k, B}) => {
            const f = fnOf(k);
            const on = S.on(chordAt[k]);
            const cA = S.ease(chordAt[k], 14), cB = S.ease(chordAt[k], 14, 10);
            const a1 = cpt(B, 0.25, f(0.25)), a2 = cpt(B, 0.75, f(0.75)), b1 = cpt(B, 1 / 3, f(1 / 3)), b2 = cpt(B, 1, 0);
            const mid = cpt(B, 0.5, 0);
            const bowl = k !== 'mis' && S.on('40.08s') ? (() => {
              const pts = Array.from({length: 41}, (_, i) => { const p = 1 / 3 + (2 / 3) * i / 40; return cpt(B, p, f(p)); });
              return 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' L') + ` L${b1[0].toFixed(1)},${b1[1].toFixed(1)} Z`;
            })() : null;
            const pin = S.on('34.0s') ? S.lin('34.0s', 20) : 0;
            return (
              <g key={k} opacity={showP}>
                <CurveAxes B={B} yt={[]} />
                <path d={curvePath(B, k)} fill="none" stroke={CCOL[k]} strokeWidth={5} />
                {bowl ? <path d={bowl} fill={rgba(C.green, 0.25 * S.lin('40.08s', 12))} stroke="none" /> : null}
                <line x1={mid[0]} y1={B.y + B.h} x2={mid[0]} y2={B.y - 6} stroke={rgba(C.text, 0.35)} strokeWidth={2} strokeDasharray="6 6" />
                {on ? <circle cx={mid[0]} cy={cpt(B, 0.5, f(0.25))[1]} r={8} fill={C.bg} stroke={C.slate} strokeWidth={4} opacity={cA} /> : null}
                {on && cB > 0 ? <circle cx={mid[0]} cy={cpt(B, 0.5, 0.75 * f(1 / 3))[1]} r={8} fill={C.bg} stroke={C.green} strokeWidth={4} opacity={cB} /> : null}
                {on ? <>
                  <line x1={a1[0]} y1={a1[1]} x2={lerp(a1[0], a2[0], cA)} y2={lerp(a1[1], a2[1], cA)} stroke={C.slate} strokeWidth={5} />
                  <circle cx={a1[0]} cy={a1[1]} r={9} fill={C.slate} /><circle cx={a2[0]} cy={a2[1]} r={9} fill={C.slate} opacity={cA} />
                  {cB > 0 ? <>
                    <line x1={b1[0]} y1={b1[1]} x2={lerp(b1[0], b2[0], cB)} y2={lerp(b1[1], b2[1], cB)} stroke={C.green} strokeWidth={5} />
                    <circle cx={b1[0]} cy={b1[1]} r={9} fill={C.green} /><circle cx={b2[0]} cy={b2[1]} r={9} fill={C.green} opacity={cB} />
                  </> : null}
                </> : null}
                {pin > 0 ? <circle cx={b2[0]} cy={b2[1]} r={12 + 22 * pin} fill="none" stroke={C.green} strokeWidth={4} opacity={1 - 0.6 * pin} /> : null}
              </g>
            );
          })}
        </Svg>
        {plots.map(({k, B}) => {
          const f = fnOf(k);
          const yA = cpt(B, 0.5, f(0.25))[1], yB = cpt(B, 0.5, 0.75 * f(1 / 3))[1];
          const vA = sc.Ascore[k], vB = sc.Bscore[k];
          const mx = cpt(B, 0.5, 0)[0];
          return (
            <React.Fragment key={k}>
              <Tx x={B.x} y={B.y - 70} s={30} c={CCOL[k]} w={800} o={showP}>{k === 'mis' ? 'misclassification' : k === 'gini' ? 'Gini' : 'entropy'}</Tx>
              <Tx x={B.x} y={B.y + B.h + 6} s={22} mono c={C.dim} a="c" o={showP}>0</Tx>
              <Tx x={mx} y={B.y + B.h + 6} s={22} mono c={C.dim} a="c" o={showP}>1/2</Tx>
              <Tx x={B.x + B.w} y={B.y + B.h + 6} s={22} mono c={C.dim} a="c" o={showP}>1</Tx>
              {k === 'mis' ? <Pill x={mx} y={B.y + B.h + 44} a="c" s={26} c={C.text} at={chordAt[k]} d={16}>{`tie: A ${vA.toFixed(2)} = B ${vB.toFixed(2)}`}</Pill> : <>
                <Pill x={mx - 12} y={B.y + B.h + 44} a="r" s={26} c={C.slate} at={chordAt[k]} d={6}>{`A ${vA.toFixed(3)}`}</Pill>
                <Pill x={mx + 12} y={B.y + B.h + 44} s={26} c={C.green} at={chordAt[k]} d={18}>{`B ${vB.toFixed(3)}`}</Pill>
              </>}
            </React.Fragment>
          );
        })}
        <Tx x={1540} y={414} s={26} c={C.slate} w={700} o={showP}><span style={{display: 'inline-block', width: 34, height: 5, background: C.slate, verticalAlign: 'middle', marginRight: 10}} />split A</Tx>
        <Tx x={1710} y={414} s={26} c={C.green} w={700} o={showP}><span style={{display: 'inline-block', width: 34, height: 5, background: C.green, verticalAlign: 'middle', marginRight: 10}} />split B</Tx>
        <Tx x={960} y={950} s={30} c={C.dim} a="c" o={showP} out="40.08s">each split's score: its chord's height at the parent's share, p = 1/2</Tx>
        <Tx x={960} y={944} s={38} c={C.green} w={800} a="c" at="44.64s">grow with entropy or Gini</Tx>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F10 Impurity after a split (every letter carries its branch's impurity)
export const F10: React.FC = () => {
  const S = useS();
  const s25 = X.s25;
  const left = [0, 0, 0, 0, 0, 1, 1], right = [0, 1, 1];
  const LX = 360, RX = 860, TY = 520, SP = 74;
  const posTray = (g: number, i: number): [number, number] => g === 0 ? [LX - ((left.length - 1) * SP) / 2 + i * SP, TY] : [RX - ((right.length - 1) * SP) / 2 + i * SP, TY];
  const lift = S.ease('8.08s', 18), group = S.ease('9.12s', 16);
  const rowY = 726;
  const posRow = (g: number, i: number): [number, number] => { const k = g === 0 ? i : 7 + i; return [130 + k * 82 + (g === 1 ? 40 * group : 0), rowY]; };
  const dimL = 1 - 0.6 * S.lin('s2', 12);
  const br7 = S.lin('15.92s', 8) * (1 - S.lin('17.6s', 8)), br3 = S.lin('17.6s', 8);
  const rows = s25.splits;
  const RY = (i: number) => 360 + i * 160;
  return (
    <>
      <H color={C.violet}>Impurity after a split</H>
      <Illus x={1640} y={150} t="for example" at={0} d={8} />
      <div style={{opacity: dimL}}>
        <Svg>
          <Edge x1={560} y1={330} x2={LX} y2={TY - 50} p={S.lin(0, 12, 6)} />
          <Edge x1={620} y1={330} x2={RX} y2={TY - 50} p={S.lin(0, 12, 6)} />
        </Svg>
        <Tray x={590} y={286} w={640} h={86} ks={[0, 0, 0, 0, 0, 0, 1, 1, 1, 1]} r={18} gap={58} o={S.lin(0, 10)} />
        <Tx x={920} y={286} s={30} c={C.dim} w={700} mid o={S.lin(0, 10)}>6 <Ic k={0} s={0.7} />  4 <Ic k={1} s={0.7} /></Tx>
        <Tray x={LX} y={TY} w={560} h={92} ks={left} r={18} gap={SP} o={S.lin(0, 10, 8)} />
        <Tray x={RX} y={TY} w={260} h={92} ks={right} r={18} gap={SP} o={S.lin(0, 10, 10)} />
        <Pill x={LX} y={TY + 56} a="c" s={28} c={C.violet} at="4.64s">{`I = ${s25.splits[0].H[0].toFixed(3)}`}</Pill>
        <Pill x={RX} y={TY + 56} a="c" s={28} c={C.violet} at="4.64s" d={6}>{`I = ${s25.splits[0].H[1].toFixed(3)}`}</Pill>
        {/* tags */}
        {S.on('s1') ? [left, right].map((g, gi) => g.map((_, i) => {
          const a = posTray(gi, i), b = posRow(gi, i);
          const x = lerp(a[0], b[0], lift), y = lerp(a[1] - 84, b[1], lift);
          const br = gi === 0 ? br7 : br3;
          const v = s25.splits[0].H[gi];
          return <div key={`${gi}${i}`} style={{position: 'absolute', left: x - 37, top: y - 17, width: 74, height: 34, opacity: S.lin('s1', 8, (gi * 7 + i) * 1), background: PAPER, border: `2px solid ${br > 0 ? C.green : PAPER2}`, borderRadius: 5,
            color: INK, fontFamily: MONO, fontSize: 22, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.12 * br})`, boxShadow: br ? `0 0 0 5px ${rgba(C.green, 0.3 * br)}` : undefined}}>{v.toFixed(3)}</div>;
        })) : null}
        <Tx x={560} y={rowY + 34} s={30} c={C.text} w={700} a="c" at="8.08s" d={10} out="9.12s">average of the ten tags: <span style={{color: C.green, fontFamily: MONO}}>{s25.tagAvg.toFixed(3)}</span></Tx>
        <Tx x={130 + 3 * 82} y={rowY - 100} s={34} c={C.text} w={700} a="c" at="9.12s" d={6}><Frac n="7" d="10" /></Tx>
        <Tx x={130 + 8 * 82 + 40} y={rowY - 100} s={34} c={C.text} w={700} a="c" at="9.12s" d={6}><Frac n="3" d="10" /></Tx>
        <Tx x={560} y={rowY + 34} s={30} c={C.dim} w={600} a="c" at="9.12s" d={10}>{'7/10 × 0.863 + 3/10 × 0.918 = '}<span style={{color: C.green, fontFamily: MONO, fontWeight: 700}}>{s25.splits[0].I.toFixed(3)}</span></Tx>
        <Tx x={560} y={850} s={48} c={C.text} w={600} a="c" at="13.12s" style={{fontStyle: 'italic'}}><Mx t="I′_m = Σ_j " /><Frac n={<Mx t="N_mj" />} d={<Mx t="N_m" />} /><Mx t=" I_mj" /></Tx>
        <Tx x={130 + 3 * 82} y={rowY + 96} s={28} c={C.green} w={700} a="c" at="15.92s" out="17.6s">big branch: more tags</Tx>
        <Tx x={130 + 8 * 82 + 40} y={rowY + 96} s={28} c={C.green} w={700} a="c" at="17.6s" out="s2">tiny branch</Tx>
      </div>
      {/* s2: three candidate splits */}
      {S.on('s2') ? <>
        <Pill x={1410} y={226} a="c" s={30} c={C.text} at="s2">node: <Mx t={`I_m = ${s25.I.toFixed(3)}`} /></Pill>
        {rows.map((r: any, i: number) => {
          const chosen = i === 2 ? S.lin('21.76s', 10) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: 1060, top: RY(i) - 56, width: 700, height: 112, opacity: S.lin('s2', 10, 6 + i * 6), borderRadius: 18,
              background: rgba(C.panel2, 0.92), border: `3px solid ${chosen > 0 ? C.green : C.line}`, boxShadow: chosen ? `0 0 0 6px ${rgba(C.green, 0.25 * chosen)}` : undefined}}>
              <div style={{position: 'absolute', left: 24, top: 32, color: C.text, fontFamily: MONO, fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap'}}>
                {`${r.br[0][0] + r.br[0][1]} | ${r.br[1][0] + r.br[1][1]}`}
                <span style={{color: C.dim, fontSize: 24, marginLeft: 14}}>({r.br[0][0]}<Ic k={0} s={0.6} /> {r.br[0][1]}<Ic k={1} s={0.6} /> | {r.br[1][0]}<Ic k={0} s={0.6} /> {r.br[1][1]}<Ic k={1} s={0.6} />)</span>
              </div>
              <div style={{position: 'absolute', right: 24, top: 28, color: chosen > 0 ? C.green : C.text, fontFamily: MONO, fontSize: 36, fontWeight: 800}}><Mx t="I′ = " />{r.I.toFixed(3)}</div>
            </div>
          );
        })}
        <Tx x={1410} y={RY(2) + 76} s={30} c={C.green} w={800} a="c" at="21.76s">smallest: pick this one</Tx>
        <Svg>
          {S.on('26.08s') ? <g opacity={S.lin('26.08s', 6)}>
            <line x1={1820} y1={250} x2={1820} y2={lerp(250, RY(2) - 20, S.ease('26.08s', 18))} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
            <line x1={1600} y1={246} x2={1820} y2={246} stroke={C.green} strokeWidth={4} opacity={S.lin('26.08s', 6)} />
            <line x1={1770} y1={RY(2)} x2={1820} y2={RY(2)} stroke={C.green} strokeWidth={4} opacity={S.ease('26.08s', 18) > 0.95 ? 1 : 0} />
            {S.ease('26.08s', 18) > 0.95 ? <polygon points={`1820,${RY(2) - 4} 1806,${RY(2) - 30} 1834,${RY(2) - 30}`} fill={C.green} /> : null}
          </g> : null}
        </Svg>
        <Tx x={1836} y={RY(1)} s={30} c={C.green} w={800} mid at="26.08s" d={10} style={{transform: 'translate(0, -50%) rotate(90deg)', transformOrigin: '0 50%'}}>drop</Tx>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F11 Pause: which split? (blocks whose area is the score)
export const F11: React.FC = () => {
  const S = useS();
  const W = 560, BH = 220, BASE = 902, AX = 180, BX = 1060;
  const k1 = (k: string, d = 0) => S.on('s1', 3) ? S.ease(k, 18, d) : 0;
  const aL = k1('30.83s'), aR = k1('41.23s'), bB = k1('44.59s'), join = k1('44.59s', 22);
  const merge = k1('51.31s', 0);
  const win = S.lin('53.31s', 10);
  const aw = 6 / 8 * W, ah = X.H.p23 * BH;
  // A's total block: area kept, width grows to the full baseline, then sits beside B's slab
  const tw = lerp(aw, W, merge), th = lerp(ah, X.p1.A * BH, merge), tx = lerp(AX, BX - W - 40, merge);
  const bh = X.H.p14 * BH;
  return (
    <>
      <PauseTicks />
      <H color={C.gold}>Your turn: which split?</H>
      <Tray x={960} y={268} w={460} h={84} ks={[0, 0, 0, 0, 1, 1, 1, 1]} r={17} gap={50} o={S.lin('1.92s', 10)} />
      <Tx x={AX - 40} y={372} s={32} c={win > 0 ? C.green : C.text} w={800} mid at="4.96s">Split A</Tx>
      <Tray x={AX + 230} y={444} w={340} h={84} ks={[0, 0, 0, 0, 1, 1]} r={17} gap={50} o={S.lin('4.96s', 10)} c={win > 0 ? C.green : C.slate} glow={win} />
      <Tray x={AX + 500} y={444} w={150} h={84} ks={[1, 1]} r={17} gap={50} o={S.lin('4.96s', 10, 4)} c={win > 0 ? C.green : C.slate} glow={win} />
      <Tx x={BX - 40} y={372} s={32} c={C.text} w={800} mid at="10.8s">Split B</Tx>
      <Tray x={BX + 150} y={444} w={250} h={84} ks={[0, 0, 0, 1]} r={17} gap={50} o={S.lin('10.8s', 10)} />
      <Tray x={BX + 450} y={444} w={250} h={84} ks={[0, 1, 1, 1]} r={17} gap={50} o={S.lin('10.8s', 10, 4)} />
      <Tx x={960} y={526} s={40} c={C.text} w={700} a="c" at="15.2s">Which leaves less entropy?</Tx>
      <Pill x={800} y={594} a="c" s={30} c={C.violet} at="18.72s">H(2/3) = 0.918</Pill>
      <Pill x={1120} y={594} a="c" s={30} c={C.violet} at="22.64s">H(1/4) = 0.811</Pill>
      <Ring x={1760} y={160} />
      {/* after the pause: area = share × entropy */}
      {S.on('s1', 3) ? <>
        <Svg>
          <line x1={AX} y1={BASE} x2={AX + W} y2={BASE} stroke={C.slate} strokeWidth={4} opacity={S.lin('s1', 8, 3)} />
          <line x1={BX} y1={BASE} x2={BX + W} y2={BASE} stroke={C.slate} strokeWidth={4} opacity={S.lin('s1', 8, 3)} />
          {aL > 0 ? <rect x={tx} y={BASE - th * aL} width={tw} height={th * aL} fill={rgba(win > 0 ? C.green : C.violet, 0.35)} stroke={win > 0 ? C.green : C.violet} strokeWidth={3} /> : null}
          {aR > 0 && merge < 1 ? <line x1={AX + aw + 4} y1={BASE - 3} x2={AX + aw + 4 + (W / 4 - 4) * aR} y2={BASE - 3} stroke={C.violet} strokeWidth={8} opacity={1 - merge} /> : null}
          {bB > 0 ? <>
            <rect x={BX} y={BASE - bh * bB} width={W / 2 - 8 * (1 - join)} height={bh * bB} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3} />
            <rect x={BX + W / 2 + 8 * (1 - join)} y={BASE - bh * bB} width={W / 2 - 8 * (1 - join)} height={bh * bB} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3} />
          </> : null}
        </Svg>
        <Tx x={960} y={646} s={28} c={C.dim} a="c" at="s1" d={3}>each branch a block: width = its share, height = its entropy, area = its part of the score</Tx>
        <Tx x={AX + aw / 2} y={BASE + 8} s={28} c={C.text} w={700} mono a="c" at="34.91s" out="51.31s">6/8</Tx>
        <Tx x={AX + aw + 10} y={BASE - ah} s={26} c={C.violet} w={700} mono at="30.83s" d={10} out="51.31s">0.918 tall</Tx>
        <Tx x={tx + tw / 2} y={BASE - th / 2} s={38} c={C.text} w={800} mono a="c" mid at="38.95s">{X.p1.A.toFixed(3)}</Tx>
        <Tx x={AX + aw + W / 8} y={BASE + 8} s={28} c={C.text} w={700} mono a="c" at="41.23s" out="51.31s">2/8</Tx>
        <Tx x={AX + aw + W / 8} y={BASE - 50} s={34} c={C.violet} w={800} mono a="c" at="43.15s" out="51.31s">0</Tx>
        <Tx x={BX + W / 2} y={BASE - bh / 2} s={38} c={C.text} w={800} mono a="c" mid at="48.67s">{X.p1.B.toFixed(3)}</Tx>
        <Tx x={BX + W / 4} y={BASE + 8} s={28} c={C.text} w={700} mono a="c" at="44.59s" d={10} out="48.67s">4/8</Tx>
        <Tx x={BX + 3 * W / 4} y={BASE + 8} s={28} c={C.text} w={700} mono a="c" at="44.59s" d={10} out="48.67s">4/8</Tx>
        <Tx x={BX + W / 2} y={BASE + 8} s={28} c={C.dim} w={600} a="c" at="48.67s">B: 0.811 on both sides</Tx>
        <Tx x={tx + tw / 2} y={BASE + 8} s={28} c={win > 0 ? C.green : C.dim} w={700} a="c" at="51.31s">{win > 0 ? 'A wins: lopsided, with a pure branch' : 'A: 6/8 × 0.918 + 2/8 × 0'}</Tx>
      </> : null}
    </>
  );
};
