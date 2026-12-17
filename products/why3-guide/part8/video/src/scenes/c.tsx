// Chapter 2, making instances: S0201 to S0210.
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {C, FONT, MONO, In, Svg, Ring, Arrow, rgba, useS} from '../kit';
import {W, Fx, Illus, IllusNote, GoalChip, Lb, Txt, CodeBox, Code, lineY, colX, H, SYM, PaintCanvas, ChipAt, lerp, clamp01,
  CLONE_INT, CLONE_ADD, CLONE_SLIP, MOD_A, MOD_B1, MOD_B2} from './_shared';
import {TALLY} from '../model';

/** A highlight box over columns [c0, c1) of line i in a CodeBox at (x, y). */
const Mark: React.FC<{x: number; y: number; size: number; line: number; c0: number; c1: number; color: string; p: number; head?: boolean}> = ({x, y, size, line, c0, c1, color, p, head = true}) => (
  p > 0 ? <div style={{position: 'absolute', left: colX(x, size, c0) - 4, top: lineY(y, size, line, head) - 2, width: (c1 - c0) * size * 0.6 + 8, height: size * 1.38 + 2,
    border: `3px solid ${color}`, borderRadius: 6, background: rgba(color, 0.12), opacity: p}} /> : null
);

// ---------------------------------------------------------------- S0201 Clone with integers
export const S0201: React.FC = () => {
  const S = useS();
  const X = 90, Y = 300, Z = 30;
  return (
    <>
      <H color={SYM.t}>Clone with integers</H>
      <CodeBox x={X} y={Y} code={CLONE_INT} size={Z} title="a new module" tag="copied from the source" hl={S.on('clone') ? [3] : []} />
      <Mark x={X} y={Y} size={Z} line={2} c0={17} c1={29} color={SYM.t} p={S.lin('t', 8)} />
      <Mark x={X} y={Y} size={Z} line={2} c0={31} c1={44} color={SYM.one} p={S.lin('one', 8)} />
      <Mark x={X} y={Y} size={Z} line={2} c0={46} c1={59} color={SYM.mul} p={S.lin('mul', 8)} />
      <PaintCanvas x={1330} y={600} paint={{t: S.ease('t', 18, 6), one: S.ease('one', 18, 6), mul: S.ease('mul', 18, 6)}} labels={{t: 'int', one: '1', mul: '×'}} />
      <Lb at="clone" d={8} x={1330} y={540} s={26} c={C.dim} it>Exp's canvas, painted in by the clone</Lb>
      <Lb at="clone" d={14} x={X} y={620} s={28} c={C.text} w={1100}>copy the module, substituting symbols as it goes</Lb>
      <Lb at="mul" d={8} x={X} y={680} s={28} c={C.dim} it>(*) is the multiplication operator, in brackets</Lb>
      <Lb at="four" x={X} y={760} s={32} c={W.proved} wt={800}>the whole module: four lines</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Two namespaces (homing lines)
export const S0202: React.FC = () => {
  const S = useS();
  const X = 330, Y = 520, Z = 34;
  const line = CLONE_INT.split('\n')[2].trim();
  const cx = (c: number) => colX(X, Z, c + 0.5) + Z * 0.3;
  const top = lineY(Y, Z, 0, false), bot = top + Z * 1.38;
  return (
    <>
      <H color={SYM.one}>Two namespaces</H>
      <CodeBox x={X} y={Y} code={line} size={Z} />
      <Mark x={X} y={Y} size={Z} line={0} c0={33} c1={36} color={SYM.one} p={S.lin('left', 8)} head={false} />
      <Mark x={X} y={Y} size={Z} line={0} c0={39} c1={42} color={C.teal} p={S.lin('right', 8)} head={false} />
      {/* the module being cloned */}
      <In at="left" x={140} y={250} from="fade">
        <div style={{border: `2px solid ${C.line}`, borderRadius: 14, background: W.code, padding: '12px 20px', color: C.text, width: 420}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.slate, marginBottom: 6}}>Exp</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>type t</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text, background: rgba(SYM.one, 0.18 * S.lin('left', 10, 14)), borderRadius: 6}}>val constant one : t</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>val function mul t t : t</div>
        </div>
      </In>
      {/* here: the cloning module, with int.Int */}
      <In at="right" x={1180} y={760} from="fade">
        <div style={{border: `2px solid ${C.line}`, borderRadius: 14, background: W.code, padding: '12px 20px', color: C.text, width: 560}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.slate, marginBottom: 6}}>here: use int.Int brings in</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>type int</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text, background: rgba(C.teal, 0.18 * S.lin('right', 10, 14)), borderRadius: 6}}>constant one : int</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>( * ) : int -&gt; int -&gt; int</div>
        </div>
      </In>
      <IllusNote x={1180} y={960} at="right">the shape of int.Int</IllusNote>
      <Svg>
        <Arrow x1={cx(34)} y1={top - 4} x2={560} y2={348} at="left" d={4} color={SYM.one} bend={-60} dur={20} />
        <Arrow x1={cx(40)} y1={bot + 4} x2={1180} y2={850} at="right" d={4} color={C.teal} bend={60} dur={20} />
        {/* fainter: t / int and mul / (*) */}
        <g opacity={0.45}>
          <Arrow x1={cx(20)} y1={top - 4} x2={562} y2={312} at="use" d={10} color={SYM.t} bend={-20} w={3} dur={18} />
          <Arrow x1={cx(25)} y1={bot + 4} x2={1176} y2={818} at="use" d={18} color={SYM.t} bend={50} w={3} dur={18} />
          <Arrow x1={cx(49)} y1={top - 4} x2={562} y2={384} at="use" d={26} color={SYM.mul} bend={-30} w={3} dur={18} />
          <Arrow x1={cx(55)} y1={bot + 4} x2={1746} y2={886} at="use" d={34} color={SYM.mul} bend={-150} w={3} dur={18} />
        </g>
      </Svg>
      <Lb at="right" d={20} x={330} y={680} s={28} c={C.text}>left: inside the module being cloned  ·  right: here</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Axioms become goals (starburst)
export const S0203: React.FC = () => {
  const S = useS();
  const KEY = {x: 160, y: 260, w: 760, h: 170};
  const burst = S.on('lemma') ? S.ease('lemma', 40) : 0;
  const burstOut = S.lin('lemma', 30, 50);
  const R = lerp(60, 820, burst);
  const fold = S.ease('keep', 22, 26);
  const CL = {x: 160, y: 500};
  return (
    <>
      {S.on('lemma') && burstOut < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - burstOut, color: C.text,
          WebkitMaskImage: `radial-gradient(circle ${R}px at ${KEY.x + KEY.w / 2}px ${KEY.y + KEY.h / 2}px, black 10%, transparent 100%)`,
          maskImage: `radial-gradient(circle ${R}px at ${KEY.x + KEY.w / 2}px ${KEY.y + KEY.h / 2}px, black 10%, transparent 100%)`}}>
          <Fx x={24} y={24} w={1872} h={1010} effects={[starburst({rays: 28, colors: ['#5a4614', '#0a0f1f'], rotation: (S.f - S.at('lemma')) * 0.6, smoothness: 0.3,
            origin: [(KEY.x + KEY.w / 2 - 24) / 1872, (KEY.y + KEY.h / 2 - 24) / 1010]})]}>
            <div style={{position: 'absolute', inset: 0, background: '#000'}} />
          </Fx>
        </div>
      ) : null}
      <H color={C.gold}>Axioms become goals</H>
      {/* the canvas key */}
      <div style={{position: 'absolute', left: KEY.x, top: KEY.y, width: KEY.w, boxSizing: 'border-box', border: `2px solid ${C.line}`, borderRadius: 14, background: rgba(C.panel, 0.95), padding: '14px 20px', color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, fontStyle: 'italic'}}>Exp's key: any colour may be used, provided:</div>
        <div style={{fontFamily: MONO, fontSize: 25, color: C.text, marginTop: 6}}>one_neutral: mul one x = x = mul x one</div>
        <div style={{fontFamily: MONO, fontSize: 25, color: C.text}}>mul_assoc: mul x (mul y z) = mul (mul x y) z</div>
      </div>
      <CodeBox x={CL.x} y={CL.y} code={CLONE_INT.split('\n')[2].trim()} size={28} />
      <Lb at="lemma" d={10} x={1000} y={290} s={28} c={C.gold} wt={700} w={760}>a clone turns every axiom into a lemma: a claim to prove</Lb>
      <ChipAt at="two" x={CL.x} y={615} name="one_neutral" status="proved" from="unknown" flip="proved" size={32} />
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${fold * 40}px, ${fold * -330}px) scale(${1 - 0.5 * fold})`, opacity: 1 - fold, color: C.text}}>
        <ChipAt at="two" d={10} x={CL.x + 380} y={615} name="mul_assoc" status="proved" from="unknown" flip="proved" size={32} />
      </div>
      {S.on('keep') ? <div style={{position: 'absolute', left: CL.x, top: 760, opacity: S.lin('keep', 12), color: C.text}}>
        <Code code={`${CLONE_INT.split('\n')[2].trim()}, axiom mul_assoc`} size={26} style={{opacity: 0.85, borderStyle: 'dashed'}} />
      </div> : null}
      <Illus x={CL.x} y={712} at="keep" d={4} t="illustration" />
      {S.on('keep') ? <div style={{position: 'absolute', left: colX(CL.x, 26, 59) - 8, top: lineY(760, 26, 0, false) - 4, width: 15 * 26 * 0.6 + 16, height: 40, border: `3px solid ${C.gold}`, borderRadius: 6, opacity: S.lin('keep', 10, 6)}} /> : null}
      <Lb at="keep" d={30} x={CL.x + 380} y={624} s={26} c={C.dim} it>kept as an axiom: no goal</Lb>
      <Lb at="safe" x={CL.x} y={890} s={28} c={C.text} wt={700}>by default: every axiom must be proved, the safe choice</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0204 Pause: a slip of the finger
export const S0204: React.FC = () => (
  <>
    <H color={C.amber}>A slip of the finger</H>
    <In at="q" x={160} y={300} from="fade">
      <div style={{position: 'relative', color: C.text}}><Code code={CLONE_SLIP} size={30} /></div>
    </In>
    <Illus x={160} y={256} at="q" />
    <In at="q" d={6} x={160} y={420} from="fade"><div style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>meant addition, but left <span style={{fontFamily: MONO, color: C.text}}>one = one</span></div></In>
    <ChipAt at="q" d={10} x={160} y={520} name="one_neutral" status="unknown" size={34} />
    <ChipAt at="q" d={14} x={560} y={520} name="mul_assoc" status="unknown" size={34} />
    <In at="q" d={18} x={160} y={650} from="fade"><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>Which goal fails?</div></In>
    <Ring x={1500} y={600} r={90} />
  </>
);

// ---------------------------------------------------------------- S0205 Answer (a dog on a leash)
export const S0205: React.FC = () => {
  const S = useS();
  const TR = {x0: 260, x1: 1260, y: 720};
  const sx = (v: number) => TR.x0 + ((v + 4) / 9) * (TR.x1 - TR.x0);
  const t = Math.max(0, S.f - S.at('fails')) / 30;
  const owner = Math.max(-3, Math.min(3, 3 * Math.sin(t * 0.9)));
  const ox = sx(owner), dx = sx(owner + 1);
  const walk = Math.sin(t * 9) * 4;
  return (
    <>
      <H color={W.invalid}>One is not neutral for addition</H>
      <div style={{position: 'absolute', left: 1240, top: 260, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22, color: C.text}}>
        <GoalChip name="one_neutral" status="invalid" from="unknown" at="fails" size={34} />
        <GoalChip name="mul_assoc" status="proved" from="unknown" at="holds" size={34} />
      </div>
      <Lb at="fails" d={10} x={1240} y={430} s={28} c={C.text} mono>1 + x ≠ x</Lb>
      <Lb at="holds" d={10} x={1240} y={480} s={28} c={C.text} mono>(x + y) + z = x + (y + z)</Lb>
      {S.on('fails') ? <Svg>
        <g opacity={S.lin('fails', 12)}>
          <line x1={TR.x0} y1={TR.y} x2={TR.x1} y2={TR.y} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
          {[-3, -2, -1, 0, 1, 2, 3, 4].map(v => <g key={v}>
            <line x1={sx(v)} y1={TR.y - 10} x2={sx(v)} y2={TR.y + 10} stroke={C.dim} strokeWidth={3} />
            <text x={sx(v)} y={TR.y + 46} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.dim}>{v < 0 ? `−${-v}` : v}</text>
          </g>)}
          {/* owner */}
          <g transform={`translate(${ox} ${TR.y - 14})`}>
            <circle cx={0} cy={-150} r={22} fill={SYM.t} />
            <line x1={0} y1={-128} x2={0} y2={-60} stroke={SYM.t} strokeWidth={8} strokeLinecap="round" />
            <line x1={0} y1={-60} x2={-18 + walk} y2={0} stroke={SYM.t} strokeWidth={8} strokeLinecap="round" />
            <line x1={0} y1={-60} x2={18 - walk} y2={0} stroke={SYM.t} strokeWidth={8} strokeLinecap="round" />
            <line x1={0} y1={-110} x2={30} y2={-80} stroke={SYM.t} strokeWidth={7} strokeLinecap="round" />
            <text x={0} y={-190} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text}>x</text>
          </g>
          {/* leash */}
          <path d={`M${ox + 30},${TR.y - 94} Q${(ox + dx) / 2},${TR.y - 40} ${dx - 30},${TR.y - 56}`} fill="none" stroke={SYM.one} strokeWidth={4} />
          <text x={(ox + dx) / 2} y={TR.y - 70} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={SYM.one}>1</text>
          {/* dog */}
          <g transform={`translate(${dx} ${TR.y - 14})`}>
            <rect x={-38} y={-60} width={70} height={30} rx={14} fill={SYM.mul} />
            <circle cx={36} cy={-62} r={15} fill={SYM.mul} />
            <line x1={-30} y1={-32} x2={-32 + walk} y2={0} stroke={SYM.mul} strokeWidth={6} />
            <line x1={24} y1={-32} x2={22 - walk} y2={0} stroke={SYM.mul} strokeWidth={6} />
            <text x={0} y={-96} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.text}>1 + x</text>
          </g>
        </g>
      </Svg> : null}
      <Lb at="fails" d={20} x={260} y={820} s={26} c={C.dim} it>the dog is always one step ahead, never level</Lb>
      <Lb at="slip" d={4} x={1240} y={560} w={620} s={28} c={C.gold} wt={700}>caught at once: a goal in the clone that can't be proved</Lb>
      <Lb at="seven" x={260} y={890} s={32} mono c={C.text} wt={700}>exp 2 3 = 2 + (2 + (2 + 1)) = 7</Lb>
      <Lb at="seven" d={10} x={1000} y={892} s={30} c={W.invalid} wt={700}>not 6</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0206 What is not proved again (a moving van)
const BOXES = [{n: 'exp_add', cue: 'lem', d: 0}, {n: 'exp_mul', cue: 'lem', d: 24}, {n: 'exp', cue: 'defs', d: 0}, {n: 'fast_exp', cue: 'defs', d: 24}];
export const S0206: React.FC = () => {
  const S = useS();
  const HOUSE = {x: 1120, y: 330, w: 700, h: 560};
  const slots = [[HOUSE.x + 40, 560], [HOUSE.x + 370, 560], [HOUSE.x + 40, 720], [HOUSE.x + 370, 720]];
  const van = {x: 120, y: 560};
  const relabel = (k: number) => (k < 2 ? S.ease('sub', 16, k * 10) : S.ease('defs', 16, 30 + (k - 2) * 10));
  return (
    <>
      <H color={W.proved}>What is not proved again</H>
      <Svg>
        <g opacity={S.lin('all', 12)}>
          {/* house */}
          <path d={`M${HOUSE.x - 20},${HOUSE.y + 110} L${HOUSE.x + HOUSE.w / 2},${HOUSE.y - 30} L${HOUSE.x + HOUSE.w + 20},${HOUSE.y + 110} Z`} fill={rgba(C.violet, 0.25)} stroke={C.violet} strokeWidth={4} />
          <rect x={HOUSE.x} y={HOUSE.y + 110} width={HOUSE.w} height={HOUSE.h - 110} fill={rgba(C.panel, 0.7)} stroke={C.violet} strokeWidth={4} />
          {/* van */}
          <rect x={van.x} y={van.y} width={460} height={260} rx={16} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
          <path d={`M${van.x + 460},${van.y + 80} L${van.x + 600},${van.y + 80} L${van.x + 660},${van.y + 170} L${van.x + 660},${van.y + 260} L${van.x + 460},${van.y + 260} Z`} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={4} />
          <circle cx={van.x + 110} cy={van.y + 270} r={36} fill={C.bg} stroke={C.slate} strokeWidth={6} />
          <circle cx={van.x + 540} cy={van.y + 270} r={36} fill={C.bg} stroke={C.slate} strokeWidth={6} />
          <text x={van.x + 230} y={van.y + 60} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.slate}>from Exp</text>
        </g>
      </Svg>
      <Txt x={HOUSE.x + HOUSE.w / 2} y={HOUSE.y + 130} s={26} mono center width={700} c={C.text} o={S.lin('all', 12)}>ExponentiationBySquaring</Txt>
      {BOXES.map((b, k) => {
        if (!S.on(b.cue, b.d)) return null;
        const p = S.ease(b.cue, 30, b.d);
        const sx = van.x + 30 + (k % 2) * 210, sy = van.y + 100;
        const [tx, ty] = slots[k];
        const x = lerp(sx, tx, p), y = lerp(sy, ty, p) - Math.sin(Math.PI * p) * 120;
        return <Carton key={k} x={x} y={y} name={b.n} label={relabel(k) > 0.5 ? 'int' : 't'} relabel={relabel(k)} />;
      })}
      <Lb at="lem" d={20} x={120} y={300} w={900} s={28} c={C.text}>lemmas: not proved again, statements rewritten</Lb>
      <Lb at="defs" d={20} x={120} y={360} w={900} s={28} c={C.text}>definitions: not re-verified, types and bodies rewritten</Lb>
      <Lb at="fresh" x={HOUSE.x + 20} y={920} s={30} mono c={W.proved} wt={700}>fast_exp : int -&gt; int -&gt; int</Lb>
      <Lb at="only" x={120} y={920} s={28} c={C.dim} it>substitute only the symbols you want</Lb>
    </>
  );
};
const Carton: React.FC<{x: number; y: number; name: string; label: string; relabel: number; o?: number}> = ({x, y, name, label, relabel, o = 1}) => {
  const peel = relabel > 0 && relabel < 0.5 ? relabel * 2 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 290, height: 130, opacity: o, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#8a6a44', border: '3px solid #5e4528'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 48, height: 32, background: rgba(W.proved, 0.85), display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg}}>✓ proved once</div>
      <div style={{position: 'absolute', left: 12, top: 10, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#1c1208'}}>{name}</div>
      <div style={{position: 'absolute', right: 10, bottom: 8, minWidth: 64, padding: '0 8px', height: 38, borderRadius: 4, background: '#f4efe2', border: '2px solid #5e4528',
        fontFamily: MONO, fontSize: 26, fontWeight: 700, color: label === 'int' ? '#2a6a3a' : '#3a4a7a', textAlign: 'center', lineHeight: '38px',
        transform: `rotate(${-peel * 25}deg) translateY(${-peel * 10}px)`, transformOrigin: '100% 100%'}}>{label}</div>
    </div>
  );
};

// ---------------------------------------------------------------- S0207 Clone with addition (a tally sheet)
export const S0207: React.FC = () => {
  const S = useS();
  const X = 90, Y = 240, Z = 28;
  const goalY = lineY(Y, Z, 3);
  const T = {x: 200, y: 630, rh: 62};
  return (
    <>
      <H color={SYM.mul}>Clone with addition</H>
      <CodeBox x={X} y={Y} code={CLONE_ADD} size={Z} title="another module" tag="copied from the source" hl={S.on('goal') ? [4] : S.on('clone') ? [3] : []} />
      <In at="goal" x={X + 470} y={goalY - 1} from="pop"><GoalChip name="G" status="proved" from="unknown" at={S.at('goal', 45)} size={26} /></In>
      <Txt x={1230} y={210} s={24} c={C.dim} o={S.lin('clone', 10)}>× clone</Txt>
      <Txt x={1560} y={210} s={24} c={C.dim} o={S.lin('clone', 10)}>+ clone</Txt>
      <PaintCanvas x={1230} y={250} scale={0.62} paint={{t: 1, one: 1, mul: 1}} labels={{t: 'int', one: '1', mul: '×'}} o={S.lin('clone', 10) * 0.7} />
      <PaintCanvas x={1560} y={250} scale={0.62} paint={{t: S.ease('clone', 16, 8), one: S.ease('clone', 16, 18), mul: S.ease('clone', 16, 28)}} labels={{t: 'int', one: '0', mul: '+'}} o={S.lin('clone', 10)} />
      <Lb at="clone" d={36} x={1230} y={460} w={640} s={26} c={C.dim} it>exp x n: x added to itself n times</Lb>
      {/* the tally sheet */}
      {S.on('russ') ? <div style={{position: 'absolute', left: T.x - 40, top: T.y - 70, width: 640, height: 400, borderRadius: 10, background: '#efe8d6', opacity: S.lin('russ', 12) * 0.12, border: `2px solid ${C.line}`}} /> : null}
      <Lb at="russ" x={T.x} y={T.y - 56} s={26} c={C.slate} wt={700}>halve</Lb>
      <Lb at="russ" x={T.x + 260} y={T.y - 56} s={26} c={C.slate} wt={700}>double</Lb>
      {TALLY.map((r, k) => {
        const struck = !r.keep;
        const sp = S.ease('strike', 14, 6);
        return <React.Fragment key={k}>
          <Lb at="halve" d={k * 12} x={T.x} y={T.y + k * T.rh} s={34} mono c={C.text}>{String(r.h)}</Lb>
          <Lb at="double" d={k * 12} x={T.x + 260} y={T.y + k * T.rh} s={34} mono c={C.text} o={struck ? 1 - 0.55 * sp : 1}>{String(r.d)}</Lb>
          {struck && S.on('strike') ? <div style={{position: 'absolute', left: T.x - 20, top: T.y + k * T.rh + 22, width: 420 * sp, height: 4, background: C.red, borderRadius: 2}} /> : null}
          {r.keep && S.on('sum') ? <div style={{position: 'absolute', left: lerp(T.x + 260, T.x + [0, 0, 4, 9][k] * 20.4, S.ease('sum', 22, k * 8)), top: lerp(T.y + k * T.rh, T.y + 4 * T.rh + 10, S.ease('sum', 22, k * 6)),
            fontFamily: MONO, fontSize: 34, lineHeight: 1.25, color: W.proved, fontWeight: 700}}>{r.d}</div> : null}
        </React.Fragment>;
      })}
      <Lb at="sum" d={30} x={T.x} y={T.y + 4 * T.rh + 10} s={34} mono c={C.text} wt={700} style={{whiteSpace: 'pre'}}>{'  +    +    = 91'}</Lb>
      <Lb at="none" x={900} y={620} s={30} c={W.proved} wt={800}>the algorithm: no new proof</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0208 Defined symbols can be substituted too (a game of pairs)
const KINDS = [
  {k: 'k1', back: 'logic function / predicate', face: 'predicate pos'},
  {k: 'k2', back: '(co)inductive predicate', face: 'inductive ev'},
  {k: 'k3', back: 'algebraic type', face: "type 'a list"},
  {k: 'k4', back: 'immutable record, no invariant', face: '{ a; b }'},
  {k: 'k5', back: 'range type', face: '<range 0 9>'},
  {k: 'k6', back: 'floating-point type', face: '<float 8 24>'},
];
const PairCard: React.FC<{x: number; y: number; flip: number; back: string; face: string}> = ({x, y, flip, back, face}) => {
  const showFace = flip >= 0.5;
  const sx = Math.abs(Math.cos(Math.PI * flip));
  return <div style={{position: 'absolute', left: x, top: y, width: 230, height: 150, transform: `scaleX(${Math.max(0.02, sx)})`, color: C.text}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, boxSizing: 'border-box', padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      background: showFace ? '#f2ecdc' : `repeating-linear-gradient(45deg, ${C.panel2}, ${C.panel2} 10px, ${C.panel} 10px, ${C.panel} 20px)`,
      border: `3px solid ${showFace ? W.proved : C.line}`, fontFamily: showFace ? MONO : FONT, fontSize: showFace ? 26 : 24, fontWeight: 700, color: showFace ? '#1a2238' : C.text, lineHeight: 1.2}}>
      {showFace ? <div><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#5a6280', lineHeight: 1.12}}>{back}</div><div style={{whiteSpace: 'nowrap', marginTop: 4}}>{face}</div></div> : back}
    </div>
  </div>;
};
export const S0208: React.FC = () => {
  const S = useS();
  const hl = S.on('modA') ? [3, 5, 7, 10] : [];
  return (
    <>
      <H color={C.violet}>Defined symbols can be substituted too</H>
      <CodeBox x={90} y={240} code={MOD_A} size={26} title="module A" tag="copied from the source" hl={hl} hlColor={C.violet} o={0.55 + 0.45 * S.lin('modA', 10)} />
      {KINDS.map((k, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = 820 + col * 520, y = 250 + row * 200;
        return <React.Fragment key={k.k}>
          <In at="defs" d={i * 3} x={0} y={0} from="fade">
            <PairCard x={x} y={y} flip={S.ease(k.k, 14)} back={k.back} face={k.face} />
            <PairCard x={x + 250} y={y} flip={S.ease(k.k, 14, 10)} back={k.back} face={k.face} />
          </In>
        </React.Fragment>;
      })}
      <Lb at="exact" x={820} y={860} s={28} c={C.gold} wt={700}>a pair only matches if the two faces are identical</Lb>
      <Illus x={820} y={910} at="k1" t="illustration · example faces" />
    </>
  );
};

// ---------------------------------------------------------------- S0209 Module B: the same, word for word (a typing test)
export const S0209: React.FC = () => {
  const S = useS();
  const n = S.on('b') ? Math.floor(((S.f - S.at('b')) / 30) * 90) : 0;
  const lines = MOD_B1.split('\n');
  const isCom = (i: number) => i === 2 || i === 5 || i === 6;
  const isDef = (i: number) => i === 3 || i === 4 || i === 7 || i === 8; // the lines A has too
  const posOk = S.on('same', 6), absOk = S.on('match', 4);
  const BX = 70, BY = 250, BZ = 26, AX = 1300, AY = 330, AZ = 26;
  const A_LINES = `  predicate pos (n : int) =\n    n >= 0\n  function abs (n : int) =\n    if pos n then n else -n`;
  const px = colX(BX, BZ, 8.5), py = lineY(BY, BZ, 8) + BZ * 1.3;
  const ay = lineY(AY, AZ, 0) + BZ * 0.7;
  let before = 0;
  return (
    <>
      <H color={C.violet}>Module B: the same, word for word</H>
      {/* the typing test: A's definitions lie faint under B's text; a typed symbol that matches is green */}
      <CodeBox x={BX} y={BY} code={lines.map(() => '\u200b').join('\n')} w={colX(0, BZ, 70) + 30} size={BZ} title="module B, typed over module A" tag="copied from the source"
        hl={[...(posOk ? [4, 5] : []), ...(absOk ? [8, 9] : [])]} hlColor={W.proved} />
      {lines.map((l, i) => {
        const k = Math.max(0, Math.min(l.length, n - before));
        before += l.length + 1;
        return <div key={i} style={{position: 'absolute', left: colX(BX, BZ, 0), top: lineY(BY, BZ, i), fontFamily: MONO, fontSize: BZ, lineHeight: 1.38, whiteSpace: 'pre', color: C.text}}>
          <span style={{color: isCom(i) ? W.comment : isDef(i) ? '#7fd6a2' : C.text, fontStyle: isCom(i) ? 'italic' : undefined, fontWeight: isDef(i) ? 700 : 500}}>{l.slice(0, k)}</span>
          {isDef(i) ? <span style={{color: rgba(C.text, 0.28)}}>{l.slice(k)}</span> : null}
        </div>;
      })}
      <CodeBox x={AX} y={AY} code={A_LINES} size={AZ} title="module A" hl={[...(posOk ? [1, 2] : []), ...(absOk ? [3, 4] : [])]} hlColor={W.proved} />
      <div style={{position: 'absolute', left: AX, top: 250, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, border: `2px solid ${C.line}`, borderRadius: 10, padding: '6px 16px', background: C.panel}}>
        errors: <span style={{color: W.proved}}>0</span>
      </div>
      <Svg>
        {S.on('sub') ? <g opacity={S.lin('sub', 12)}>
          <path d={`M${px},${py} C${px},${py + 150} 1262,${py + 150} 1262,${py - 60} L1262,${ay + 40} Q1262,${ay} ${AX + 24},${ay}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="12 10" />
          <circle cx={px} cy={py} r={7} fill={C.gold} />
        </g> : null}
      </Svg>
      <Lb at="sub" d={10} x={520} y={790} s={30} c={C.gold} wt={700}>pos: substituted first, before abs is compared</Lb>
      {absOk ? <div style={{position: 'absolute', left: AX, top: 590, color: C.text}}><GoalChip name="abs matches" status="proved" size={30} /></div> : null}
      <Lb at="same" d={8} x={AX} y={670} w={520} s={28} c={C.dim} it>logic functions and predicates: the same, symbol for symbol</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0210 Same constructors, same fields, same order (resistor bands)
const Resistor: React.FC<{x: number; y: number; bands: {c: string; l: string}[]; label: string; bad?: boolean; o?: number}> = ({x, y, bands, label, bad, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, opacity: o, color: C.text}}>
    <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.slate, marginBottom: 6, whiteSpace: 'nowrap'}}>{label}</div>
    <svg width={300} height={70}>
      <line x1={0} y1={35} x2={300} y2={35} stroke="#b9c0cf" strokeWidth={5} />
      <rect x={40} y={8} width={220} height={54} rx={22} fill="#d9c49a" stroke={bad ? W.invalid : '#8a7450'} strokeWidth={3} />
      {bands.map((b, i) => <rect key={i} x={82 + i * 70} y={8} width={26} height={54} fill={b.c} />)}
    </svg>
    <div style={{display: 'flex', gap: 10, marginTop: 4, marginLeft: 50}}>
      {bands.map((b, i) => <span key={i} style={{fontFamily: MONO, fontSize: 24, color: b.c, whiteSpace: 'nowrap'}}>{b.l}{i < bands.length - 1 ? ',' : ''}</span>)}
    </div>
  </div>
);
export const S0210: React.FC = () => {
  const S = useS();
  const listB = [{c: '#7fb2ff', l: 'Nil'}, {c: '#f2876a', l: 'Cons'}];
  const recB = [{c: '#5fe08a', l: 'a : int'}, {c: '#c79bff', l: 'b : string'}];
  const hl = S.on('clone') ? [8, 9, 10, 11, 12] : S.on('rec') ? [6, 7] : S.on('alg') ? [1, 2, 3, 4, 5] : [];
  return (
    <>
      <H color={C.violet}>Same constructors, same fields, same order</H>
      <CodeBox x={70} y={240} code={MOD_B2} com={[1, 2]} size={24} title="module B, continued" tag="copied from the source · end follows" hl={hl} hlColor={C.violet} />
      <Txt x={1170} y={236} s={26} c={C.dim} o={S.lin('alg', 10)}>in A</Txt>
      <Txt x={1510} y={236} s={26} c={C.dim} o={S.lin('alg', 10)}>in B</Txt>
      <In at="alg" x={1160} y={280}><Resistor x={0} y={0} bands={listB} label="type 'a list" /></In>
      <In at="alg" d={10} x={1500} y={280}><Resistor x={0} y={0} bands={listB} label="type 'a list" /></In>
      <In at="rec" x={1160} y={492}><Resistor x={0} y={0} bands={recB} label="type r" /></In>
      <In at="rec" d={10} x={1500} y={492}><Resistor x={0} y={0} bands={recB} label="type r" /></In>
      <Lb at="alg" d={24} x={1160} y={428} s={26} c={W.proved} it>identical bands, same order</Lb>
      <In at="swap" x={1480} y={730}><Resistor x={0} y={0} bands={[recB[1], recB[0]]} label="{ b : string; a : int }" bad /></In>
      <Illus x={1480} y={684} at="swap" />
      <In at="swap" d={14} x={1160} y={770} from="pop"><GoalChip name="type r" status="invalid" size={30} /></In>
      <Lb at="swap" d={18} x={1160} y={900} s={30} c={W.invalid} wt={700}>swapped fields: not the same definition</Lb>
    </>
  );
};
