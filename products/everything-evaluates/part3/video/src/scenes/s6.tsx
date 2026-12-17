// Scenes for section 6: When Lean says no (S6-1 … S6-3)
import React from 'react';
import {C, MONO, rgba, H, Svg} from '../kit';
import {LeanCard, Info, Nope, paintLean} from '../lean';
import {Illus} from '../fx';
import {lerp, clamp01, txt, mix, Cap, Cont, useP, cg, Tick} from '../motifs';

// ---------------------------------------------------------------- S6-1
/** A container for a type, its door carrying a manifest pocket (empty, or holding a sheet marked Repr). */
const Pocketed: React.FC<{x: number; y: number; name: string; o: number; filled?: boolean; pulse?: number}> = ({x, y, name, o, filled, pulse = 0}) => {
  const W = 760, Hh = 180, DW = 330;
  const px = x + W - DW + (DW - 170) / 2, py = y + 76;
  const edge = mix(C.dim, C.red, pulse);
  return (
    <>
      <Cont x={x} y={y} w={W} h={Hh} doorW={DW} o={o} stencil={name} stencilS={24} stencilY={14} slots={[]} shut={1} />
      {o > 0 ? (
        <div style={{position: 'absolute', left: px, top: py, width: 170, height: 86, opacity: o}}>
          {filled ? (
            <div style={{position: 'absolute', left: 18, top: -26, width: 134, height: 96, borderRadius: 4, background: '#e9e3d2', boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}}>
              {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 14, top: 14 + i * 12, width: 106 - i * 22, height: 4, borderRadius: 2, background: '#8b8574'}} />)}
            </div>
          ) : null}
          <div style={{position: 'absolute', left: 0, top: 22, width: 170, height: 64, borderRadius: 6, boxSizing: 'border-box', border: `3px solid ${edge}`, background: 'rgba(14,16,20,0.92)', boxShadow: pulse > 0 ? `0 0 ${22 * pulse}px ${C.red}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {filled ? <span style={txt(26, 700, C.violet, true)}>Repr</span> : <span style={txt(22, 600, C.dim)}>empty</span>}
          </div>
        </div>
      ) : null}
    </>
  );
};

export const F28: React.FC = () => {
  const {S, e} = useP();
  const pulse = S.on('23.08s') ? Math.sin(Math.PI * clamp01((S.f - S.at('23.08s')) / 20)) : 0;
  const c1 = e('20.32s', 14), c2 = e('28.64s', 14);
  return (
    <>
      <H color={C.red} at="2.80s">When Lean says no</H>
      <LeanCard x={100} y={250} w={820} s={28} at="7.84s" lines={[
        'inductive WoodSplittingTool where', '  | axe', '  | maul', '  | froe',
        {t: '#eval WoodSplittingTool.axe', at: '13.76s'},
      ]} />
      <Info x={1000} y={250} w={820} s={28} at="13.76s" d={6} lines={['WoodSplittingTool.axe']} />
      <LeanCard x={100} y={520} w={820} s={26} at="15.84s" out="23.84s" lines={[
        'def allTools : List WoodSplittingTool := [', '  WoodSplittingTool.axe,', '  WoodSplittingTool.maul,', '  WoodSplittingTool.froe', ']', '#eval allTools',
      ]} />
      <Nope x={1000} y={370} w={820} s={26} at="18.00s" out="23.84s" msg={['Could not synthesize a `ToExpr`,', '`Repr`, or `ToString` instance', 'for type List WoodSplittingTool']} />
      {/* s2: the fix */}
      <LeanCard x={100} y={520} w={820} s={28} at="24.08s" lines={['inductive Firewood where', '  | birch | pine | beech', {t: 'deriving Repr', c: C.violet}]} />
      <Info x={100} y={700} w={800} s={26} at="31.04s" lines={['[Firewood.birch, Firewood.pine, Firewood.beech]']} />
      <Tick x={920} y={730} s={56} o={e('31.04s', 12, 6)} />
      {/* the containers and their manifest pockets */}
      <Pocketed x={1040} y={600} name="WoodSplittingTool" o={c1} pulse={pulse} />
      <Pocketed x={1040} y={810} name="Firewood" o={c2} filled />
      <Illus x={1040} y={548} at="20.32s" />
      <Cap at="20.32s" x={1300} y={546} w={500} left s={28} c={C.dim}>a pocket for display code</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S6-2
const MT1 = 'inductive MyType (α : Type) : Type where', MT2 = '  | ctor : α → MyType';

/** A bare chassis (SVG): deck at y0, width W, with four twistlocks; lock 0 open .. 1 turned and locked. */
const Chassis: React.FC<{x: number; y: number; W?: number; lock: number; o?: number}> = ({x, y, W = 460, lock, o = 1}) => {
  const locks = [x + 22, x + W * 0.36, x + W * 0.64, x + W - 22];
  const lc = mix(C.red, C.green, lock);
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={W} height={24} rx={6} fill={rgba(C.violet, 0.22)} stroke={C.violet} strokeWidth={4} />
      <rect x={x + 40} y={y + 24} width={W - 80} height={12} fill={rgba(C.violet, 0.35)} />
      <line x1={x + 90} y1={y + 36} x2={x + 90} y2={y + 82} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
      <line x1={x + 74} y1={y + 84} x2={x + 106} y2={y + 84} stroke={C.violet} strokeWidth={5} strokeLinecap="round" />
      {[W - 70, W - 140].map((dx, i) => <circle key={i} cx={x + dx} cy={y + 60} r={26} fill="#1a1d24" stroke={C.violet} strokeWidth={4} />)}
      {locks.map((lx, i) => (
        <g key={i} transform={`translate(${lx}, ${y - 2}) rotate(${lock * 90})`}>
          <rect x={-5} y={-16} width={10} height={20} rx={3} fill={lc} />
        </g>
      ))}
    </g>
  );
};

export const F29: React.FC = () => {
  const {S, e} = useP();
  const X = 100, Y = 260, s = 30;
  const g = cg(X, Y, s);
  const myA = g.at(MT2, MT2.lastIndexOf('MyType')), myB = g.at(MT2, MT2.length);
  const under = e('4.96s', 10);
  const fix = e('24.48s', 12);
  const box = e('9.28s', 10) * (1 - fix);
  const lift = e('14.96s', 16);
  // chassis device
  const CHX = 150, CHY = 760, CW = 460;
  const RX = 1220;
  const dev = e('17.04s', 16);
  const arrow = e('19.28s', 18);
  const lower = e('23.44s', 20);
  const lock = e('24.48s', 10);
  const finishedO = arrow;
  return (
    <>
      <H color={C.red} at="0.00s">Forgetting a type argument</H>
      <LeanCard x={X} y={Y} w={860} s={s} at="2.24s" lines={[MT1, MT2, {t: 'def ofFive : MyType Nat := MyType.ctor 5', at: '26.72s'}]} />
      {/* the missing argument: underline, then an empty box, then α */}
      {under > 0 ? <div style={{position: 'absolute', left: myA, top: g.line(2) + g.lh * 0.86, width: (myB - myA) * under, height: 4, borderRadius: 2, background: mix(C.red, C.green, fix), opacity: 1 - 0.7 * e('26.72s', 12)}} /> : null}
      {box > 0 ? <div style={{position: 'absolute', left: myB + g.cw * 0.5, top: g.line(2) + 4, width: g.cw * 1.8, height: g.lh - 8, borderRadius: 6, border: `3px dashed ${C.teal}`, opacity: box, boxSizing: 'border-box'}} /> : null}
      {fix > 0 ? <div style={{position: 'absolute', left: myB, top: g.line(2), opacity: fix, fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.teal, textShadow: `0 0 ${14 * (1 - e('24.48s', 30, 12))}px ${C.teal}`}}> α</div> : null}
      <Tick x={X} y={Y + 190} s={52} o={e('26.72s', 12, 6)} />
      {S.on('26.72s') ? <div style={{position: 'absolute', left: X + 70, top: Y + 194, ...txt(34, 700, C.green), opacity: e('26.72s', 12, 6)}}>accepted</div> : null}
      {/* s1: the message, then the type it names */}
      <Nope x={1000} y={Y} w={820} s={28} at="11.20s" msg={['type expected, got', '  (MyType : Type → Type)']} />
      {lift > 0 ? <div style={{position: 'absolute', left: 1000, top: lerp(Y + 100, Y + 210, lift), opacity: lift, fontFamily: MONO, fontSize: 46, fontWeight: 700, color: C.teal, whiteSpace: 'pre'}}>MyType : Type → Type</div> : null}
      {/* the chassis with open twistlocks */}
      {dev > 0 ? (
        <Svg>
          <g opacity={dev}>
            <Chassis x={CHX} y={CHY} W={CW} lock={lock} />
            <rect x={CHX + 16} y={CHY - 170} width={CW - 32} height={160} rx={10} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="12 10" opacity={1 - lower * 0.8} />
            <text x={CHX + CW / 2} y={CHY - 74} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={44} opacity={0.75 * (1 - lower)}>α</text>
            <text x={CHX + 10} y={CHY + 136} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={32}>MyType</text>
          </g>
          {finishedO > 0 ? (
            <g opacity={finishedO}>
              <line x1={CHX + CW + 40} y1={CHY - 80} x2={lerp(CHX + CW + 40, RX - 50, arrow)} y2={CHY - 80} stroke={C.teal} strokeWidth={5} />
              {arrow > 0.95 ? <path d={`M${RX - 50},${CHY - 80} l-20,-12 l0,24 Z`} fill={C.teal} /> : null}
              <text x={(CHX + CW + RX) / 2 - 5} y={CHY - 102} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={32}>Type → Type</text>
              <Chassis x={RX} y={CHY} W={CW} lock={1} />
              <rect x={RX + 16} y={CHY - 170} width={CW - 32} height={160} rx={10} fill="#2a3a3a" stroke={C.teal} strokeWidth={4} />
              <text x={RX + CW / 2} y={CHY - 74} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={44}>α</text>
              <text x={RX + 10} y={CHY + 136} fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={32}>MyType α : Type</text>
            </g>
          ) : null}
          {/* s2: the α box lowers onto the chassis */}
          {lower > 0 ? (
            <g transform={`translate(0, ${(1 - lower) * -180})`} opacity={Math.min(1, lower * 2)}>
              <rect x={CHX + 16} y={CHY - 170} width={CW - 32} height={160} rx={10} fill="#2a3a3a" stroke={C.teal} strokeWidth={4} />
              <text x={CHX + CW / 2} y={CHY - 74} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={44}>α</text>
            </g>
          ) : null}
        </Svg>
      ) : null}
      {dev > 0 ? <Illus x={RX + CW - 190} y={CHY - 222} at="17.04s" /> : null}
      <Cap at="22.24s" out="33.04s" y={940} s={34} c={C.text}>a function from types to types, not yet a type</Cap>
      <Cap at="33.04s" y={940} s={32} c={C.dim}>the same message, wherever a type argument is missing</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S6-3
const L1 = 'inductive MyType : Type where', L2 = '  | ctor : (α : Type) → α → MyType';
const R2 = '  | ctor : (MyType → Int) → MyType';
export const F30: React.FC = () => {
  const {S, e, l} = useP();
  const LX = 120, RX = 1000, Y = 340, s = 28;
  const gl = cg(LX, Y, s), gr = cg(RX, Y, s);
  const cols = e('0.76s', 16);
  // left: the parameter (α : Type) glows, lifts, moves up into the header
  const pA = gl.at(L2, L2.indexOf('(α')), pB = gl.at(L2, L2.indexOf('(α') + 12);
  const glow = S.on('5.84s') && !S.on('15.04s') ? e('5.84s', 10) : 0;
  const lift = e('11.20s', 12), up = e('13.76s', 22), done = e('15.04s', 12);
  const chipX = lerp(gl.at(L2, L2.indexOf('(α')), gl.at(L1, L1.indexOf(' : Type where')) + 8, up);
  const chipY = lerp(gl.line(2) - 10 * lift, gl.line(1) - gl.lh * 0.95, up);
  // right: polarity marks and the circling arrow
  const negX = (gr.at(R2, R2.indexOf('MyType')) + gr.at(R2, R2.indexOf('MyType') + 6)) / 2;
  const posX = (gr.at(R2, R2.lastIndexOf('MyType')) + gr.at(R2, R2.length)) / 2;
  const ctorX = (gr.at(R2, 4) + gr.at(R2, 8)) / 2;
  const marks = e('21.20s', 10);
  const neg = S.on('22.64s') ? Math.sin(Math.PI * clamp01((S.f - S.at('22.64s')) / 18)) : 0;
  const markY = gr.line(3) + 16;
  const loopO = e('26.32s', 12);
  const stopF = S.at('28.16s');
  const spin = S.on('26.32s') ? ((Math.min(S.f, stopF) - S.at('26.32s')) / 24) * Math.PI * 2 : 0;
  const bar = e('28.16s', 8);
  const lcx = (ctorX + negX) / 2 - 8, lcy = gr.line(4) + 16, lrx = (negX - ctorX) / 2 - 14, lry = 16;
  const dot = (k: number) => {
    const a = -spin + k * Math.PI * 2 / 3 - Math.PI / 2;
    return {x: lcx + lrx * Math.cos(a), y: lcy + lry * Math.sin(a), a};
  };
  return (
    <>
      <H color={C.red} at="0.00s">Two refusals that protect the logic</H>
      {cols > 0 ? [100, 980].map((x, i) => <div key={i} style={{position: 'absolute', left: x, top: 310, width: 840, height: lerp(0, 600, cols), borderRadius: 16, border: `2px solid ${rgba(C.dim, 0.35)}`, background: rgba('#ffffff', 0.02), boxSizing: 'border-box'}} />) : null}
      <Cap at="2.56s" y={246} s={32} c={C.violet}>what may a constructor take?</Cap>
      {/* left column */}
      <LeanCard x={LX} y={Y} w={800} s={s} at="4.68s" lines={[L1, {t: L2, dim: '17.60s'}]} />
      {glow > 0 ? <div style={{position: 'absolute', left: pA - 4, top: gl.line(2) + 2, width: pB - pA + 8, height: gl.lh - 4, borderRadius: 8, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.18), boxShadow: `0 0 16px ${rgba(C.teal, 0.6)}`, opacity: glow * (1 - 0.6 * lift), boxSizing: 'border-box'}} /> : null}
      {lift > 0 && done < 1 ? (
        <div style={{position: 'absolute', left: chipX, top: chipY, opacity: lift * (1 - done), padding: '0 6px', borderRadius: 8, border: `3px solid ${C.teal}`, background: '#14302b', boxShadow: `0 0 18px ${rgba(C.teal, 0.7)}`, fontFamily: MONO, fontSize: s, lineHeight: `${gl.lh - 6}px`, color: C.teal, whiteSpace: 'pre'}}>(α : Type)</div>
      ) : null}
      <Nope x={LX} y={500} w={800} s={26} at="7.44s" msg={['Invalid universe level in', 'constructor `MyType.ctor` …']} />
      <Cap at="15.04s" x={LX} y={672} w={800} left italic={false} s={28} c={C.green}>the fix: α is an argument of the type</Cap>
      <LeanCard x={LX} y={718} w={800} s={s} at="15.04s" border={C.green} lines={['inductive MyType (α : Type)', '  | ctor : α → MyType α']} />
      {/* right column */}
      <LeanCard x={RX} y={Y} w={800} s={s} at="19.20s" lines={[L1, R2, '', '']} />
      {marks > 0 ? (
        <Svg>
          <g opacity={marks}>
            <circle cx={negX} cy={markY} r={15 + 5 * neg} fill={rgba(C.red, 0.2 + 0.4 * neg)} stroke={C.red} strokeWidth={3} />
            <line x1={negX - 7} y1={markY} x2={negX + 7} y2={markY} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
            <circle cx={posX} cy={markY} r={15} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={3} />
            <line x1={posX - 7} y1={markY} x2={posX + 7} y2={markY} stroke={C.green} strokeWidth={4} strokeLinecap="round" />
            <line x1={posX} y1={markY - 7} x2={posX} y2={markY + 7} stroke={C.green} strokeWidth={4} strokeLinecap="round" />
          </g>
          {loopO > 0 ? (
            <g opacity={loopO}>
              <ellipse cx={lcx} cy={lcy} rx={lrx} ry={lry} fill="none" stroke={rgba(C.red, 0.55)} strokeWidth={3} />
              {[0, 1, 2].map(k => {
                const p = dot(k);
                const deg = (Math.atan2(-lry * Math.cos(p.a), lrx * Math.sin(p.a)) * 180) / Math.PI;
                return <path key={k} d="M8,0 L-6,-7 L-6,7 Z" fill={C.red} transform={`translate(${p.x}, ${p.y}) rotate(${deg + 180})`} />;
              })}
              {bar > 0 ? <rect x={lcx - 8} y={lcy - 34 * bar} width={16} height={68 * bar} rx={4} fill={C.red} transform={`rotate(20 ${lcx} ${lcy})`} /> : null}
            </g>
          ) : null}
        </Svg>
      ) : null}
      <Illus x={RX + 600} y={gr.line(3) + 8} at="21.20s" />
      <Cap at="22.64s" x={RX} y={548} w={800} left s={28} c={C.red}>the type being defined, on the consuming side</Cap>
      <Nope x={RX} y={600} w={800} s={26} at="24.00s" msg={["(kernel) arg #1 of 'MyType.ctor' has a", 'non positive occurrence of the', 'datatypes being declared']} />
      <Cap at="30.72s" x={RX} y={800} w={800} left s={32} c={C.text}>Lean's logic, used for proofs</Cap>
    </>
  );
};
