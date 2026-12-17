// Chapter 6: where it goes next (S0601 the checker's map under radialProgressivePixelate, S0602 four versions under a fixed header).
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {Lab, ModShape, Fx, ez, lerp, clamp01} from '../motifs';
import {wordF} from './common';

// ================================================================ S0601 The next steps
const MAP = {x: 60, y: 210, w: 1800, h: 790};
const BUILT = ['integers and +', 'true, false and *', 'lists and ::', 'type variables', 'unification', 'identifiers and let', 'type schemes', 'imperative type variables'];
const NEEDED: {t: string; w: string; nth?: number; u: number; v: number}[] = [
  {t: 'arrow types', w: 'arrow', u: 0.13, v: 0.18},
  {t: 'close, relative to TE', w: 'close', u: 0.87, v: 0.16},
  {t: 'parameters: trivial schemes', w: 'parameter', u: 0.88, v: 0.84},
  {t: 'tc returns a substitution', w: 'substitution', u: 0.14, v: 0.84},
  {t: 'unify arrows', w: 'arrows', u: 0.5, v: 0.89},
];
const Tile: React.FC<{x: number; y: number; t: string; c: string; o: number; dashed?: boolean; w?: number}> = ({x, y, t, c, o, dashed, w = 330}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - 40, width: w, height: 80, boxSizing: 'border-box', borderRadius: 16, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.26)}, ${rgba(c, 0.1)}), ${C.bg}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: o, transform: `scale(${0.85 + 0.15 * o})`}}>{t}</div>
);
export const S0601: React.FC = () => {
  const S = useS();
  const fM = S.at('map'), fI = S.at('if'), fF = S.at('fn'), fC = S.at('credit');
  const map = ez(S, fM, 16);
  const ifP = S.on('if') ? ez(S, fI, 14) : 0;
  const cx = MAP.w / 2, cy = MAP.h / 2;
  return (
    <>
      <H>The next steps</H>
      <Fx x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} effects={[radialProgressivePixelate({center: [0.5, 0.5], width: 1, height: 1, start: 0.5, startBlockSize: 1, endBlockSize: 16})]}>
        <div style={{position: 'absolute', left: cx - 560, top: cy - 230, width: 1120, height: 460, borderRadius: 40, border: `2px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel, 0.5), opacity: map}} />
        <div style={{position: 'absolute', left: cx - 300, width: 600, top: cy - 214, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: C.dim, opacity: map}}>the type checker</div>
        {BUILT.map((t, i) => <Tile key={i} x={cx - 360 + (i % 3) * 360} y={cy - 110 + Math.floor(i / 3) * 100} t={t} c={C.blue} o={ez(S, fM + 4 + i * 4, 12)} />)}
        {ifP > 0 ? <Tile x={cx + 360} y={cy + 90} t="if … then … else" c={C.green} o={ifP} /> : null}
        {S.on('fn') ? NEEDED.map((n, i) => {
          const f0 = i === 0 ? Math.max(fF + 10, wordF('S0601', n.w)) : wordF('S0601', n.w);
          if (S.f < f0) return null;
          return <Tile key={i} x={n.u * MAP.w} y={n.v * MAP.h} t={n.t} c={C.amber} o={ez(S, f0, 14)} dashed w={390} />;
        }) : null}
      </Fx>
      {S.on('fn') ? <Lab x={MAP.x + 40} y={MAP.y + 6} s={26} c={C.amber} o={ez(S, fF, 12)}>still to build: functions, fn and application</Lab> : null}
      {S.on('credit') ? <Lab x={MAP.x} y={992} w={MAP.w} center s={28} c={C.text} weight={600} o={ez(S, fC, 14)}>Parser, evaluator and their signatures: Nick Rothwell</Lab> : null}
    </>
  );
};

// ================================================================ S0602 Close
const VERS = [
  {cue: 'v1', n: 'Version 1', lines: ['integers and +', 'Type: INT | BOOL', 'Interpreter functor, written once']},
  {cue: 'v2', n: 'Version 2', lines: ['lists, type variables', 'unification', 'substitutions as functions']},
  {cue: 'v3', n: 'Version 3', lines: ['ImpType: references', 'substituting is assignment', 'checker unchanged']},
  {cue: 'v4', n: 'Version 4', lines: ['identifiers and let', 'type schemes', 'instance and close']},
];
const CW = 600;
export const S0602: React.FC = () => {
  const S = useS();
  const fH = S.at('hdr');
  const hdr = ez(S, fH, 16);
  // the strip slides so the version being spoken of sits in the middle
  let pos = 0;
  VERS.forEach((v, i) => { if (S.on(v.cue)) pos = lerp(i === 0 ? 0 : i - 1, i, ez(S, S.at(v.cue), 20)); });
  const stripX = 960 - CW / 2 - pos * (CW + 40);
  return (
    <>
      <H>Four versions</H>
      <div style={{opacity: hdr}}>
        <ModShape x={420} y={250} w={480} h={110} kind="signature" label="signature TYPE" color={C.gold} labelS={26} />
        <ModShape x={1020} y={250} w={480} h={110} kind="signature" label="signature TYPECHECKER" color={C.gold} labelS={26} />
        <Lab x={420} y={384} w={1080} center s={28} c={C.gold} weight={700}>never changed</Lab>
      </div>
      <div style={{position: 'absolute', left: 0, top: 430, width: 1920, height: 520, overflow: 'hidden'}}>
        {VERS.map((v, i) => {
          if (!S.on(v.cue)) return null;
          const a = ez(S, S.at(v.cue), 14);
          const cur = Math.abs(pos - i) < 0.5;
          return (
            <div key={i} style={{position: 'absolute', left: stripX + i * (CW + 40), top: 30, width: CW, height: 440, boxSizing: 'border-box', borderRadius: 24, padding: '28px 36px', opacity: a * (cur ? 1 : 0.45),
              background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.blue, cur ? 0.9 : 0.4)}`, borderTop: `6px solid ${C.blue}`}}>
              <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.blue}}>{v.n}</div>
              {v.lines.map((l, j) => <div key={j} style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, marginTop: 22}}>{l}</div>)}
            </div>
          );
        })}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: hdr}}>
        {[660, 1260].map(x => <line key={x} x1={x} y1={362} x2={x} y2={455} stroke={rgba(C.gold, 0.6)} strokeWidth={4} strokeDasharray="8 8" />)}
      </svg>
    </>
  );
};
void clamp01; void MONO;
