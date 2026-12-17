// Scenes for section 1: What Lean is, and how you talk to it (S1-1 … S1-5)
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Card} from '../kit';
import {Fx, Illus} from '../fx';
import {Editor, Cap, typed, lerp, clamp01, txt, Tick, Icon, Burner, INK, mix} from '../motifs';

// ---------------------------------------------------------------- S1-1 · Two doors into one language (one kitchen, two doors, one pantry)
export const F03: React.FC = () => {
  const S = useS();
  const push = S.on('31.96s') ? S.ease('31.96s', 26) : 0;
  const swing = S.on('31.96s') ? S.ease('31.96s', 22) : 0;
  const bright = S.on('22.24s') ? S.ease('22.24s', 14) : 0;
  const ring = S.on('28.72s') ? Math.sin(Math.PI * S.lin('28.72s', 26)) : 0;
  const shut = S.on('31.96s') ? S.lin('31.96s', 14) : 0;
  const RX0 = 900, RX1 = 1660, RY0 = 330, RY1 = 860, D0 = 540, D1 = 680; // room and door gap
  const shelfO = S.on('14.00s') ? S.ease('14.00s', 16) : 0;
  const lO = S.on('17.96s') ? S.ease('17.96s', 14) : 0, rO = S.on('18.48s') ? S.ease('18.48s', 14) : 0;
  const plan = S.on('s1') ? S.ease('s1', 18) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${RX0}px ${(D0 + D1) / 2}px`, transform: `scale(${1 + 0.09 * push})`}}>
      <H color={C.slate}>Two doors into one language</H>
      <In at="1.44s" x={100} y={300} w={620} dim="s1">
        <Card color={C.slate} pad="30px 36px">
          <div style={txt(68, 800)}>Lean</div>
          <div style={{...txt(32, 500, C.dim), marginTop: 6}}>an interactive theorem prover</div>
          <div style={{marginTop: 30}}>
            {['proof step 1', 'proof step 2', 'proof step 3'].map((p, i) => (
              <In key={i} at="4.48s" d={i * 4} x={0} y={0} w={500} style={{position: 'relative'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 20, height: 62, borderTop: `1px solid ${rgba(C.slate, 0.3)}`}}>
                  <div style={txt(30, 500, C.slate, true)}>{p}</div>
                  <div style={{position: 'relative', width: 40, height: 40}}><Tick x={0} y={0} at="6.56s" d={i * 6} s={36} /></div>
                </div>
              </In>
            ))}
          </div>
        </Card>
      </In>
      {S.on('4.48s') && !S.on('s1') ? <Illus x={100} y={720} at="4.48s" /> : null}
      {plan > 0 ? (
        <Svg>
          <g opacity={plan}>
            {/* walls, with a gap for a door on each side */}
            <path d={`M${RX0},${D0} L${RX0},${RY0} L${RX1},${RY0} L${RX1},${D0} M${RX1},${D1} L${RX1},${RY1} L${RX0},${RY1} L${RX0},${D1}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="square" />
            <rect x={RX0} y={RY0} width={RX1 - RX0} height={RY1 - RY0} fill={rgba(INK, 0.025)} />
          </g>
          {shelfO > 0 ? (
            <g opacity={shelfO}>
              <rect x={1080} y={RY0 + 12} width={400} height={46} rx={4} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={3} />
              {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={1100 + i * 64} y={RY0 + 18} width={42} height={34} rx={8} fill="#1b1e24" stroke={rgba(C.teal, 0.8)} strokeWidth={2.5} />)}
              <text x={1280} y={RY0 + 100} textAnchor="middle" fill={C.teal} fontFamily={FONT} fontWeight={700} fontSize={32}>dependent type theory</text>
              <text x={1280} y={RY0 + 136} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={500} fontSize={24}>the pantry</text>
            </g>
          ) : null}
          {/* door highlights (s2) */}
          {ring > 0 ? <>
            <rect x={RX0 - 22} y={D0 - 10} width={44} height={D1 - D0 + 20} rx={8} fill="none" stroke={C.blue} strokeWidth={4} opacity={ring} />
            <rect x={RX1 - 22} y={D0 - 10} width={44} height={D1 - D0 + 20} rx={8} fill="none" stroke={C.green} strokeWidth={4} opacity={ring} />
          </> : null}
          {lO > 0 ? (
            <g opacity={lO}>
              {/* the programs door: a leaf hinged at the top of the gap, swinging into the room */}
              <path d={`M${RX0},${D0} A${D1 - D0},${D1 - D0} 0 0 1 ${RX0 + (D1 - D0)},${D0 + 0.001}`} fill="none" stroke={rgba(C.blue, 0.35)} strokeWidth={2} strokeDasharray="6 8" opacity={swing} />
              <line x1={RX0} y1={D0} x2={RX0 + Math.sin(swing * Math.PI / 2) * (D1 - D0)} y2={D0 + Math.cos(swing * Math.PI / 2) * (D1 - D0)} stroke={mix(C.blue, '#cfe2ff', bright)} strokeWidth={9 + 4 * bright} strokeLinecap="round" />
              {bright > 0 ? <line x1={RX0} y1={D0} x2={RX0 + Math.sin(swing * Math.PI / 2) * (D1 - D0)} y2={D0 + Math.cos(swing * Math.PI / 2) * (D1 - D0)} stroke={rgba(C.blue, 0.35 * bright)} strokeWidth={30} strokeLinecap="round" /> : null}
              <text x={RX0 - 30} y={(D0 + D1) / 2 + 12} textAnchor="end" fill={C.blue} fontFamily={FONT} fontWeight={800} fontSize={40}>programs</text>
            </g>
          ) : null}
          {rO > 0 ? (
            <g opacity={rO * (1 - 0.6 * shut)}>
              <line x1={RX1} y1={D0} x2={RX1} y2={D1} stroke={C.green} strokeWidth={9} strokeLinecap="round" />
              <text x={RX1 + 30} y={(D0 + D1) / 2 + 12} fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={40}>proofs</text>
            </g>
          ) : null}
          <Arrow x1={1230} y1={RY0 + 150} x2={RX0 + 40} y2={(D0 + D1) / 2} bend={-60} at="19.72s" color={C.teal} w={4} dash />
          <Arrow x1={1330} y1={RY0 + 150} x2={RX1 - 40} y2={(D0 + D1) / 2} bend={60} at="19.72s" color={C.teal} w={4} dash />
        </Svg>
      ) : null}
      <Cap at="19.72s" x={RX0} y={760} w={RX1 - RX0} center s={30} c={C.dim}>programs and proofs: the same stuff</Cap>
      <Cap at="25.64s" x={RX0} y={900} w={RX1 - RX0} center s={36} plain w8={700}>Lean is largely written in Lean</Cap>
      {plan > 0 ? <Illus x={RX1 - 170} y={RY0 - 46} at="s1" /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- S1-2 · Four words for Lean (mise en place: four ramekins)
const RAM = [340, 760, 1180, 1600];
const Ramekin: React.FC<{cx: number; y: number; part: 'back' | 'front'; c?: string; o?: number}> = ({cx, y, part, c = INK, o = 1}) => part === 'back'
  ? <ellipse cx={cx} cy={y} rx={150} ry={30} fill="#111318" stroke={rgba(c, 0.8)} strokeWidth={3} opacity={o} />
  : <g opacity={o}>
      <path d={`M${cx - 150},${y} L${cx - 132},${y + 120} Q${cx},${y + 148} ${cx + 132},${y + 120} L${cx + 150},${y} Q${cx},${y + 30} ${cx - 150},${y} Z`} fill="#1d2027" stroke={c} strokeWidth={3} strokeLinejoin="round" />
      {[0.25, 0.5, 0.75].map(t => <line key={t} x1={cx - 150 + 300 * t} y1={y + 22} x2={cx - 150 + 300 * t + (t - 0.5) * -20} y2={y + 126} stroke={rgba(c, 0.25)} strokeWidth={2} />)}
    </g>;
const Drop: React.FC<{x: number; y: number; at: string; d?: number; c: string; t: string; mono?: boolean; s?: number}> = ({x, y, at, d = 0, c, t, mono = true, s = 30}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 11, stiffness: 150});
  return <div style={{position: 'absolute', left: x, top: y - (1 - p) * 160, opacity: Math.min(1, p * 2), ...txt(s, 700, c, mono), background: mix(C.bg, c, 0.18), border: `2.5px solid ${c}`, borderRadius: 10, padding: '2px 14px'}}>{t}</div>;
};
export const F04: React.FC = () => {
  const S = useS();
  const RY = 470;
  const words: [string, string, string][] = [['Strict', C.text, 's1'], ['Pure', C.green, 's2'], ['Functional', C.blue, 's3'], ['Dependent types', C.teal, '27.44s']];
  const crack = S.on('31.92s') ? S.ease('31.92s', 16) : 0;
  const panLit = S.on('9.48s') ? S.ease('9.48s', 14) : 0;
  return (
    <>
      <H color={C.blue}>Four words for Lean</H>
      <In at="3.04s" x={0} y={0} from="fade">
        <Svg>{RAM.map(cx => <Ramekin key={cx} cx={cx} y={RY} part="back" />)}</Svg>
      </In>
      {/* contents, behind each ramekin's front */}
      <Drop x={RAM[0] - 90} y={RY - 34} at="7.28s" c={C.gold} t="2 + 3" s={26} />
      <Drop x={RAM[0] + 20} y={RY - 30} at="7.28s" d={5} c={C.gold} t="7" s={26} />
      <Drop x={RAM[2] - 110} y={RY - 32} at="s3" d={6} c={C.gold} t="1" />
      <Drop x={RAM[2] + 50} y={RY - 32} at="s3" d={10} c={C.gold} t={'"a"'} />
      <Drop x={RAM[2] - 30} y={RY - 34} at="21.20s" c={C.blue} t="f" />
      <In at="3.04s" x={0} y={0} from="fade">
        <Svg>{RAM.map(cx => <Ramekin key={cx} cx={cx} y={RY} part="front" />)}</Svg>
      </In>
      {words.map(([w, c, k], i) => (
        <In key={i} at={k} x={RAM[i] - 200} y={RY - 150} w={400} from="down">
          <div style={{textAlign: 'center', ...txt(50, 800, c)}}>{w}</div>
        </In>
      ))}
      {/* 1 · strict: the arguments are in before the pan lights */}
      {S.on('9.48s') ? (
        <Svg>
          <g opacity={0.4 + 0.6 * panLit}>
            <Burner cx={RAM[0]} cy={770} r={110} lit={panLit} />
            <path d={`M${RAM[0] - 130},${710} L${RAM[0] - 115},${746} L${RAM[0] + 115},${746} L${RAM[0] + 130},${710}`} fill="#1b1e24" stroke={mix(INK, C.gold, panLit)} strokeWidth={3.5} strokeLinejoin="round" />
            <line x1={RAM[0] + 130} y1={718} x2={RAM[0] + 210} y2={702} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        </Svg>
      ) : null}
      <Cap at="9.48s" x={RAM[0] - 190} y={810} w={380} center s={38} c={C.gold}>arguments first</Cap>
      <Cap at="9.48s" d={10} x={RAM[0] - 190} y={862} w={380} center s={30} c={C.dim}>then the body</Cap>
      {/* 2 · pure */}
      <Cap at="14.40s" x={RAM[1] - 190} y={690} w={380} center s={38} c={C.green}>nothing changes quietly</Cap>
      {/* 3 · functional */}
      <Cap at="21.20s" x={RAM[2] - 190} y={690} w={380} center s={38} c={C.blue}>functions are values</Cap>
      <Cap at="21.20s" d={8} x={RAM[2] - 190} y={790} w={380} center s={30} c={C.dim}>the same size as the rest</Cap>
      {/* 4 · dependent types: a type chip cracks open on an expression; an expression computes a type */}
      {S.on('31.92s') ? (
        <div style={{position: 'absolute', left: RAM[3] - 160, top: 690, width: 320, height: 64, opacity: S.lin('31.92s', 8)}}>
          <div style={{position: 'absolute', left: 160 - 60 - 70 * crack, top: 0, width: 60, height: 60, ...txt(30, 700, C.teal, true), background: mix(C.bg, C.teal, 0.2), border: `2.5px solid ${C.teal}`, borderRadius: '10px 0 0 10px', borderRight: `2px dashed ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 4, boxSizing: 'border-box'}}>Ty</div>
          <div style={{position: 'absolute', left: 160 + 70 * crack, top: 0, width: 60, height: 60, ...txt(30, 700, C.teal, true), background: mix(C.bg, C.teal, 0.2), border: `2.5px solid ${C.teal}`, borderRadius: '0 10px 10px 0', borderLeft: `2px dashed ${C.teal}`, display: 'flex', alignItems: 'center', paddingLeft: 4, boxSizing: 'border-box'}}>pe</div>
          <div style={{position: 'absolute', left: 0, width: 320, top: 8, textAlign: 'center', ...txt(30, 700, C.gold, true), opacity: crack}}>n + 1</div>
        </div>
      ) : null}
      <Cap at="31.92s" x={RAM[3] - 190} y={780} w={380} center s={30} c={C.dim}>types can contain programs</Cap>
      {S.on('33.68s') ? <>
        <In at="33.68s" x={RAM[3] - 170} y={850} from="fade"><div style={{...txt(30, 700, C.gold, true), border: `2.5px solid ${C.gold}`, borderRadius: 10, padding: '4px 12px', background: mix(C.bg, C.gold, 0.15)}}>f n</div></In>
        <In at="33.68s" d={6} x={RAM[3] + 70} y={850} from="fade"><div style={{...txt(30, 700, C.teal, true), border: `2.5px solid ${C.teal}`, borderRadius: 10, padding: '4px 12px', background: mix(C.bg, C.teal, 0.15)}}>Type</div></In>
        <Svg><Arrow x1={RAM[3] - 60} y1={876} x2={RAM[3] + 60} y2={876} at="33.68s" color={C.text} w={4} /></Svg>
      </> : null}
      <Illus x={100} y={960} at="3.04s" />
    </>
  );
};

// ---------------------------------------------------------------- S1-3 · Pure: unless the type says so (exposure: the dark corners lit)
export const F05: React.FC = () => {
  const S = useS();
  const a = S.at('15.52s'), b = S.at('18.24s');
  const fxOn = S.f >= a && S.f < b;
  const up = clamp01((S.f - a) / 32), down = clamp01((S.f - a - 40) / Math.max(1, b - a - 44));
  const stops = Math.max(0, Math.min(5, 1.5 * up * (1 - down)));
  const dark = S.on('5.44s') ? S.lin('5.44s', 14) * (1 - clamp01((S.f - a) / 40)) : 0;
  const cut = S.on('18.24s') ? S.ease('18.24s', 12) : 0;
  const gone = S.on('22.72s') ? S.lin('22.72s', 12) : 0;
  const iconsO = S.on('7.92s') ? 1 - gone : 0;
  const CX = 760, CY = 470, CW = 400, CH = 150;
  const ICONS: {k: 'file' | 'mail' | 'db'; x: number; y: number; at: string}[] = [
    {k: 'file', x: 260, y: 545, at: '7.92s'}, {k: 'mail', x: 1640, y: 330, at: '9.52s'}, {k: 'db', x: 1640, y: 820, at: '10.96s'},
  ];
  const ox = (ic: typeof ICONS[0]) => (ic.x < CX ? CX : CX + CW);
  const scene = (
    <>
      <Svg>
        {ICONS.map((ic, i) => {
          if (!S.on(ic.at)) return null;
          const p = S.ease(ic.at, 12);
          const x0 = ox(ic), y0 = CY + CH / 2;
          const mx = lerp(x0, ic.x, 0.5), my = lerp(y0, ic.y, 0.5);
          const gap = 26 * cut;
          const L = Math.hypot(ic.x - x0, ic.y - y0), ux = (ic.x - x0) / L, uy = (ic.y - y0) / L;
          return (
            <g key={i} opacity={p * (1 - gone)}>
              <line x1={x0} y1={y0} x2={lerp(x0, mx - ux * gap, p)} y2={lerp(y0, my - uy * gap, p)} stroke={rgba(C.slate, 0.7)} strokeWidth={3} strokeDasharray="4 7" />
              <line x1={mx + ux * gap} y1={my + uy * gap} x2={lerp(mx, ic.x - ux * 70, p)} y2={lerp(my, ic.y - uy * 70, p)} stroke={rgba(C.slate, 0.7)} strokeWidth={3} strokeDasharray="4 7" />
              <Icon k={ic.k} x={ic.x} y={ic.y} s={100} c={mix(C.slate, C.red, cut * 0.6)} />
            </g>
          );
        })}
      </Svg>
      {ICONS.map((ic, i) => <Tick key={i} x={ic.x + 50} y={ic.y - 80} at="18.24s" d={i * 4} ok={false} s={48} o={1 - gone} />)}
      <In at="5.44s" x={CX} y={CY} w={CW} h={CH} from="pop">
        <Card color={C.slate} pad="22px 30px">
          <div style={txt(26, 600, C.dim)}>a function call</div>
          <div style={{...txt(50, 700, C.text, true), marginTop: 8}}>f x</div>
        </Card>
      </In>
      <Cap at="13.04s" x={CX} y={CY + CH + 24} w={CW} center s={38} c={C.red} plain w8={700} out="22.72s">side effects</Cap>
    </>
  );
  return (
    <>
      <H color={C.green}>Pure: unless the type says so</H>
      <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [exposure({stops})] : []}>
        {scene}
        {dark > 0 ? <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 620px 360px at 50% 50%, transparent 30%, rgba(4,5,8,0.82) 100%)', opacity: dark, pointerEvents: 'none'}} /> : null}
      </Fx>
      {/* s2: the type says so */}
      {S.on('22.72s') ? (
        <In at="22.72s" x={CX - 20} y={CY - 112} w={CW + 40} from="down">
          <div style={{boxSizing: 'border-box', width: '100%', border: `2.5px solid ${C.teal}`, borderRadius: 12, background: mix(C.bg, C.teal, 0.14), padding: '8px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span style={txt(30, 700, C.teal)}>its type says so</span>
            <svg width={150} height={60}>
              <Icon k="file" x={24} y={30} s={40} c={rgba(C.slate, 0.8)} />
              <Icon k="mail" x={76} y={30} s={40} c={rgba(C.slate, 0.8)} />
              <Icon k="db" x={128} y={30} s={40} c={rgba(C.slate, 0.8)} />
            </svg>
          </div>
        </In>
      ) : null}
      <In at="25.68s" x={1260} y={CY} w={CW} h={CH} from="pop">
        <Card color={C.teal} pad="22px 30px">
          <div style={txt(26, 600, C.dim)}>a function whose type is</div>
          <div style={{...txt(46, 700, C.teal, true), marginTop: 8}}>Nat → Nat</div>
        </Card>
      </In>
      {S.on('25.68s') ? <Illus x={1260} y={CY - 50} t="for example" at="25.68s" /> : null}
      {S.on('27.76s') ? (
        <div style={{position: 'absolute', left: 1430, top: CY + CH - 40 + 100 * S.ease('27.76s', 20), opacity: S.lin('27.76s', 8), ...txt(48, 800, C.gold, true), border: `3px solid ${C.gold}`, borderRadius: 12, padding: '2px 18px', background: mix(C.bg, C.gold, 0.15)}}>8</div>
      ) : null}
      <Cap at="28.96s" x={1260} y={CY + CH + 150} w={CW} center s={38} c={C.green} plain w8={700}>it does only that</Cap>
      {S.on('5.44s') ? <Illus x={100} y={960} at="5.44s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-4 · Four tools (a utensil drawer)
export const F06: React.FC = () => {
  const S = useS();
  const p = S.on('1.84s') ? S.ease('1.84s', 22) : 0;
  const X0 = 140, X1 = 1780, Y0 = 290, Y1 = 900, cw = (X1 - X0) / 4;
  const comps: {chip: string; mono: boolean; at: string; gl: string; glAt: string; an: string; anAt: string}[] = [
    {chip: 'elan', mono: true, at: 's1', gl: 'installs and switches Lean versions', glAt: '6.08s', an: 'like rustup', anAt: '7.20s'},
    {chip: 'lake', mono: true, at: '9.28s', gl: 'builds projects, fetches dependencies', glAt: '11.84s', an: 'like cargo or make', anAt: '12.72s'},
    {chip: 'lean', mono: true, at: 's2', gl: 'checks and compiles files', glAt: 's2', an: 'usually run for you', anAt: '17.72s'},
    {chip: 'editor plugin', mono: false, at: '19.68s', gl: "shows Lean's feedback as you type", glAt: '22.72s', an: 'VS Code, Emacs', anAt: '20.88s'},
  ];
  return (
    <>
      <H color={C.blue}>Four tools</H>
      {p > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: Math.min(1, p * 1.5), transformOrigin: '960px 300px', transform: `translateY(${(1 - p) * -180}px) scale(${0.92 + 0.08 * p})`}}>
          <Svg>
            <path d={`M${X0 + 40},${Y0} L${X1 - 40},${Y0} L${X1},${Y1} L${X0},${Y1} Z`} fill="#1a1d23" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            {[1, 2, 3].map(i => <line key={i} x1={X0 + 40 + i * (X1 - X0 - 80) / 4} y1={Y0} x2={X0 + i * cw} y2={Y1} stroke={rgba(INK, 0.6)} strokeWidth={3} />)}
            <rect x={X0 - 10} y={Y1} width={X1 - X0 + 20} height={70} rx={8} fill="#22262e" stroke={INK} strokeWidth={4} />
            <rect x={860} y={Y1 + 24} width={200} height={20} rx={10} fill="none" stroke={INK} strokeWidth={3} />
          </Svg>
        </div>
      ) : null}
      {comps.map((c, i) => {
        const cx = X0 + i * cw + cw / 2;
        return (
          <React.Fragment key={i}>
            <In at={c.at} x={cx - 190} y={340} w={380} from="pop">
              <div style={{textAlign: 'center'}}><span style={{...txt(42, 700, C.blue, c.mono), background: mix(C.bg, C.blue, 0.18), border: `2.5px solid ${C.blue}`, borderRadius: 999, padding: '6px 26px'}}>{c.chip}</span></div>
            </In>
            <Cap at={c.glAt} x={cx - 180} y={i === 3 ? 620 : 470} w={360} center s={32} plain>{c.gl}</Cap>
            <Cap at={c.anAt} x={cx - 180} y={i === 3 ? 480 : 640} w={360} center s={30} c={C.slate}>{c.an}</Cap>
          </React.Fragment>
        );
      })}
      {p > 0 ? <Illus x={X0} y={Y1 + 90} at="1.84s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-5 · The editor is the REPL (the answer turns from underneath to beside)
export const F07: React.FC = () => {
  const S = useS();
  const turn = S.on('8.64s') ? S.ease('8.64s', 14) : 0;
  const EX = 100, EW = 880, IX = EX + EW + 14, s = 36;
  const l1 = typed(S, '#eval 1 + 2', '10.56s');
  const l2 = typed(S, '#eval String.append "Hello, " "Lean!"', '18.32s');
  const fold = S.on('32.72s') ? S.ease('32.72s', 18) : 0;
  const bs = typed(S, '\\alpha', '29.12s');
  return (
    <>
      <H color={C.blue}>The editor is the REPL</H>
      {/* the terminal (sketch), hinged on its left edge */}
      {turn < 1 ? (
        <div style={{position: 'absolute', left: IX, top: 300, width: 560, perspective: 1400}}>
          <In at="1.36s" x={0} y={0} w={560} from="fade">
            <div style={{transformOrigin: 'left center', transform: `rotateY(${turn * 90}deg)`, opacity: 1 - turn * 0.6}}>
              <div style={{boxSizing: 'border-box', width: 560, borderRadius: 14, background: '#0c0e12', border: `2px solid ${rgba(C.slate, 0.6)}`, padding: '16px 26px 24px'}}>
                <div style={{...txt(24, 700, C.slate), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12}}>a REPL</div>
                <div style={txt(36, 500, C.slate, true)}>&gt; 1 + 2</div>
                {S.on('5.36s') ? <div style={{...txt(36, 700, C.text, true), opacity: S.lin('5.36s', 8)}}>3</div> : null}
                {S.on('5.36s') ? <div style={{...txt(36, 500, C.slate, true), opacity: S.lin('5.36s', 8, 6)}}>&gt; _</div> : null}
              </div>
            </div>
          </In>
          {!S.on('8.64s') ? <Illus x={0} y={-46} t="sketch" at="1.36s" /> : null}
        </div>
      ) : null}
      <Editor x={EX} y={300} w={EW} s={s} at="8.64s" from="left"
        lines={[l1 || ' ', {t: l2 || ' ', at: '18.32s'}]}
        info={{w: 560, at: S.at('8.64s', 12), titleAt: '17.04s', reps: [{line: 1, at: '14.72s', t: '3'}, {line: 2, at: '19.92s', t: '"Hello, Lean!"'}]}} />
      <Cap at="14.72s" x={IX} y={540} w={560} s={30} c={C.dim}>the answer appears beside the line</Cap>
      {/* s2: the tip strip */}
      <In at="s2" x={100} y={700} w={1720} h={260} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 20, background: rgba(C.gold, 0.06), border: `2px solid ${rgba(C.gold, 0.45)}`, position: 'relative'}}>
          <div style={{position: 'absolute', left: 30, top: 18, ...txt(24, 700, C.gold), letterSpacing: 2, textTransform: 'uppercase'}}>tip: typing symbols</div>
        </div>
      </In>
      {S.on('29.12s') ? (
        <div style={{position: 'absolute', left: 180, top: 790, height: 110, display: 'flex', alignItems: 'center'}}>
          {bs.split('').map((ch, i) => {
            const n = 6, dx = (2.5 - i) * 48 * fold;
            return <span key={i} style={{display: 'inline-block', ...txt(80, 500, C.text, true), transform: `translateX(${dx}px) scale(${1 - 0.6 * fold})`, opacity: 1 - fold}}>{ch}</span>;
          })}
          {fold > 0 ? <span style={{position: 'absolute', left: 2.5 * 48 + 4, top: 0, ...txt(96, 700, C.gold, true), lineHeight: '110px', fontFamily: FONT, opacity: fold, transform: `scale(${0.4 + 0.6 * fold})`}}>α</span> : null}
        </div>
      ) : null}
      <In at="26.00s" x={1520} y={760} from="pop"><div style={txt(150, 600, C.gold)}>α</div></In>
      <Cap at="33.44s" x={640} y={810} w={780} center s={44} plain w8={700}>a backslash and a name</Cap>
    </>
  );
};
void MONO;
