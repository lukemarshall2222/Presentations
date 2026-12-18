// Pinned, part two: most things don't mind (Unpin), the ones that do (!Unpin, invert), and the fix (pin!).
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, msgGeom} from '../rustkit';
import {TimeTerm} from '../timeterm';
import {Lab, Illus, Fx} from '../motifs';
import {R} from '../palette';
import {paintRust} from '../rustkit';
import {Backstage, Fig, Panel, Tx, track, mono, lerp, smooth, clamp01, settle, mix, dk, PAPER, INK, WOOD, WOOD2, WOODD, BRASS} from '../world';
import {Flat} from './e';
import {PIN_STRING, PIN_STRING_R, MOVE_AFTER_PIN, E0596, JOIN_ALL_ERR, FOLDED_BOX, FOLDED_PIN, VEC_BOX_DECL, VEC_PIN_DECL, JOIN_ALL_LINE, VEC_BOXPIN, JOIN_PIN_R, parse, text} from '../code';

const HAND = '#56607a'; // the stagehand's jacket (as in S0303)

/** A castor: a swivel fork and a wheel, wheel centre at (x, y). spin in turns. */
const Castor: React.FC<{x: number; y: number; r?: number; spin?: number}> = ({x, y, r = 12, spin = 0}) => (
  <g>
    <path d={`M${x - r * 0.4},${y - r * 1.9} h${r * 0.8} l${r * 0.25},${r * 1.9} h${-r * 1.3} Z`} fill="#4a4f5a" />
    <circle cx={x} cy={y} r={r} fill="#22252c" stroke="#8b92a3" strokeWidth={2.5} />
    <path d={`M${x},${y} l${Math.cos(spin * Math.PI * 2) * r * 0.8},${Math.sin(spin * Math.PI * 2) * r * 0.8}`} stroke="#8b92a3" strokeWidth={2.5} />
  </g>
);
/** A screw head seen from above, slot at angle a (degrees). */
const ScrewHead: React.FC<{x: number; y: number; r?: number; a?: number; o?: number}> = ({x, y, r = 14, a = 30, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#8b92a3" stroke="#4a4f5a" strokeWidth={3} />
    <path d={`M${x - Math.cos(a * Math.PI / 180) * r * 0.75},${y - Math.sin(a * Math.PI / 180) * r * 0.75} L${x + Math.cos(a * Math.PI / 180) * r * 0.75},${y + Math.sin(a * Math.PI / 180) * r * 0.75}`} stroke="#3a3e47" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ------------------------------------------------------------------ S0305 Most things don't mind
type Kind = '5' | 'true' | 'String' | 'Vec';
/** A prop in the wings, feet at (x, y). up 0..1 = standing on its castors (they show); tip 0..1 = a tip back and forth;
    spin = wheel turns; face = what a String prop's card says. */
const Prop: React.FC<{x: number; y: number; kind: Kind; up?: number; tip?: number; spin?: number; face?: string; o?: number; cap?: number}> = ({x, y, kind, up = 0, tip = 0, spin = 0, face = '', o = 1, cap = 1}) => {
  const lift = 22 * up, deg = -16 * Math.sin(clamp01(tip) * Math.PI);
  const body = (() => {
    if (kind === '5') return <g>
      <rect x={-66} y={-150} width={132} height={150} rx={4} fill={WOOD2} stroke={WOODD} strokeWidth={4} />
      {[-110, -70, -30].map(k => <path key={k} d={`M-62,${k} H62`} stroke={WOOD} strokeWidth={3} />)}
      <path d="M-62,-146 L62,-4 M62,-146 L-62,-4" stroke={WOOD} strokeWidth={6} opacity={0.6} />
      <text x={0} y={-48} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={84} fill={PAPER} stroke={WOODD} strokeWidth={2}>5</text>
    </g>;
    if (kind === 'true') return <g>
      <rect x={-56} y={-16} width={112} height={16} rx={4} fill="#4a4f5a" />
      <rect x={-6} y={-130} width={12} height={116} fill="#6d7484" />
      <circle cx={0} cy={-168} r={58} fill={PAPER} stroke="#2e7d4f" strokeWidth={8} />
      <text x={0} y={-156} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={34} fill="#2e7d4f">true</text>
    </g>;
    if (kind === 'String') return <g>
      <rect x={-50} y={-14} width={100} height={14} rx={4} fill="#4a4f5a" />
      <rect x={-5} y={-80} width={10} height={68} fill="#6d7484" />
      <path d="M-54,-206 C-62,-176 -48,-120 -40,-84 Q0,-76 40,-84 C48,-120 62,-176 54,-206 Q40,-222 20,-224 L-20,-224 Q-40,-222 -54,-206 Z" fill="#b9a88a" stroke="#7d6c52" strokeWidth={3} />
      <rect x={-12} y={-238} width={24} height={16} rx={4} fill="#7d6c52" />
      <path d="M-30,-216 Q0,-196 30,-216" stroke="#7d6c52" strokeWidth={2} fill="none" />
      {face ? <g><path d="M-26,-214 L-36,-160 M26,-214 L36,-160" stroke={INK} strokeWidth={2} /><rect x={-62} y={-162} width={124} height={44} rx={4} fill={PAPER} stroke={INK} strokeWidth={2} />
        <text x={0} y={-131} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill={INK}>{face}</text></g> : null}
    </g>;
    return <g>
      <rect x={-70} y={-170} width={10} height={170} fill={WOODD} /><rect x={60} y={-170} width={10} height={170} fill={WOODD} />
      {[-4, -60, -116].map((k, i) => <g key={k}><rect x={-70} y={k - 6} width={140} height={8} fill={WOOD} />
        <rect x={-38} y={k - 50} width={76} height={44} rx={3} fill="#c4d2e6" stroke="#4a5a7a" strokeWidth={3} />
        <text x={0} y={k - 18} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill="#33425e">{i + 1}</text></g>)}
    </g>;
  })();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={74} ry={8} fill="#000" opacity={0.3} />
      <g transform={`rotate(${deg},66,0)`}>
        {up > 0.01 ? <g opacity={clamp01(up * 2)}><Castor x={-44} y={-12} spin={spin} /><Castor x={44} y={-12} spin={spin + 0.3} /></g> : null}
        <g transform={`translate(0,${-lift})`}>{body}</g>
      </g>
      <Tx x={0} y={-266 - lift} s={26} m c={C.text} o={cap}>{kind}</Tx>
    </g>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  const P = {x: 60, y: 190, w: 1800, h: 420}, FL = 560;
  const XS = [240, 460, 680, 900];
  const kinds: Kind[] = ['5', 'true', 'String', 'Vec'];
  // "move them as often as you like": two trades and back
  const tA = smooth(S.lin('list', 30, 40)) - smooth(S.lin('list', 30, 120));
  const tB = smooth(S.lin('list', 30, 76)) - smooth(S.lin('list', 30, 150));
  const xs = [lerp(XS[0], XS[1], tA), lerp(XS[1], XS[0], tA), lerp(XS[2], XS[3], tB), lerp(XS[3], XS[2], tB)];
  const hop = [Math.sin(tA * Math.PI) * 50, 0, Math.sin(tB * Math.PI) * 50, 0];
  const tipP = (i: number) => S.lin('fine', 30, i * 14);
  const upP = (i: number) => smooth(S.lin('fine', 18, i * 14 + 8));
  // String rolls out to the spot, then the swap
  const SX = 1420, GX = 1790, OX = 1130;
  const roll = smooth(S.lin('nearly', 50, 12));
  const flick = S.at('swap', 8);
  const off = S.f < flick ? 0 : 1 - Math.pow(1 - clamp01((S.f - flick) / 36), 2.4);
  const hx = S.on('swap', 8) ? lerp(SX, OX, off) : lerp(XS[2], SX, roll);
  const gIn = smooth(S.lin('swap', 34, 30));
  const gx = lerp(GX, SX, gIn);
  const spot = S.ease('nearly', 20);
  const hand = track(S.f, [[0, 2010], [S.at('here', 4), 2010], [S.at('here', 44), 1650]]);
  // the hand's targets, in figure units (figure at hand.x, s 0.78, facing left)
  const s = 0.78;
  const u = (wx: number, wy: number): [number, number] => [(wx - hand.x) / s, (wy - FL) / s];
  const fingerOn = S.on('swap', 0) && !S.on('swap', 16);
  const pullOn = S.on('swap', 30) && !S.on('swap', 52);
  const hr = fingerOn ? u(SX + 70 + (S.on('swap', 8) ? -lerp(0, 40, clamp01((S.f - flick) / 8)) : 0), FL - 150) : pullOn ? u(Math.max(gx - 66, 1500), FL - 150) : undefined;
  // the Pin label: on hello, then hung on goodbye
  const tagIn = settle(S.f - S.at('here', 6), 6);
  const tagMove = smooth(S.lin('swap', 22, 64));
  const tagX = lerp(hx, gx, tagMove), tagY = FL - 22 - 228 - Math.sin(tagMove * Math.PI) * 70;
  const swapping = S.on('swap', 8) && off < 1;
  return (<>
    <Svg>
      <Panel {...P} o={S.ease('most', 14)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        {/* the spot */}
        {spot > 0 ? <g opacity={spot}>
          <path d={`M${SX - 40},${P.y} L${SX - 150},${FL + 10} L${SX + 150},${FL + 10} L${SX + 40},${P.y} Z`} fill="#ffe2a0" opacity={0.08} />
          <ellipse cx={SX} cy={FL + 10} rx={150} ry={22} fill="#ffe2a0" opacity={0.2} />
        </g> : null}
        {/* the stagehand stands upstage of the props */}
        {S.on('here', 4) ? <Fig x={hand.x} y={FL} s={s} color={HAND} turn={-1} walk={hand.moving ? S.f * 0.4 : undefined} hr={hr} lean={fingerOn ? -6 : 0} /> : null}
        {kinds.map((k, i) => k === 'String' ? null : <Prop key={k} x={xs[i]} y={FL - hop[i]} kind={k} up={upP(i)} tip={tipP(i)} spin={S.lin('fine', 30, i * 14) * 2} />)}
        <Prop x={hx} y={FL - hop[2]} kind="String" up={upP(2)} tip={tipP(2)} spin={(hx - XS[2]) / 75} face={'"hello"'} cap={1} />
        {S.on('here') ? <Prop x={gx} y={FL} kind="String" up={1} spin={(gx - GX) / 75} face={'"goodbye"'} o={S.ease('here', 14)} /> : null}
        {/* the Pin label */}
        {S.on('here', 6) ? <g transform={`translate(${tagX},${tagY - (1 - tagIn) * 120})`} opacity={clamp01(tagIn * 2)}>
          <ellipse cx={0} cy={0} rx={18} ry={6} fill="none" stroke={C.teal} strokeWidth={3} />
          <path d="M16,2 L74,40" stroke={C.teal} strokeWidth={3} />
          <rect x={66} y={34} width={84} height={40} rx={6} fill="#123a37" stroke={C.teal} strokeWidth={3} />
          <text x={108} y={62} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={26} fill={C.teal}>Pin</text>
        </g> : null}
        {swapping ? <path d={`M${hx + 80},${FL - 60} h60 M${hx + 90},${FL - 90} h44`} stroke={C.dim} strokeWidth={4} strokeLinecap="round" opacity={0.6} /> : null}
        {/* the word under the castors */}
        <Tx x={(XS[0] + XS[3]) / 2} y={FL + 38} s={30} m c={C.teal} w={800} o={S.ease('unpin', 14)}>Unpin</Tx>
      </Panel>
    </Svg>
    {S.on('point') && !S.on('unpin', 10) ? <Lab x={100} y={652} s={30} wt={700} c={C.dim} o={S.ease('point', 12) * (1 - S.lin('unpin', 10))}>for these, pinning has no point</Lab> : null}
    {S.on('unpin') ? <div style={{position: 'absolute', left: 100, top: 646, width: 690}}>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text, opacity: S.ease('unpin', 14)}}><span style={{fontFamily: mono, color: C.teal}}>Unpin</span>: safe to move, pinned or not</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 10, opacity: S.ease('marker', 12)}}>a marker trait: it has no methods</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 6, opacity: S.ease('nearly', 12)}}>the compiler gives it to nearly every type by itself</div>
    </div> : null}
    <RustCard code={PIN_STRING} x={820} y={650} s={22} at="here" hl={[{line: 2, at: 'swap', color: C.gold}]} />
    <TerminalCard x={100} y={830} s={22} w={560} at="no" lines={[{t: text(PIN_STRING_R)[0], at: 'no', d: 14, c: C.green}]} />
  </>);
};

// ------------------------------------------------------------------ S0306 The ones that do
const SignPanel: React.FC<{x: number; y: number; w: number; h: number; bang?: number; screws?: number; caption?: string}> = ({x, y, w, h, bang = 0, screws = 0, caption}) => {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={18} fill="#161a22" stroke={C.teal} strokeWidth={3} />
      <text x={cx + 22 * bang} y={y + 112} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={62} fill={C.teal}>Unpin</text>
      {bang > 0 ? <text x={cx - 108 + 22 * bang} y={y + 112 - (1 - bang) * 90} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={62} fill={C.gold} opacity={clamp01(bang * 2)}>!</text> : null}
      {[-70, 0, 70].map((k, i) => <g key={i}>
        <g opacity={1 - screws}><Castor x={cx + k} y={y + 178} r={16} spin={i * 0.2} /></g>
        {screws > 0 ? <ScrewHead x={cx + k} y={y + 172} r={20} a={20 + i * 50} o={screws} /> : null}
      </g>)}
      {caption ? <text x={cx} y={y + h - 18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>{caption}</text> : null}
    </g>
  );
};
export const S0306: React.FC = () => {
  const S = useS();
  const A = {x: 100, y: 190, w: 400, h: 260}, B = {x: 560, y: 190, w: 400, h: 260};
  const slide = smooth(S.lin('opposite', 16));
  const bang = smooth(S.lin('opposite', 12, 20));
  const inv = smooth(S.lin('opposite', 24, 36));
  const bx = lerp(A.x, B.x, slide);
  // the stage: the flat (an async block's future), screwed down
  const P = {x: 1000, y: 330, w: 860, h: 450}, FL = 740, FX = 1270, K = 0.72;
  const arrowO = 1 - 0.85 * S.ease('whether', 16) + 0.85 * S.ease('whether', 16, 40);
  const man = track(S.f, [[0, 900], [S.at('swap'), 900], [S.at('swap', 34), 1140], [S.at('swap', 62), 1140], [S.at('swap', 76), 1176], [S.at('cant', 0), 1176], [S.at('cant', 24), 1110]]);
  const finger = S.on('swap', 34) && !S.on('swap', 62);
  const shoulder = S.on('swap', 70) && !S.on('cant');
  const strain = shoulder ? Math.sin(S.f * 1.7) * 1.5 : 0;
  const s = 0.7;
  const u = (wx: number, wy: number): [number, number] => [(wx - man.x) / s, (wy - FL) / s];
  const fl = FX; // the flat's left edge
  const g = msgGeom(100, 806, 20);
  void g;
  return (<>
    <Svg>
      <SignPanel {...A} caption="safe to move" />
      {slide > 0 && inv <= 0 ? <SignPanel {...B} x={bx} bang={bang} /> : null}
    </Svg>
    {inv > 0 ? <Fx x={B.x - 4} y={B.y - 4} w={B.w + 8} h={B.h + 8} effects={[invert({amount: inv})]}>
      <svg width={B.w + 8} height={B.h + 8} viewBox={`${B.x - 4} ${B.y - 4} ${B.w + 8} ${B.h + 8}`}><SignPanel {...B} bang={1} screws={smooth(clamp01(inv * 1.4 - 0.2))} caption={inv > 0.6 ? 'must stay put once pinned' : undefined} /></svg>
    </Fx> : null}
    {S.on('always') ? <div style={{position: 'absolute', left: 100, top: 486, width: 860, opacity: S.ease('always', 14)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>the future of an <span style={{fontFamily: mono, color: C.violet}}>async</span> block: always <span style={{fontFamily: mono, color: C.red}}>!Unpin</span></div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 10, opacity: S.ease('whether', 12)}}>with a reference into itself, or without one</div>
    </div> : null}
    <Svg>
      <Panel {...P} o={S.ease('always', 14)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        <g transform={`translate(${FX},${FL}) scale(${K}) translate(${-FX},${-FL})`}><Flat x={FX} y={FL} screw={1} arrow={arrowO} /></g>
        {S.on('swap') ? <Fig x={man.x + strain} y={FL} s={s} color={HAND} turn={1} walk={man.moving ? S.f * 0.4 : undefined}
          lean={shoulder ? 22 : finger ? 4 : 0}
          hr={finger ? u(fl - 6, FL - 170) : shoulder ? u(fl - 4, FL - 230) : undefined}
          hl={shoulder ? u(fl - 10, FL - 150) : undefined} /> : null}
        {shoulder ? <g opacity={0.7}>{[0, 1, 2].map(i => <path key={i} d={`M${fl - 36 - i * 4},${FL - 300 - i * 26} l-22,-10`} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />)}</g> : null}
        {/* the compiler's line, across the floor in front */}
        {S.on('stops') ? <text x={P.x + P.w / 2} y={FL + 30} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill={C.red} opacity={S.ease('stops', 14)}>
          {'cannot borrow as mutable'.slice(0, Math.ceil(24 * S.lin('stops', 24)))}</text> : null}
      </Panel>
    </Svg>
    <RustCard code={MOVE_AFTER_PIN} x={1000} y={190} s={22} at="swap" hl={[{line: 1, at: 'stops', color: C.red, from: 30, to: 39}]} />
    {S.on('stops') ? <>
      <CompilerMessage text={E0596} x={100} y={806} s={20} at="stops" d={10} stagger={3} />
      <Illus x={1470} y={820} t="output trimmed" o={S.ease('stops', 12, 20)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0307 The fix
const OLD = [...FOLDED_BOX.split('\n'), ...VEC_BOX_DECL.split('\n'), JOIN_ALL_LINE];
const NEW = [...FOLDED_PIN.split('\n'), ...VEC_PIN_DECL.split('\n'), JOIN_ALL_LINE];
const ERR5 = JOIN_ALL_ERR.split('\n').slice(0, 5).join('\n');
export const S0307: React.FC = () => {
  const S = useS();
  const X = 100, Y = 200, cs = 26, LHp = cs * 1.5, PX = 40, PY = 22, cw = cs * 0.6;
  const W = Math.round(Math.max(...OLD.map(l => l.length), ...NEW.map(l => l.length)) * cw + 2 * PX + 8);
  const Hc = 2 * PY + OLD.length * LHp;
  const fixAt = [S.at('pinm', 0), S.at('pinm', 14), S.at('pinm', 28), S.at('refs', 0), S.at('refs', 8), NaN];
  const fixP = fixAt.map(f => isNaN(f) ? 0 : clamp01((S.f - f) / 7));
  // inserted spans in the new lines (column ranges) to light as they arrive
  const spans: [number, number][][] = NEW.map((l, i) => i < 3 ? [[l.indexOf('pin!('), l.indexOf('pin!(') + 5], [l.length - 2, l.length - 1]] : i === 3 ? [[l.indexOf('Pin<&mut '), l.indexOf('Pin<&mut ') + 9]] : i === 4 ? [[4, l.length - 1]] : []);
  // highlights of the old code while it's explained
  const oldHl = (i: number): [number, number, string, number][] => {
    const o: [number, number, string, number][] = [];
    if (i === 5) o.push([0, OLD[5].length, C.gold, S.ease('wants', 10) * (1 - S.ease('plain', 10))]);
    if (i === 3) { const c = OLD[3].indexOf('Box<'); o.push([c, c + 4, C.red, S.ease('plain', 10) * (1 - S.ease('promise', 10))]); }
    if (i === 4) o.push([4, OLD[4].length - 1, C.red, S.ease('plain', 10, 8) * (1 - S.ease('promise', 10))]);
    return o;
  };
  // the error card: lit Unpin on "harmless", then the underline runs back and it folds away
  const eg = msgGeom(100, 600, 20);
  const ERRL = ERR5.split('\n');
  const uc = ERRL[4].indexOf('`Unpin`') + 1;
  const back = S.lin('refs', 14, 10);
  const fold = smooth(S.lin('refs', 16, 24));
  const errW = Math.round(Math.max(...ERRL.map(l => l.length)) * 12 + 64);
  const box = S.ease('boxpin', 14) * (1 - S.ease('boxpin', 14, 80));
  const lines = parse(JOIN_PIN_R).map(l => ({...l, at: 'runs', d: 24 + Math.round(parseFloat(l.time) * 30)}));
  const lab = (k: string) => S.ease(k, 12) * (1 - S.ease('promise', 12));
  return (<>
    {/* the code, written by hand so each line can change in place */}
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: Hc, opacity: S.ease('now', 12)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {OLD.map((l, i) => {
        const p = fixP[i];
        const top = PY + i * LHp;
        const glow = clamp01((S.f - fixAt[i]) / 12) * (1 - clamp01((S.f - fixAt[i] - 40) / 20));
        return <React.Fragment key={i}>
          {oldHl(i).map(([a, b, c, o], k) => o > 0 && p < 1 ? <div key={k} style={{position: 'absolute', left: PX + a * cw - 5, top, width: (b - a) * cw + 10, height: LHp, background: rgba(c, 0.18 * o), borderBottom: `3px solid ${rgba(c, 0.9 * o)}`, borderRadius: 5}} /> : null)}
          {p > 0 && glow > 0 ? spans[i].map(([a, b], k) => <div key={'s' + k} style={{position: 'absolute', left: PX + a * cw - 4, top, width: (b - a) * cw + 8, height: LHp, background: rgba(C.teal, 0.22 * glow), borderRadius: 5}} />) : null}
          {p < 1 ? <div style={{position: 'absolute', left: PX, top, height: LHp, lineHeight: `${LHp}px`, fontFamily: mono, fontSize: cs, whiteSpace: 'pre', color: R.ident, opacity: 1 - p}}>{paintRust(l)}</div> : null}
          {p > 0 ? <div style={{position: 'absolute', left: PX, top, height: LHp, lineHeight: `${LHp}px`, fontFamily: mono, fontSize: cs, whiteSpace: 'pre', color: R.ident, opacity: p}}>{paintRust(NEW[i])}</div> : null}
        </React.Fragment>;
      })}
      <div style={{position: 'absolute', right: 16, top: 14, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>bodies folded</div>
    </div>
    {/* a stage screw turns down flush at the left edge of each wrapped block */}
    <Svg>
      {[0, 1, 2].map(i => {
        if (!(S.f >= fixAt[i])) return null;
        const t = clamp01((S.f - fixAt[i]) / 24);
        const y = Y + PY + i * LHp + LHp / 2;
        return <g key={i}>
          <circle cx={X + 20} cy={y} r={11 + 5 * (1 - t)} fill="#000" opacity={0.35 * (1 - t)} transform={`translate(${3 * (1 - t)},${4 * (1 - t)})`} />
          <ScrewHead x={X + 20} y={y} r={11} a={t * 1080} />
        </g>;
      })}
    </Svg>
    {/* the error */}
    {fold < 1 ? <div style={{position: 'absolute', left: 100, top: 600, transformOrigin: 'top left', transform: `scaleY(${1 - fold})`, opacity: S.ease('now', 12) * (1 - fold * 0.6)}}>
      <CompilerMessage text={ERR5} x={0} y={0} s={20} at="now" stagger={0} />
      {S.on('harmless') ? <div style={{position: 'absolute', left: eg.colX(uc - 1) - 100 - 4, top: eg.lineTop(4) - 600 + 1, width: 7 * eg.cw + 8, height: eg.lh - 2, borderRadius: 5, border: `2.5px solid ${rgba(C.gold, 0.95 * S.ease('harmless', 12))}`, background: rgba(C.gold, 0.14 * S.ease('harmless', 12))}} /> : null}
      <div style={{position: 'absolute', left: 0, top: 5 * 30 + 52, width: errW * (1 - back), height: 5, borderRadius: 3, background: C.red}} />
    </div> : null}
    <Illus x={1440} y={612} t="output trimmed" o={S.ease('now', 12) * (1 - fold)} />
    {/* what it all means, until the fix */}
    {!S.on('promise', 12) ? <div style={{position: 'absolute', left: 100, top: 830, width: 1300}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, opacity: lab('wants')}}><span style={{fontFamily: mono, color: C.gold}}>join_all</span> wants to poll what's in the boxes</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 10, opacity: lab('plain')}}>to be polled, a future must be pinned: a plain <span style={{fontFamily: mono, color: C.text}}>Box</span> promises nothing</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 6, opacity: lab('harmless')}}>so it polls through one only if moving is harmless: <span style={{fontFamily: mono, color: C.gold}}>Unpin</span></div>
    </div> : null}
    {S.on('promise') ? <Lab x={100} y={520} s={30} wt={800} c={C.teal} o={S.ease('promise', 12)}>make the promise</Lab> : null}
    <TimeTerm x={1260} y={200} w={600} s={22} at="runs" cmdAt="runs" lines={lines} rows={9} />
    {box > 0 ? <>
      <Lab x={100} y={600} s={26} wt={600} c={C.dim} o={box}>or, if you'd rather have boxes:</Lab>
      <RustCard code={VEC_BOXPIN} x={100} y={648} s={24} at="boxpin" style={{opacity: box}} />
    </> : null}
  </>);
};
void [mix, dk, WOOD, BRASS, Panel, settle];
