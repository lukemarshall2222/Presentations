// Chapter 2, second half: so, the pause on the chain, its five goals, stop_split, case_split.
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS} from '../kit';
import {
  W, Code, Fx, Illus, Lbl, CodeLine, Sheet, sheetH, lineTop, colX, LH, BranchG, Knot, FAM, lerp, clamp01, type P2,
} from './_shared';
import {CHAIN, RESTS} from '../model';

// ---------------------------------------------------------------- S0206 so: a consequence (wave)
const DM = {x: 140, y: 270, w: 800, h: 250};
const SOG = 'goal G : (((A so B) \\/ C) -> D) && E';
const SOK = ['goal G1 : ((A /\\ B) \\/ C) -> D', 'goal G2 : (A \\/ C -> D) -> E', 'goal G3 : A -> B   (* side-condition *)'];
const SOX = [100, 650, 1180], SOW = [520, 500, 640];
/** A lit letter behind a sheet's text: column c on the only line. */
const Lit: React.FC<{c: number; n?: number; o: number; col?: string}> = ({c, n = 1, o, col = C.gold}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 22 + c * 24 * 0.6 - 5, top: 12, width: n * 24 * 0.6 + 10, height: LH(24) + 2, borderRadius: 8, border: `3px solid ${col}`, boxShadow: `0 0 16px ${rgba(col, 0.8)}`, opacity: o, boxSizing: 'border-box'}} />
);
export const S0206: React.FC = () => {
  const S = useS();
  const t = S.f - S.at('wave');
  const run = S.on('wave') && t < 54;
  const amp = run ? 16 * Math.sin(Math.PI * clamp01(t / 54)) : 0;
  const front = clamp01(t / 44); // the wave front, from A to B
  const ax = 180, bx = 620;
  const hyp = S.lin('hyp', 12), goal = S.lin('goal', 12);
  const bLit = (S.on('wave') ? clamp01((front - 0.75) * 4) : 0) * (1 - 0.85 * goal + 0.85 * hyp);
  const path = S.ease('wave', 30, 20);
  const ex = S.lin('ex', 10);
  return (
    <>
      <H color={FAM.split}>so: a consequence</H>
      <div style={{position: 'absolute', left: DM.x, top: DM.y, width: DM.w, height: DM.h, borderRadius: 22, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6)}} />
      <Fx x={DM.x} y={DM.y} w={DM.w} h={DM.h} effects={amp > 0.3 ? [wave({phase: -t * 0.35, amplitude: amp, wavelength: 220, direction: 'horizontal'})] : []}>
        <div style={{position: 'absolute', left: ax - 100, top: 50, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.gold}}>A</div>
        <div style={{position: 'absolute', left: 300, top: 78, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 700, color: W.kw, opacity: 1 - 0.6 * hyp}}>{hyp > 0.5 ? '/\\' : 'so'}</div>
        <div style={{position: 'absolute', left: bx - 100, top: 50, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.gold, opacity: 0.25 + 0.75 * bLit}}>B</div>
      </Fx>
      <Svg>
        {run ? <line x1={DM.x + lerp(ax, bx, front)} y1={DM.y + 24} x2={DM.x + lerp(ax, bx, front)} y2={DM.y + DM.h - 40} stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * front)} /> : null}
        {path > 0 ? <path d={`M${DM.x + ax},${DM.y + 196} Q${DM.x + 400},${DM.y + 244} ${DM.x + bx},${DM.y + 196}`} fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" opacity={0.6} pathLength={1} strokeDasharray={`${path} 1`} /> : null}
      </Svg>
      <Lbl at="goal" x={1010} y={290} s={30} c={C.dim}>as a goal</Lbl>
      <Lbl at="goal" d={6} x={1290} y={286} s={36} mono>A</Lbl>
      <Lbl at="hyp" x={1010} y={370} s={30} c={C.dim}>as a hypothesis</Lbl>
      <Lbl at="hyp" d={6} x={1290} y={366} s={36} mono>{'A /\\ B'}</Lbl>
      <Lbl at="hyp" d={46} x={1010} y={450} s={30} c={C.dim}>side condition</Lbl>
      <Lbl at="hyp" d={46} x={1290} y={446} s={36} c={C.gold} mono>{'A -> B'}</Lbl>
      {ex > 0 ? <>
        <Sheet x={560} y={600} w={800} s={28} name="task" tag="copied from the source" lines={[SOG]} o={ex} />
        <Svg><BranchG p={[960, 600 + sheetH(1, 28)]} k={[960, 735]} kids={SOX.map((x, i) => [x + SOW[i] / 2, 840] as P2)} grow={S.ease('ex', 20, 6)} /></Svg>
        <Knot k={[960, 735]} label="split_goal" o={S.lin('ex', 8, 12)} />
        {SOK.map((l, i) => {
          const g = i === 0 ? S.lin('ex', 12, 130) : i === 1 ? S.lin('g2', 12) : S.lin('g3', 12);
          return <Sheet key={i} x={SOX[i]} y={840} w={SOW[i]} s={24} lines={[l]} o={S.lin('ex', 10, 20 + i * 5)}>
            {i === 0 ? <><Lit c={12} o={g} /><Lit c={17} o={g} /></> : i === 1 ? <Lit c={11} o={g} /> : <Lit c={10} n={6} o={g} />}
          </Sheet>;
        })}
      </> : null}
    </>
  );
};
[[0, 12, 'A'], [0, 17, 'B'], [1, 11, 'A'], [2, 10, 'A -> B']].forEach(([i, c, s]: any) => { if (!SOK[i].startsWith(s, c)) throw new Error(`so column ${i} ${c}`); });

// ---------------------------------------------------------------- S0207 Your turn: a chain of hints
export const S0207: React.FC = () => (
  <>
    <H color={C.gold}>Your turn: a chain of hints</H>
    <In at={0} d={6} x={230} y={310} w={1460}>
      <Code size={34} tag="copied from the source" title="task" code={'goal G : A by exists x. P x so Q x so R x by T x\n(* reads: A by (exists x. P x so (Q x so (R x by T x))) *)'} />
    </In>
    <In at={0} d={14} x={560} y={580} w={800} from="fade">
      <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 72, fontWeight: 700, color: C.text}}><span style={{color: C.gold}}>?</span> goals</div>
    </In>
    <Ring x={960} y={800} />
  </>
);

// ---------------------------------------------------------------- S0208 Five goals (Jenga)
const JT = {x: 130, w: 330, h: 96, base: 928};
const SAY = ['there is a witness,', 'for it Q holds,', 'R holds because T does,', 'and from those three, A follows.'];
const LET = ['P', 'Q', 'T', 'R', 'A'];
const Wood: React.FC<{x: number; y: number; w: number; end?: boolean; o?: number; glow?: number; children?: React.ReactNode}> = ({x, y, w, end, o = 1, glow = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: JT.h - 6, boxSizing: 'border-box', opacity: o, borderRadius: 8, color: '#2a1c0c', border: `3px solid ${glow > 0 ? C.gold : '#8a6538'}`,
    background: end ? 'radial-gradient(circle at 50% 50%, #e2bd86, #c79a5e)' : 'repeating-linear-gradient(178deg, #d9b079 0 9px, #cfa468 9px 15px)', boxShadow: glow > 0 ? `0 0 ${34 * glow}px ${rgba(C.gold, 0.9 * glow)}` : '0 6px 14px rgba(0,0,0,0.35)'}}>{children}</div>
);
export const S0208: React.FC = () => {
  const S = useS();
  const out = CHAIN.map((_, i) => S.ease(`g${i + 1}`, 18));
  const glow = CHAIN.map((_, i) => {
    let g = 0;
    RESTS.forEach((r, j) => { if (r.includes(i)) g = Math.max(g, S.lin(`g${j + 1}`, 8, 14) * (1 - S.lin(j < 4 ? `g${j + 2}` : 'read', 8))); });
    return g;
  });
  return (
    <>
      <H color={FAM.split}>Five goals</H>
      <Lbl at="five" x={1780} y={136} s={56} right mono><span style={{color: C.gold}}>5</span> goals</Lbl>
      {CHAIN.map((l, i) => {
        const y = JT.base - (i + 1) * JT.h;
        return <React.Fragment key={i}>
          {/* what stays in the tower: the outer blocks of the layer, with the slot of the one that left */}
          {i % 2 === 0 ? <>
            <Wood x={JT.x} y={y} w={104} end /><Wood x={JT.x + 226} y={y} w={104} end />
            <div style={{position: 'absolute', left: JT.x + 110, top: y, width: 110, height: JT.h - 6, background: rgba(C.bg, 0.6), borderRadius: 6}} />
          </> : <Wood x={JT.x} y={y} w={JT.w} o={0.9} />}
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Wood x={lerp(i % 2 ? JT.x + 10 : JT.x + 113, 560, out[i])} y={y} w={lerp(i % 2 ? 310 : 104, 1240, out[i])} glow={glow[i]}>
              {out[i] > 0.6 ? <div style={{position: 'absolute', inset: 8, borderRadius: 6, background: W.code, opacity: clamp01((out[i] - 0.6) * 3), display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 18}}>
                <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold, width: 26}}>{LET[i]}</span>
                <CodeLine t={l} s={26} />
              </div> : null}
            </Wood>
          </div>
        </React.Fragment>;
      })}
      <div style={{position: 'absolute', left: 130, top: 290, width: 1680, height: 70, borderRadius: 12, color: C.text, opacity: S.lin('read', 10), background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.6)}`}} />
      <div style={{position: 'absolute', left: 160, top: 304, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
        {SAY.map((t, i) => <span key={i} style={{opacity: S.lin('read', 10, 42 + i * 44), marginRight: 12}}>{t}</span>)}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0209 Stop split (safety pin)
const SS = 'goal G : C /\\ [@stop_split] (A /\\ B)';
const S9 = {x: 460, y: 290, w: 1000, s: 28};
const Pin: React.FC<{x: number; y: number; w: number; open?: number; o?: number; fall?: number}> = ({x, y, w, open = 0, o = 1, fall = 0}) => o <= 0.01 ? null : (
  <g transform={`translate(${x + 60 * fall},${y + 150 * fall * fall}) rotate(${70 * fall} ${w / 2} 0)`} opacity={o} fill="none" stroke="#d5dcf0" strokeWidth={5} strokeLinecap="round">
    {/* the fixed arm and the clasp */}
    <path d={`M16,-2 L${w - 14},-2`} />
    <path d={`M${w - 20},-12 q30,0 30,30 q0,30 -26,32 l0,-14 l8,-18 z`} fill="#d5dcf0" strokeWidth={3} strokeLinejoin="round" />
    {/* the coil */}
    <path d="M14,-2 C0,-2 0,12 8,19 C0,26 0,41 12,41" />
    {/* the pin arm, which springs open about the coil */}
    <g transform={`rotate(${32 * open} 2 40)`}><path d={`M6,41 L${w - 10},41`} /></g>
  </g>
);
export const S0209: React.FC = () => {
  const S = useS();
  const pc = SS.indexOf('(A /\\ B)');
  const px = colX(S9.x, S9.s, pc) - 20, pw = 8 * S9.s * 0.6 + 44;
  const py = lineTop(S9.y, S9.s, 0);
  const K1: P2 = [960, 430], K2: P2 = [1310, 640];
  const ft = S.ease('first', 18, 4);
  const f = S.f - S.at('first');
  const open = clamp01((f - 50) / 10), fall = clamp01((f - 60) / 24);
  const hyp = S.lin('hyp', 12);
  const H9 = 'axiom h : [@stop_split] (A so B)';
  const hy = 856;
  return (
    <>
      <H color={FAM.split}>Stop split</H>
      <Illus x={1590} y={150} />
      <Sheet x={S9.x} y={S9.y} w={S9.w} s={S9.s} name="task" lines={[SS]} />
      <Svg>
        <BranchG p={[960, S9.y + sheetH(1, 28)]} k={K1} kids={[[460, 510], [1310, 510]]} grow={S.ease('first', 18)} />
        <BranchG p={[1310, 510 + sheetH(1, 28)]} k={K2} kids={[[1110, 710], [1510, 710]]} grow={S.ease('again', 18)} />
      </Svg>
      <Knot k={K1} label="split_goal" o={S.lin('first', 8, 8)} />
      <Knot k={K2} label="split_goal" o={S.lin('again', 8, 8)} />
      <Sheet x={260} y={510} w={400} s={28} lines={['goal G : C']} o={clamp01((ft - 0.5) * 2)} />
      <Sheet x={980} y={510} w={660} s={28} lines={[fall > 0 ? 'goal G : A /\\ B' : 'goal G : [@stop_split] (A /\\ B)']} o={clamp01((ft - 0.5) * 2)} />
      <Sheet x={960} y={710} w={300} s={28} lines={['goal G : A']} o={S.lin('again', 10, 18)} />
      <Sheet x={1360} y={710} w={300} s={28} lines={['goal G : B']} o={S.lin('again', 10, 22)} />
      <Svg>
        {S.on('pin') ? <Pin x={px} y={py - 40 * (1 - S.ease('pin', 12))} w={pw} o={S.lin('pin', 8)} /> : null}
        {S.on('first') ? <Pin x={colX(980, 28, 23) - 20} y={lineTop(510, 28, 0)} w={pw} open={open} fall={fall} o={clamp01((ft - 0.5) * 2) * (1 - clamp01((fall - 0.6) * 2.5))} /> : null}
      </Svg>
      <Lbl at="first" d={30} out="again" x={1310} y={600} s={26} c={C.dim} center>blocked once, whole</Lbl>
      {hyp > 0 ? <>
        <Sheet x={100} y={hy} w={720} s={28} name="a hypothesis" lines={[H9]} o={hyp}>
          <div style={{position: 'absolute', left: 22 + (H9.indexOf(' so B')) * 16.8, top: 12, width: 5 * 16.8 + 2, height: 44, background: rgba('#18203f', 0.75 * S.lin('hyp', 12, 40)), borderRadius: 4}} />
        </Sheet>
        <Lbl at="hyp" d={50} x={860} y={hy - 2} s={28} c={C.text}>hint erased: no side condition</Lbl>
        <Lbl at="hyp" d={110} x={860} y={hy + 38} s={28} c={C.dim}>used as it stands, like a local lemma</Lbl>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0210 Case split (fractalNoise)
const CSG = 'goal G : ([@case_split] A \\/ B) -> C';
export const S0210: React.FC = () => {
  const S = useS();
  const t = S.f - S.at('mult');
  const bloom = S.on('mult') ? clamp01(t / 24) * (1 - S.lin('nys', 18, -22)) : 0;
  const cx = colX(100, 28, CSG.indexOf('[@')) + 7 * 16.8;
  const sway = S.on('nys') ? 8 * Math.exp(-(S.f - S.at('nys')) / 22) * Math.cos((S.f - S.at('nys')) / 5) : 0;
  return (
    <>
      {bloom > 0.01 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 0.5 * bloom, color: C.text,
          maskImage: 'radial-gradient(ellipse 62% 46% at 50% 76%, #000 40%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 62% 46% at 50% 76%, #000 40%, transparent 100%)'}}>
          <Fx w={1920} h={1080} effects={[fractalNoise({fractalType: 'basic', noiseType: 'block', scale: lerp(420, 190, clamp01(t / 110)), complexity: 1 + 5 * clamp01(t / 100), subScaling: 0.5, contrast: 1.5, brightness: -0.12, seed: 5})]}>
            <div style={{width: 1920, height: 1080, background: '#101a3a'}} />
          </Fx>
          <div style={{position: 'absolute', inset: 0, background: C.teal, mixBlendMode: 'multiply'}} />
        </div>
      ) : null}
      <H color={FAM.split}>Case split</H>
      <Sheet x={100} y={300} w={800} s={28} name="task" tag="copied from the source" lines={[CSG]} o={S.lin('cs', 10)} />
      <Svg>
        <BranchG p={[500, 300 + sheetH(1, 28)]} k={[500, 470]} kids={[[290, 560], [710, 560]]} grow={S.ease('cs', 20, 150)} />
        <BranchG p={[1420, 300 + sheetH(1, 28)]} k={[1420, 470]} kids={[[1420, 560]]} grow={S.ease('plain', 20, 14)} />
      </Svg>
      <Knot k={[500, 470]} label="split_goal" o={S.lin('cs', 8, 158)} />
      <Sheet x={100} y={560} w={380} s={28} lines={['goal G1 : A -> C']} o={S.lin('cs', 10, 166)} />
      <Sheet x={520} y={560} w={380} s={28} lines={['goal G2 : B -> C']} o={S.lin('cs', 10, 172)} />
      <Sheet x={1020} y={300} w={800} s={28} name="task" tag="illustration" lines={['goal G : (A \\/ B) -> C']} o={S.lin('plain', 10)} />
      <Knot k={[1420, 470]} label="split_goal" o={S.lin('plain', 8, 22)} />
      <Sheet x={1020} y={560} w={800} s={28} lines={['goal G : (A \\/ B) -> C']} o={S.lin('plain', 10, 30)} />
      <Lbl at="plain" d={44} x={1420} y={650} s={28} c={C.dim} center>unchanged: one goal</Lbl>
      {bloom > 0 ? <div style={{position: 'absolute', left: 460, top: 800, width: 1000, textAlign: 'center', opacity: bloom, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>
        <span style={{background: rgba(C.bg, 0.85), borderRadius: 14, padding: '10px 28px'}}>2 → 4 → 8 → 16 → …</span></div> : null}
      {S.on('nys') ? <>
        <Svg><line x1={cx} y1={300 + sheetH(1, 28) - 20} x2={cx + Math.sin(sway * Math.PI / 180) * 70} y2={300 + sheetH(1, 28) + 24} stroke={W.unknown} strokeWidth={3} /></Svg>
        <div style={{position: 'absolute', left: cx - 240, top: 300 + sheetH(1, 28) + 22, width: 316, boxSizing: 'border-box', textAlign: 'center', transformOrigin: '240px -44px', transform: `rotate(${sway}deg)`, opacity: S.lin('nys', 6),
          padding: '8px 12px', borderRadius: 10, background: '#2b2412', border: `3px solid ${W.unknown}`, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: W.unknown}}>behaviour may change</div>
      </> : null}
    </>
  );
};
