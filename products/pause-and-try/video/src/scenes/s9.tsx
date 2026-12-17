// Scenes for section 9: Problem 9, strong normalisation splits
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {QCard, Strip, RuleMini, Plain, Note, txt, useP, useFade, mo, paint, Pop, lerp} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- puzzle pieces
/** A jigsaw piece: a rounded block with a tab on its right and/or a notch on its left. */
export const Piece: React.FC<{w?: number; h?: number; tab?: boolean; notch?: boolean; c?: string; children?: React.ReactNode; s?: number}> = ({w = 200, h = 140, tab, notch, c = C.blue, children, s = 52}) => {
  const r = h * 0.2, cy = h / 2;
  const d = [
    `M0 0 H${w} V${cy - r}`,
    tab ? `C${w + r * 1.6} ${cy - r * 1.6} ${w + r * 1.6} ${cy + r * 1.6} ${w} ${cy + r}` : `V${cy + r}`,
    `V${h} H0 V${cy + r}`,
    notch ? `C${r * 1.6} ${cy + r * 1.6} ${r * 1.6} ${cy - r * 1.6} 0 ${cy - r}` : `V${cy - r}`,
    'Z',
  ].join(' ');
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      <svg width={w + r * 2} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={d} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, C.text, true), whiteSpace: 'pre'}}>{children}</div>
    </div>
  );
};

// ---------------------------------------------------------------- F22 Q: strong normalisation splits
export const F22: React.FC = () => {
  const S = useS();
  const P = useP();
  const lock = S.on('3.20s') ? S.sp('3.20s', 0, {damping: 14, stiffness: 150}) : 0;
  const part = P('5.56s', 16);
  const MX = 380, NX0 = 900, PY = 220, PW = 200;
  const nx = lerp(NX0, MX + PW, lock) + 40 * part, mx = MX - 40 * part;
  const path = P('4.40s', 24);
  const q = (k: K) => (S.on(k) ? S.sp(k, 0, {damping: 12}) : 0);
  return (
    <>
      <QCard k={9} h={660}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(36, 600, C.text)}}>If {mo('MN', C.text)} is strongly normalising, then {mo('M', C.text)} and {mo('N', C.text)} are too.</div>
        {S.on('2.32s') ? <div style={{position: 'absolute', left: mx, top: PY, opacity: S.lin('2.32s', 8)}}><Piece tab c={C.blue}>M</Piece></div> : null}
        {S.on('3.20s') ? <div style={{position: 'absolute', left: nx, top: PY, opacity: Math.min(1, lock * 2)}}><Piece notch c={C.orange}>N</Piece></div> : null}
        {/* the "?" over each piece */}
        {[['6.00s', mx], ['6.72s', nx]].map(([k, x], i) => {
          const v = q(k as string);
          return v > 0 ? <div key={i} style={{position: 'absolute', left: (x as number) + 80, top: PY - 20 - 40 * v, opacity: Math.min(1, v * 1.5), ...txt(56, 800, C.amber)}}>?</div> : null;
        })}
        {/* a path out of MN that always ends */}
        {path > 0 ? (
          <svg width={1420} height={660} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {[0, 1, 2, 3].map(i => {
              const x1 = 830 + i * 110, x2 = x1 + 90;
              const p = Math.max(0, Math.min(1, path * 4 - i));
              return p > 0 ? <line key={i} x1={x1} y1={PY + 70} x2={lerp(x1, x2, p)} y2={PY + 70} stroke={C.green} strokeWidth={4} strokeLinecap="round" /> : null;
            })}
            {[0, 1, 2, 3].map(i => (path * 4 > i + 1 ? <circle key={'d' + i} cx={830 + i * 110 + 100} cy={PY + 70} r={i === 3 ? 14 : 6} fill={i === 3 ? C.green : C.dim} /> : null))}
            {path >= 1 ? <text x={1180} y={PY + 130} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={30} textAnchor="middle">always ends</text> : null}
          </svg>
        ) : null}
        <Note x={40} y={420} at="3.20s" s={30} c={C.dim}>strongly normalising means: no reduction goes on forever</Note>
        <Illus x={40} y={600} at="2.32s" />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F23 W: carry the other part along
export const F23: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const RY = 290, FXX = 640, FXW = 1180, FXH = 120;
  const run = P('3.20s', 30);
  const attach = P('5.68s', 14);
  const mGlow = fade('8.32s');
  const fxEnd = P('8.6s', 14);
  const fxOn = S.on('3.20s') && fxEnd < 1;
  const subs = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇'];
  const fs = 42, cwp = fs * 0.6;
  // the endless path, laid out term by term
  const terms = subs.map((sb, i) => ({i, m: 'M' + sb}));
  let x = 20;
  const placed = terms.map(t => {
    const w = (2 + attach) * cwp;
    const r = {x, ...t, w};
    x += w + 3.6 * cwp;
    return r;
  });
  const conv = P('17.60s', 14), lock = S.on('19.04s') ? S.sp('19.04s', 0, {damping: 14, stiffness: 150}) : 0;
  return (
    <>
      <Strip k={9}>If {mo('MN', C.text)} is strongly normalising, so are {mo('M', C.text)} and {mo('N', C.text)}</Strip>
      <RuleMini />
      <Note x={440} y={214} at="0.40s" s={28} c={C.dim}>Turn it around: suppose M could reduce forever.</Note>
      {S.on('1.44s') ? <div style={{position: 'absolute', left: 440, top: RY, opacity: S.lin('1.44s', 10)}}><Piece tab c={C.blue} w={120} h={92} s={40}>M</Piece></div> : null}
      {/* the path that never ends, pixelating toward its never-reached end */}
      <Fx x={FXX} y={RY - 6} w={FXW} h={FXH} effects={fxOn ? [linearProgressivePixelate({start: [0.3, 0.5], end: [1, 0.5], startBlockSize: 1, endBlockSize: Math.max(1, lerp(36 * run, 1, fxEnd))})] : []}>
        <div style={{position: 'absolute', left: 0, top: 0, width: FXW, height: FXH, clipPath: `inset(0 ${(1 - run) * 100}% 0 0)`}}>
          {placed.map((t, k) => (
            <React.Fragment key={k}>
              {k === 5 && fxEnd > 0 ? <div style={{position: 'absolute', left: t.x, top: 18, opacity: fxEnd, ...txt(fs, 600, C.dim, true), lineHeight: `${fs * 1.3}px`}}>…</div> : null}
              <div style={{opacity: k >= 5 ? 1 - fxEnd : 1}}>
              {mGlow > 0 ? <div style={{position: 'absolute', left: t.x - 6, top: 18, width: 2 * cwp + 12, height: fs * 1.3, borderRadius: 8, background: rgba(C.blue, 0.25 * mGlow), border: `2.5px solid ${rgba(C.blue, mGlow)}`}} /> : null}
              <div style={{position: 'absolute', left: t.x, top: 18, ...txt(fs, 600, C.text, true), lineHeight: `${fs * 1.3}px`, whiteSpace: 'pre'}}>{t.m}{attach > 0 ? <span style={{color: C.orange, opacity: attach}}>N</span> : null}</div>
              <div style={{position: 'absolute', left: t.x + t.w + 0.8 * cwp, top: 18, ...txt(fs, 600, C.dim, true), lineHeight: `${fs * 1.3}px`}}>→</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </Fx>
      <Note x={FXX + 20} y={RY + 104} at="5.68s" s={26} c={C.orange}>carry N along on the right</Note>
      <Note x={FXX + 440} y={RY + 104} at="8.32s" out="n" s={26} c={C.blue}>just keep working on the M part</Note>
      <Note x={FXX + 800} y={RY - 50} at="3.6s" out="n" s={26} c={C.red}>never ends</Note>
      <Illus x={440} y={RY + 104} at="1.44s" />
      {/* the mirror row, plain */}
      {S.on('10.24s') ? (
        <div style={{position: 'absolute', left: 440, top: 470, opacity: S.lin('10.24s', 10), display: 'flex', alignItems: 'center', gap: 24}}>
          <Piece notch c={C.orange} w={120} h={92} s={40}>N</Piece>
          <span style={{...txt(42, 600, C.text, true), whiteSpace: 'pre', marginLeft: 30}}>MN₀ → MN₁ → MN₂ → …</span>
          <span style={{...txt(26, 600, C.dim), marginLeft: 20}}>the same, for N</span>
        </div>
      ) : null}
      <Note x={440} y={604} at="14.72s" s={36} c={C.green}>MN can't run forever ⇒ neither can M or N</Note>
      {/* the converse fails */}
      {S.on('17.60s') ? (
        <>
          <div style={{position: 'absolute', left: 440, top: 690, opacity: conv}}><Piece tab c={C.blue} w={240} h={100} s={36}>λx. xx</Piece></div>
          <div style={{position: 'absolute', left: lerp(800, 680, lock), top: 690, opacity: conv}}><Piece notch c={C.blue} w={240} h={100} s={36}>λx. xx</Piece></div>
          <Note x={440} y={800} at="17.60s" out="19.04s" s={26} c={C.green}>normal form</Note>
          <Note x={800} y={800} at="17.60s" out="19.04s" s={26} c={C.green}>normal form</Note>
          <Note x={980} y={710} at="19.04s" s={36} c={C.red}>{mo('(λx. xx)(λx. xx) ≡ Ω', C.red)}</Note>
          <Note x={980} y={766} at="19.04s" s={28} c={C.red}>the converse fails</Note>
        </>
      ) : null}
      <Plain>A term that can't run forever can't contain a part that can.</Plain>
    </>
  );
};
