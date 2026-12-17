// Scenes for section 0: Intro
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tm, ULine, DemoRing, RuleMini, Spark, txt, lerp, useFade, useP, cw, gx} from '../motifs';

// ---------------------------------------------------------------- F01 How this works
/** A face-down tile (its back numbered), or face-up when a face is given. */
export const TileBack: React.FC<{n: number; w?: number; h?: number}> = ({n, w = 112, h = 140}) => (
  <div style={{position: 'absolute', inset: 0, width: w, height: h, borderRadius: 14, background: `repeating-linear-gradient(45deg, ${C.panel2} 0 10px, ${C.panel} 10px 20px)`, border: `2.5px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 12px 26px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: 62, height: 62, borderRadius: 31, background: C.bg, border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.slate}}>{n}</div>
  </div>
);

export const F01: React.FC = () => {
  const S = useS();
  const P = useP();
  const dim = P('7.36s', 18) * (1 - P('11.44s', 16));
  const TW = 112, TG = 22, TX = (1920 - (10 * TW + 9 * TG)) / 2;
  const cards = [
    {t: 'Question', at: '5.28s', c: C.slate},
    {t: '4 s', at: '6.48s', c: C.amber},
    {t: 'Answer', at: '11.44s', c: C.green},
    {t: 'In plain words', at: '12.24s', c: C.green},
  ];
  const CWD = 300, CG = 90, CX = (1920 - (4 * CWD + 3 * CG)) / 2, CY = 690;
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={dim > 0.001 ? [brightness({amount: -0.45 * dim})] : []}>
        {/* the table, with a pool of lamplight */}
        <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 1100px 640px at 50% 40%, ${rgba('#ffd99a', 0.11)}, transparent 70%)`}} />
        <div style={{position: 'absolute', left: 0, top: 150, width: 1920, textAlign: 'center', ...txt(112, 800, C.text), opacity: S.lin(0, 10)}}>Pause and Try</div>
        <div style={{position: 'absolute', left: 0, top: 300, width: 1920, textAlign: 'center', ...txt(40, 500, C.dim), opacity: S.lin(4, 12)}}>Ten worked problems in the untyped lambda calculus</div>
        {Array.from({length: 10}, (_, i) => {
          if (!S.on('0.26s', i * 2)) return null;
          const p = S.sp('0.26s', i * 2, {damping: 16, stiffness: 140});
          return (
            <div key={i} style={{position: 'absolute', left: TX + i * (TW + TG) + (1 - p) * 500, top: 410, width: TW, height: 140, opacity: Math.min(1, p * 2)}}>
              <TileBack n={i + 1} />
            </div>
          );
        })}
        {cards.map((c, i) => {
          if (!S.on('strip', i * 4)) return null;
          const slot = S.ease('strip', 14, i * 4);
          const lay = S.on(c.at) ? S.sp(c.at, 0, {damping: 14, stiffness: 140}) : 0;
          const x = CX + i * (CWD + CG);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: x, top: CY, width: CWD, height: 130, borderRadius: 18, border: `2.5px dashed ${rgba(C.slate, 0.5)}`, opacity: slot}} />
              {lay > 0 ? (
                <div style={{position: 'absolute', left: x, top: CY - (1 - lay) * 60, width: CWD, height: 130, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${c.c}`, borderTop: `7px solid ${c.c}`, opacity: Math.min(1, lay * 1.6), transform: `rotate(${(1 - lay) * -6}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 34px rgba(0,0,0,0.45)'}}>
                  <span style={txt(i === 1 ? 50 : 38, 800, c.c)}>{c.t}</span>
                </div>
              ) : null}
              {i < 3 ? (
                <svg width={CG} height={130} style={{position: 'absolute', left: x + CWD, top: CY, opacity: slot}}>
                  <path d={`M18 65 H${CG - 22}`} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
                  <path d={`M${CG - 34} 53 L${CG - 20} 65 L${CG - 34} 77`} fill="none" stroke={C.dim} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </React.Fragment>
          );
        })}
      </Fx>
      <DemoRing x={1760} y={160} f0={S.at('8.32s')} f1={S.at('10.64s')} />
    </>
  );
};

// ---------------------------------------------------------------- F02 The toolkit
const LX = 230, LY = 112, LW = 1460, LH = 776; // the lid (the rule card)
const RY0 = 84, RH = 134; // rows
const COL2 = 330, COL3 = 990;

const Row: React.FC<{i: number; at: string; name: string; children: React.ReactNode; ex?: React.ReactNode}> = ({i, at, name, children, ex}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 14);
  return (
    <div style={{position: 'absolute', left: 0, top: RY0 + i * RH, width: LW, height: RH, opacity: p}}>
      {i > 0 ? <div style={{position: 'absolute', left: 30, right: 30, top: 0, height: 0, borderTop: `1.5px solid ${C.line}`}} /> : null}
      <div style={{position: 'absolute', left: 30, top: 18, display: 'flex', gap: 14, alignItems: 'baseline', transform: `translateX(${(1 - p) * -20}px)`}}>
        <span style={txt(30, 800, C.blue, true)}>{i + 1}</span>
        <span style={txt(32, 800, C.text)}>{name}</span>
      </div>
      <div style={{position: 'absolute', left: COL2, top: 16, width: 620, ...txt(26, 500, C.text), lineHeight: 1.3}}>{children}</div>
      {ex}
    </div>
  );
};
const mk = (t: string, c: string = C.amber) => <span style={{fontFamily: MONO, color: c, fontSize: '0.95em', whiteSpace: 'pre'}}>{t}</span>;

export const F02: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const open = P('0.40s', 26);
  const shut = P('31.04s', 14);
  const ang = lerp(lerp(88, 0, open), 55, shut);
  const lidO = 1 - shut;
  // row 1 examples
  const ghost = fade('4.96s', '6.4s', 10);
  const s1 = 34, e1x = COL3, e1y = 14;
  // row 2: x's retype as y
  const rq = P('9.04s', 12);
  // row 4: N drops in
  const drop = P('20.96s', 14);
  // row 5
  const cr = P('27.44s', 18);
  return (
    <>
      {/* the box base (illustration) */}
      <div style={{position: 'absolute', left: LX - 30, top: LY + LH, width: LW + 60, height: 74, borderRadius: '6px 6px 16px 16px', background: `linear-gradient(180deg, #3a3226, #2a241c)`, border: `2px solid #5a4c38`, opacity: S.lin(0, 8) * (1 - shut)}} />
      {shut < 0.5 ? <Illus x={LX + LW - 190} y={LY + LH + 92} /> : null}
      <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: LH, perspective: 1800, perspectiveOrigin: '50% 100%', opacity: lidO}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 100%', transform: `rotateX(${ang}deg)`, borderRadius: 22, background: ang > 60 ? '#3a3226' : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${ang > 60 ? '#5a4c38' : C.line}`, borderTop: ang > 60 ? undefined : `6px solid ${C.blue}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
          {ang <= 60 ? (
            <>
              <div style={{position: 'absolute', left: 30, top: 22, ...txt(30, 800, C.blue), letterSpacing: 3, textTransform: 'uppercase', opacity: P('0.40s', 10, 12)}}>The toolkit</div>
              {S.on('r1') ? <div style={{position: 'absolute', left: COL3, top: 26}}><Illus x={0} y={0} t="for example" at="r1" /></div> : null}
              <Row i={0} at="r1" name="Writing terms" ex={
                <>
                  <Tm x={e1x} y={e1y} s={s1} t="(xy)z" st={(i) => (i === 0 || i === 3 ? {o: ghost * 0.6, c: C.dim} : {dx: (i < 3 ? -1 : -2) * cw(s1) * (1 - ghost)})} />
                  <Tm x={e1x + 200} y={e1y} s={s1} t="λx. M N" />
                  <ULine x={e1x + 200} y={e1y - 4} s={s1} a={0} b={7} p={P('6.88s', 18)} c={C.blue} />
                  <div style={{position: 'absolute', left: e1x, top: e1y + 64, ...txt(24, 500, C.dim)}}>groups left · reaches right</div>
                </>
              }>Application groups to the left: {mk('xyz', C.text)} is {mk('(xy)z', C.text)}. A {mk('λ', C.blue)} reaches as far right as it can. {mk('λxy. M', C.text)} is short for {mk('λx. λy. M', C.text)}.</Row>
              <Row i={1} at="r2" name="Renaming (α)" ex={
                <>
                  <Tm x={COL3} y={14} s={34} t="λx. x" st={(i) => (i === 1 || i === 4 ? {ch2: 'y', q: rq} : undefined)} />
                  <div style={{position: 'absolute', left: COL3 + 190, top: 22, ...txt(26, 600, C.dim)}}>{rq > 0.5 ? 'same term, new name' : ''}</div>
                </>
              }>
                {mk('λx. M  =α  λy. M', C.text)}, with x renamed to y.
                <div style={{...txt(24, 500, C.dim), opacity: fade('10.88s'), marginTop: 4}}>if y is not free in M, and not a binder inside M. Also inside any subterm.</div>
              </Row>
              <Row i={2} at="r3" name="Substitution" ex={
                <>
                  <Tm x={COL3} y={14} s={34} t="(λy. x)[x := y]" />
                  <Spark x={gx(COL3, 34, 1)} y={18} p={S.on('14.32s') ? S.lin('14.32s', 22) : 0} />
                  <div style={{position: 'absolute', left: COL3, top: 70, ...txt(26, 700, C.red), opacity: fade('14.32s')}}>rename it first</div>
                </>
              }>{mk('M[x := N]', C.text)} replaces only the <b style={{color: C.text}}>free</b> x's. Before going under a {mk('λ', C.blue)} that would capture a free variable of N, rename that {mk('λ', C.blue)}.</Row>
              <Row i={3} at="r4" name="β-step" ex={
                <>
                  <div style={{position: 'absolute', left: COL3, top: 18, width: 210, height: 84, borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.1)}}>
                    <span style={{position: 'absolute', left: 18, top: 18, ...txt(34, 700, C.text, true)}}>M</span>
                    <div style={{position: 'absolute', left: 90, top: 14, width: 96, height: 56, borderRadius: 10, border: `2.5px dashed ${rgba(C.orange, 1 - drop)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.orange, true), opacity: 1}}>{drop < 0.5 ? 'x' : ''}</div>
                  </div>
                  <div style={{position: 'absolute', left: lerp(COL3 + 250, COL3 + 104, drop), top: lerp(20, 32, drop) - Math.sin(Math.PI * drop) * 30, width: 70, height: 50, borderRadius: 10, background: rgba(C.orange, 0.25), border: `2.5px solid ${C.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text, true), opacity: S.on('r4', 10) ? S.lin('r4', 10, 10) : 0}}>N</div>
                </>
              }>{mk('(λx. M)N  →β  M[x := N]', C.text)}. {mk('↠β', C.amber)} means zero or more steps; {mk('=β', C.amber)} means joined by steps in either direction.</Row>
              <Row i={4} at="r5" name="Outcomes" ex={
                <>
                  <div style={{position: 'absolute', left: COL3, top: 14, padding: '4px 14px', borderRadius: 10, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.12), ...txt(26, 700, C.green), opacity: fade('24.40s'), whiteSpace: 'nowrap'}}>no redex left</div>
                  <svg width={440} height={RH} style={{position: 'absolute', left: COL3, top: 0, overflow: 'visible', opacity: S.on('27.44s') ? S.lin('27.44s', 8) : 0}}>
                    <text x={250} y={40} fill={C.text} fontFamily={MONO} fontSize={30}>M</text>
                    <text x={400} y={40} fill={C.text} fontFamily={MONO} fontSize={30}>N</text>
                    <path d={`M268 52 L${lerp(268, 330, cr)} ${lerp(52, 104, cr)}`} stroke={C.amber} strokeWidth={4} strokeLinecap="round" />
                    <path d={`M408 52 L${lerp(408, 342, cr)} ${lerp(52, 104, cr)}`} stroke={C.amber} strokeWidth={4} strokeLinecap="round" />
                    <circle cx={336} cy={112} r={9} fill={C.green} opacity={cr} />
                  </svg>
                </>
              }>A <b style={{color: C.green}}>β-normal form</b> has no redex left. <b style={{color: C.text}}>Church–Rosser:</b> if two terms are β-equal, they reduce to a common term.</Row>
            </>
          ) : (
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(60, 800, '#8a7556')}}>?</div>
          )}
        </div>
      </div>
      <RuleMini at="31.04s" />
    </>
  );
};
