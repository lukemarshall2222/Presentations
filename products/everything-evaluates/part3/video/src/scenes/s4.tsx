// Scenes for section 4: Letting Lean find the type (S4-1 … S4-4)
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {LeanCard, Info, Nope, paintLean} from '../lean';
import {Fx, Illus} from '../fx';
import {lerp, clamp01, txt, Cap, Beads, useP, cg, ColBox, Plac, Banner} from '../motifs';

type K = string | number;

/** A dark code panel in the LeanCard look, for lines this video animates itself (local children). */
const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', boxSizing: 'border-box'}}>{children}</div>
);
/** The placard reader's camera frame (corner brackets), SVG. */
const Reader: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string}> = ({x, y, w, h, o = 1, c = C.blue}) => {
  const k = 22;
  return (
    <g opacity={o} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round">
      <path d={`M${x},${y + k} L${x},${y} L${x + k},${y}`} /><path d={`M${x + w - k},${y} L${x + w},${y} L${x + w},${y + k}`} />
      <path d={`M${x},${y + h - k} L${x},${y + h} L${x + k},${y + h}`} /><path d={`M${x + w - k},${y + h} L${x + w},${y + h} L${x + w},${y + h - k}`} />
      <rect x={x} y={y} width={w} height={h} fill={rgba(c, 0.06)} stroke="none" />
    </g>
  );
};

// ---------------------------------------------------------------- S4-1
const DEF_OLD = 'def replaceX (α : Type) (point : PPoint α) (newX : α) : PPoint α :=';
const DEF_NEW = 'def replaceX {α : Type} (point : PPoint α) (newX : α) : PPoint α :=';
export const F15: React.FC = () => {
  const {S, e, l} = useP();
  const curly = S.on('18.40s');
  const gd = cg(100, 250, 28);
  const braceGlow = S.on('18.40s') ? 1 - 0.6 * l('18.40s', 30, 20) : 0;
  // the two call lines, on their own layer
  const PX = 100, PY = 440, PW = 1100, PH = 150, s = 36, cw = s * 0.6, padL = 30;
  const colX = (c: number) => padL + c * cw;
  const close = e('23.04s', 14);
  const keyOn = S.on('22.56s') && !S.on('23.80s');
  const ringO = S.on('1.84s') ? S.lin('1.84s', 10) * (1 - l('22.56s', 8)) : 0;
  const arrO = (k: string) => (S.on(k) ? S.lin(k, 10) * (1 - l('22.56s', 8)) : 0);
  const L1y = 22, L2y = 22 + s * 1.5;
  const seg = (t: string, k: string, w: number) => <span key={k} style={{display: 'inline-block', width: w, overflow: 'hidden', whiteSpace: 'pre', verticalAlign: 'top'}}>{paintLean(t, k)}</span>;
  // reader over natOrigin
  const nx0 = PX + colX(lerp(19, 15, close)), nW = 9 * cw;
  const look = e('25.80s', 30);
  const rx = lerp(nx0 - 260, nx0 - 12, look);
  const tag = e('29.60s', 12);
  return (
    <>
      <H color={C.blue} at="0.00s">Let Lean work out the type</H>
      <LeanCard x={100} y={250} w={1260} s={28} at="17.04s" lines={[curly ? DEF_NEW : DEF_OLD, '  { point with x := newX }']} />
      {braceGlow > 0 ? [13, 22].map(c => <ColBox key={c} g={gd} line={1} a={c} b={c + 1} c={C.blue} o={braceGlow} fill={0.3} />) : null}
      <Fx x={PX} y={PY} w={PW} h={PH} effects={keyOn ? [colorKey({keyColor: '#5ec4b6', similarity: 0.16, smoothness: 0.08, spillSuppression: 0.2})] : []}>
        <Panel x={0} y={0} w={PW} h={PH}>
          <div style={{position: 'absolute', left: padL, top: L1y, ...txt(s, 500, C.text, true)}}>
            {seg('#eval replaceX', 'a', 14 * cw)}{seg(' Nat', 'b', 4 * cw * (1 - close))}{seg(' natOrigin 5', 'c', 12 * cw)}
          </div>
          <div style={{position: 'absolute', left: padL, top: L2y, ...txt(s, 500, C.text, true)}}>
            {seg('#eval length', 'd', 12 * cw)}{seg(' String', 'e', 7 * cw * (1 - close))}{seg(' ["Sourdough", "bread"]', 'f', 23 * cw)}
          </div>
        </Panel>
      </Fx>
      {/* grey rings and arrows back from what decides them */}
      {ringO > 0 ? (
        <>
          <div style={{position: 'absolute', left: PX + colX(15) - 6, top: PY + L1y - 4, width: 3 * cw + 12, height: s * 1.3, borderRadius: 999, border: `3px solid ${C.slate}`, opacity: ringO}} />
          <div style={{position: 'absolute', left: PX + colX(13) - 6, top: PY + L2y - 4, width: 6 * cw + 12, height: s * 1.3, borderRadius: 999, border: `3px solid ${C.slate}`, opacity: ringO}} />
        </>
      ) : null}
      <Svg>
        {arrO('7.36s') > 0 ? <g opacity={arrO('7.36s')}><path d={`M${PX + colX(23.5)},${PY + L1y - 4} C${PX + colX(23.5)},${PY - 40} ${PX + colX(16.5)},${PY - 40} ${PX + colX(16.5)},${PY + L1y - 8}`} fill="none" stroke={C.slate} strokeWidth={3} /><polygon points={`${PX + colX(16.5)},${PY + L1y - 4} ${PX + colX(16.5) - 8},${PY + L1y - 18} ${PX + colX(16.5) + 8},${PY + L1y - 18}`} fill={C.slate} /></g> : null}
        {arrO('12.08s') > 0 ? <g opacity={arrO('12.08s')}><path d={`M${PX + colX(28)},${PY + L2y + s * 1.3} C${PX + colX(28)},${PY + PH + 50} ${PX + colX(16)},${PY + PH + 50} ${PX + colX(16)},${PY + L2y + s * 1.3 + 4}`} fill="none" stroke={C.slate} strokeWidth={3} /><polygon points={`${PX + colX(16)},${PY + L2y + s * 1.3} ${PX + colX(16) - 8},${PY + L2y + s * 1.3 + 14} ${PX + colX(16) + 8},${PY + L2y + s * 1.3 + 14}`} fill={C.slate} /></g> : null}
        {look > 0 ? <Reader x={rx} y={PY + L1y - 14} w={nW + 24} h={s * 1.3 + 28} o={S.lin('25.80s', 8)} /> : null}
      </Svg>
      {tag > 0 ? <div style={{position: 'absolute', left: nx0 - 20, top: PY + L1y - 74, opacity: tag, transform: `translateY(${(1 - tag) * 12}px)`, boxShadow: `0 0 ${20 * tag}px ${rgba(C.teal, 0.6)}`, borderRadius: 6}}><Plac s={32}>: PPoint Nat</Plac></div> : null}
      <In at="32.80s" x={nx0 - 12} y={PY + PH + 24} w={400} from="up"><div style={txt(40, 700, C.teal, true)}>α := Nat</div></In>
      {S.on('25.80s') ? <Illus x={1240} y={PY + 10} at="25.80s" /> : null}
      <Info x={100} y={760} w={700} s={36} at="33.60s" lines={['{ x := 5, y := 0 }']} />
    </>
  );
};

// ---------------------------------------------------------------- S4-2
export const F16: React.FC = () => {
  const {S, e, l} = useP();
  const g = cg(100, 250, 30);
  const PX = 100, PY = 490, PW = 880, s = 36, cw = s * 0.6, padL = 30;
  const hop = e('15.28s', 22);
  const second = S.on('13.28s');
  // customs form
  const form = S.on('28.32s') ? S.ease('28.32s', 14) : 0;
  const back = e('34.60s', 16);
  const eqLit = e('30.16s', 10);
  const intW = e('33.68s', 14);
  const FY = 740;
  return (
    <>
      <H color={C.blue} at="0.00s">Implicitly, and by name</H>
      <LeanCard x={100} y={250} w={880} s={30} at="0.00s" marks={[{at: '6.24s', line: 4, a: 25, b: 34, c: C.gold}]} lines={[
        'def length {α : Type} (xs : List α) : Nat :=', '  match xs with', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)',
      ]} />
      <ColBox g={g} line={1} a={11} b={21} c={C.blue} o={e('2.88s', 10)} fill={0.2} />
      {/* the eval lines */}
      {S.on('8.48s') ? (
        <Panel x={PX} y={PY} w={PW} h={second ? 150 : 84} o={S.lin('8.48s', 10)}>
          <div style={{position: 'absolute', left: padL, top: 18, ...txt(s, 500, C.text, true)}}>{paintLean('#eval length primesUnder10', 'a')}</div>
          {second ? (
            <div style={{position: 'absolute', left: padL, top: 18 + s * 1.5, height: s * 1.3, width: 800, opacity: S.lin('13.28s', 10), ...txt(s, 500, C.text, true)}}>
              <span style={{position: 'absolute', left: 0}}>{paintLean('#eval', 'b')}</span>
              <span style={{position: 'absolute', left: lerp(13, 6, hop) * cw}}>primesUnder10</span>
              <span style={{position: 'absolute', left: lerp(6, 20, hop) * cw, top: -Math.sin(Math.PI * hop) * 46, color: C.text}}>length</span>
              {hop > 0.85 ? <span style={{position: 'absolute', left: 19 * cw, color: C.gold, fontWeight: 800, opacity: (hop - 0.85) / 0.15}}>.</span> : null}
            </div>
          ) : null}
        </Panel>
      ) : null}
      <Info x={1040} y={PY} w={560} s={36} at="10.44s" lines={[{t: '4'}, {t: '4', at: '21.28s'}]} />
      {/* #check with a named argument, drawn for a moment as a customs-form field */}
      {form > 0 ? (
        <Panel x={PX} y={FY} w={1000} h={110} o={form}>
          <div style={{position: 'absolute', left: padL, top: 30, ...txt(s, 500, C.text, true), display: 'flex', alignItems: 'center'}}>
            <span style={{whiteSpace: 'pre'}}>{paintLean('#check List.length ', 'c')}</span>
            {back < 1 ? (
              <span style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 10, opacity: 1 - back, padding: '6px 14px 6px 46px', marginTop: -6, borderRadius: 8, background: '#e9e4d8', border: '2px solid #8e97a8'}}>
                <span style={{position: 'absolute', left: 10, top: 2, ...txt(22, 700, '#3a404d', true)}}>α</span>
                <span style={{...txt(s, 700, eqLit > 0 ? '#1d4ed8' : '#5d6676', true), background: rgba(C.blue, 0.25 * eqLit), borderRadius: 4}}>:=</span>
                <span style={{display: 'inline-block', width: 110, height: s * 1.1, borderBottom: '3px solid #5d6676', ...txt(s, 700, '#0f6b5f', true), clipPath: `inset(0 ${(1 - intW) * 100}% 0 0)`}}>Int</span>
              </span>
            ) : null}
            {back > 0 ? <span style={{opacity: back, marginLeft: back < 1 ? -360 : 0}}>{paintLean('(α := Int)', 'd')}</span> : null}
          </div>
        </Panel>
      ) : null}
      {form > 0 && back < 1 ? <Illus x={1130} y={FY + 36} /> : null}
      <Info x={100} y={880} w={1000} s={34} at="34.60s" lines={['List.length : List Int → Nat']} />
      {S.on('34.60s', 8) ? <div style={{position: 'absolute', left: 100 + 2 + 34 * 0.7 + 19 * 0.6 * 34, top: 880 + 2 + 34 * 0.4 + 30 + 7 + 34 * 1.36, width: 3 * 34 * 0.6, height: 3, background: C.teal, opacity: S.lin('34.60s', 10, 8)}} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3
const ERR = "don't know how to synthesize implicit argument `α`";
export const F17: React.FC = () => {
  const {S, e, l} = useP();
  const NX = 100, NW = 1000, N1 = 430, N2 = 650, ns = 28;
  const line2 = (y: number) => y + 2.5 + ns * 0.4 + ns * 0.8 * 1.21 + ns * 0.25 + ns * 1.45;
  const cx = (c: number) => NX + 2.5 + ns * 0.7 + c * ns * 0.6;
  const u1 = e('16.04s', 12), u2 = e('18.00s', 12);
  const ring = e('24.00s', 10);
  const lift = e('26.64s', 24);
  const cord = e('31.36s', 20);
  const q = e('36.40s', 14);
  const A0 = {x: cx(21), y: line2(N1)}, B0 = {x: cx(12), y: line2(N2)};
  const A1 = {x: 1260, y: 640}, B1 = {x: 1600, y: 640};
  const ax = lerp(A0.x, A1.x, lift), ay = lerp(A0.y, A1.y, lift), bx = lerp(B0.x, B1.x, lift), by = lerp(B0.y, B1.y, lift);
  const capX = 1430, capY = 380;
  const sweep = e('21.92s', 24);
  const knot = {x: (A1.x + B1.x) / 2 + 40, y: A1.y + 90};
  return (
    <>
      <H color={C.red} at="0.00s">When there's nothing to look at</H>
      <Cap at="2.80s" x={100} y={230} w={1700} left s={30} c={C.dim}>head? asks for a list's first entry, if it has one</Cap>
      <LeanCard x={100} y={300} w={520} s={32} at="8.00s" lines={['#eval [].head?']} />
      <Svg>{S.on('8.00s') ? <g opacity={S.lin('8.00s', 12)}><Beads x={capX} y={capY} beads={[]} cap={{label: 'nil'}} cordO={0} r={46} s={28} /></g> : null}
        {S.on('21.92s') ? <Reader x={lerp(capX - 300, capX - 30, sweep)} y={capY - 80} w={170} h={160} o={S.lin('21.92s', 8) * (1 - 0.6 * l('s2', 12))} /> : null}
      </Svg>
      {S.on('22.96s') ? <In at="22.96s" x={capX + 160} y={capY - 40} from="pop"><div style={{...txt(64, 800, C.slate, true)}}>?</div></In> : null}
      {S.on('21.92s') ? <Illus x={capX - 40} y={capY + 100} at="21.92s" /> : null}
      <Nope x={NX} y={N1} w={NW} s={ns} at="10.40s" msg={[ERR, '  @_root_.List.head? ?m.3 []']} />
      <Nope x={NX} y={N2} w={NW} s={ns} at="10.72s" msg={[ERR, '  @List.nil ?m.3']} />
      {u1 > 0 ? <div style={{position: 'absolute', left: cx(2), top: line2(N1) + ns * 1.3, width: (26 - 2) * ns * 0.6 * u1, height: 3, background: C.red}} /> : null}
      {u2 > 0 ? <div style={{position: 'absolute', left: cx(2), top: line2(N2) + ns * 1.3, width: (16 - 2) * ns * 0.6 * u2, height: 3, background: C.red}} /> : null}
      {/* the ?m.3 rings, then chips */}
      {ring > 0 ? [A0, B0].map((p, i) => <div key={i} style={{position: 'absolute', left: p.x - 8, top: p.y - 2, width: 4 * ns * 0.6 + 16, height: ns * 1.45, borderRadius: 999, border: `3px solid ${C.slate}`, opacity: ring * (1 - lift), boxSizing: 'border-box'}} />) : null}
      <Svg>
        {cord > 0 ? <path d={`M${A1.x + 70},${A1.y + 50} Q${knot.x - 60},${knot.y + 40} ${knot.x},${knot.y} Q${knot.x + 60},${knot.y + 40} ${B1.x + 70},${B1.y + 50}`} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="10 8" pathLength={1} opacity={cord} /> : null}
        {cord > 0.9 ? <circle cx={knot.x} cy={knot.y} r={9} fill={C.slate} /> : null}
        {q > 0 ? <g opacity={q}><line x1={knot.x} y1={knot.y} x2={knot.x} y2={knot.y + 40} stroke={C.slate} strokeWidth={3} /><text x={knot.x} y={knot.y + 96} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontWeight={800} fontSize={60}>?</text></g> : null}
      </Svg>
      {lift > 0 ? [[ax, ay], [bx, by]].map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x - 8 * (1 - lift), top: y, opacity: Math.min(1, lift * 3), ...txt(lerp(ns, 40, lift), 700, C.slate, true), padding: `${4 * lift}px ${18 * lift}px`, borderRadius: 999, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.16)}}>?m.3</div>
      )) : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-4
export const F18: React.FC = () => {
  const {S, e, l} = useP();
  const A = {x: 1200, y: 330}, B = {x: 1560, y: 330};
  const knot = {x: 1450, y: 460};
  const knotPulse = S.on('1.76s') ? Math.sin(Math.PI * clamp01((S.f - S.at('1.76s')) / 18)) : 0;
  const pulse = S.on('8.88s') ? clamp01((S.f - S.at('8.88s')) / (S.at('9.80s') - S.at('8.88s'))) : 0;
  const sat = S.on('9.80s') ? clamp01((S.f - S.at('9.80s')) / Math.max(1, S.at('10.32s') - S.at('9.80s'))) : 0;
  const capX = 1360, capY = 690;
  const plac = e('19.68s', 14);
  const chip = (txt0: string, k: number) => (
    <div key={k} style={{position: 'absolute', left: (k === 0 ? A.x : B.x) - 1180, top: 20, width: 190, textAlign: 'center', ...txt(42, 700, C.teal, true), padding: '6px 0', borderRadius: 999, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.18)}}>
      <span style={{position: 'absolute', left: 0, right: 0, opacity: 1 - sat}}>?m.3</span>
      <span style={{opacity: sat}}>Int</span>
    </div>
  );
  return (
    <>
      <H color={C.green} at="0.00s">Telling Lean the type</H>
      <Svg>
        <path d={`M${A.x + 95},${A.y + 84} Q${knot.x - 80},${knot.y + 30} ${knot.x},${knot.y} Q${knot.x + 60},${knot.y + 30} ${B.x + 95},${B.y + 84}`} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="10 8" />
        <circle cx={knot.x} cy={knot.y} r={9 + 8 * knotPulse} fill={C.slate} />
        {pulse > 0 && pulse < 1 ? <circle cx={lerp(560, knot.x, pulse)} cy={lerp(336, knot.y, pulse)} r={14} fill={C.teal} /> : null}
        {pulse >= 1 && sat < 1 ? <circle cx={knot.x} cy={knot.y} r={22} fill={rgba(C.teal, 0.6)} /> : null}
        <Beads x={capX} y={capY} beads={[]} cap={{label: 'nil'}} cordO={0} r={46} s={28} />
      </Svg>
      {/* the two unknowns: teal chips, saturation 0 until both are solved */}
      <Fx x={1180} y={A.y - 20} w={620} h={130} effects={!S.on('10.32s', 2) ? [saturation({amount: Math.max(0, Math.min(1, sat))})] : []}>
        {chip('?m.3', 0)}{chip('?m.3', 1)}
      </Fx>
      {plac > 0 ? <div style={{position: 'absolute', left: capX - 40, top: capY - 120, opacity: plac, transform: `translateY(${(1 - plac) * -20}px)`}}><Plac s={32}>List Int</Plac></div> : null}
      <LeanCard x={100} y={290} w={760} s={32} at="5.20s" lines={['#eval [].head? (α := Int)']} />
      {S.on('7.52s') ? <div style={{position: 'absolute', left: 100 + 2 + 32 * 0.8 + 21 * 32 * 0.6 - 4, top: 290 + 2 + 16 + 3, width: 3 * 32 * 0.6 + 8, height: 32 * 1.45 - 6, borderRadius: 8, boxShadow: `0 0 18px ${C.teal}`, border: `2.5px solid ${C.teal}`, opacity: S.lin('7.52s', 10)}} /> : null}
      <Info x={100} y={390} w={420} s={34} at="11.92s" lines={['none']} />
      <LeanCard x={100} y={560} w={760} s={32} at="15.92s" lines={['#eval ([] : List Int).head?']} />
      <Info x={100} y={660} w={420} s={34} at="20.48s" lines={['none']} />
      <In at="21.84s" x={160} y={860} w={1600} from="up">
        <div style={{boxSizing: 'border-box', borderRadius: 16, padding: '16px 28px', background: rgba(C.green, 0.12), border: `2.5px solid ${rgba(C.green, 0.85)}`, textAlign: 'center', ...txt(38, 700, C.text)}}>
          a metavariable in an error: Lean is missing a type<span style={{color: C.green, opacity: S.on('28.08s') ? S.lin('28.08s', 10) : 0}}>: add one</span>
        </div>
      </In>
    </>
  );
};
