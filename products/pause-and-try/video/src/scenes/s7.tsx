// Scenes for section 7: Problem 7, testing for zero
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {QCard, Strip, RuleMini, Ans, Plain, Note, txt, useP, useFade, mo, paint, Pop, lerp, Check} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- F17 Q: testing for zero
/** A marble-run switch tile: entry at the top, exits 1st (left) and 2nd (right); a marble rolls to one of them. */
const SwitchTile: React.FC<{x: number; y: number; name: string; def: string; exit: 0 | 1; at: K}> = ({x, y, name, def, exit, at}) => {
  const S = useS();
  const W = 380, H = 220;
  const p = S.on(at) ? S.ease(at, 30) : 0;
  const ex = exit === 0 ? 70 : W - 70;
  const path = `M${W / 2} 20 C${W / 2} 90 ${ex} 100 ${ex} ${H - 10}`;
  // point along the cubic
  const t = p, mx = (1 - t) ** 3 * (W / 2) + 3 * (1 - t) ** 2 * t * (W / 2) + 3 * (1 - t) * t * t * ex + t ** 3 * ex;
  const my = (1 - t) ** 3 * 20 + 3 * (1 - t) ** 2 * t * 90 + 3 * (1 - t) * t * t * 100 + t ** 3 * (H - 10);
  const other = exit === 0 ? W - 70 : 70;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H + 60}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, borderRadius: 18, background: '#2a2620', border: '2.5px solid #5a4c38'}} />
      <svg width={W} height={H + 20} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M${W / 2} 20 C${W / 2} 90 ${other} 100 ${other} ${H - 10}`} fill="none" stroke="#4a4032" strokeWidth={16} strokeLinecap="round" />
        <path d={path} fill="none" stroke="#7a6a52" strokeWidth={16} strokeLinecap="round" />
        {p > 0 && p < 1.0 ? <circle cx={mx} cy={my} r={13} fill={C.teal} stroke="#ffffff" strokeWidth={2} /> : null}
        {p >= 1 ? <circle cx={ex} cy={H - 10} r={13} fill={C.teal} stroke="#ffffff" strokeWidth={2} /> : null}
      </svg>
      <div style={{position: 'absolute', left: 16, top: 12, ...txt(28, 800, C.text, true)}}>{name}</div>
      <div style={{position: 'absolute', left: 20, top: H + 10, ...txt(24, 700, exit === 0 && p > 0 ? C.teal : C.dim)}}>1st</div>
      <div style={{position: 'absolute', right: 20, top: H + 10, ...txt(24, 700, exit === 1 && p > 0 ? C.teal : C.dim)}}>2nd</div>
      <div style={{position: 'absolute', left: W / 2 - 160, top: H - 60, width: 320, textAlign: 'center', ...txt(26, 600, C.dim, true), whiteSpace: 'pre'}}>{def}</div>
    </div>
  );
};
export const F17: React.FC = () => {
  return (
    <>
      <QCard k={7} h={720}>
        <div style={{position: 'absolute', left: 40, top: 88, ...txt(38, 600, C.text, true), whiteSpace: 'pre'}}>{paint('true  := λxy. x')}</div>
        <div style={{position: 'absolute', left: 40, top: 148, ...txt(38, 600, C.text, true), whiteSpace: 'pre'}}>{paint('false := λxy. y')}</div>
        <Pop x={40} y={230} at="2.16s"><span style={{...txt(38, 600, C.text, true), whiteSpace: 'pre'}}>{paint('iszero := λz. z(λx. false) true')}</span></Pop>
        <Pop x={40} y={340} at="2.16s" d={6}>
          <div style={{display: 'flex', gap: 16, alignItems: 'baseline'}}><span style={txt(30, 700, C.slate)}>(a)</span><span style={{...txt(38, 600, C.text, true), whiteSpace: 'pre'}}>iszero zero ↠β true</span></div>
        </Pop>
        <Pop x={40} y={420} at="2.16s" d={10}>
          <div style={{display: 'flex', gap: 16, alignItems: 'baseline'}}><span style={txt(30, 700, C.slate)}>(b)</span><span style={{...txt(38, 600, C.text, true), whiteSpace: 'pre'}}>iszero n ↠β false</span></div>
          <div style={{marginLeft: 52, marginTop: 6, ...txt(28, 500, C.dim)}}>for every numeral n {'>'} 0 (n copies of f)</div>
        </Pop>
        <SwitchTile x={960} y={90} name="true" def="λxy. x" exit={0} at="4.00s" />
        <SwitchTile x={960} y={390} name="false" def="λxy. y" exit={1} at="7.36s" />
        <Illus x={40} y={660} />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F18 W: one F is enough
const TW = 360, TH = 66;
const Tile: React.FC<{t: string; c?: string; green?: boolean}> = ({t, c = C.orange, green}) => (
  <div style={{width: TW, height: TH, boxSizing: 'border-box', borderRadius: 12, background: green ? '#1f3a2c' : '#3b3128', border: `3px solid ${green ? C.green : c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, green ? C.green : C.text, true)}}>{t}</div>
);
export const F18: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const LX = 440;
  // the stack (illustration): true at the bottom, three F tiles on it
  const SX = 860, SB = 830; // stack x, bottom tile top
  const stackIn = (k: number) => (S.on('b', 6 + k * 5) ? S.sp('b', 6 + k * 5, {damping: 14}) : 0);
  const lift = P('15.76s', 26);
  const spread = P('17.60s', 40);
  const gone = P('17.60s', 50, 10);
  const land = P('20.16s', 18);
  const topY = SB - 3 * TH - 6;
  const liftY = lerp(topY, topY - 110, lift);
  const tileY = lerp(liftY, SB, land);
  const shadowO = (lift > 0 ? 0.55 + 0.4 * spread : 0) * (1 - land);
  const fxOn = lift > 0 && land < 1;
  const FXX = SX - 200, FXY = SB - 400;
  return (
    <>
      <Strip k={7}>Show {mo('iszero zero ↠β true', C.text)} and {mo('iszero n ↠β false', C.text)} for n {'>'} 0</Strip>
      <RuleMini glow={[{row: 3, at: 'a'}, {row: 3, at: 'b'}]} />
      {/* the pinned label */}
      <Pop x={440} y={540} at="3.60s" from="down">
        <div style={{position: 'relative', padding: '14px 22px', borderRadius: 12, background: '#2f2a1f', border: `2px solid ${C.amber}`, transform: 'rotate(-2deg)'}}>
          <div style={{position: 'absolute', left: '50%', top: -12, width: 22, height: 22, borderRadius: 11, background: C.red, boxShadow: '0 3px 6px rgba(0,0,0,0.6)'}} />
          <div style={{...txt(34, 700, C.text, true), whiteSpace: 'pre'}}>{paint('F := λx. false')}</div>
          <div style={{...txt(26, 600, C.dim)}}>ignores its input</div>
        </div>
      </Pop>
      {/* (a) */}
      <div style={{position: 'absolute', left: LX, top: 232, display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'pre'}}>
        {S.on('a') ? <span style={{...txt(30, 700, C.slate), opacity: S.lin('a', 10)}}>(a)</span> : null}
        {S.on('a') ? <span style={{...txt(32, 500, C.text, true), opacity: S.lin('a', 10)}}>{paint('iszero zero → zero F true → (λx. x) true')}</span> : null}
        {S.on('9.44s') ? <span style={{...txt(32, 700, C.green, true), opacity: S.lin('9.44s', 10)}}>→ true</span> : null}
        {S.on('9.44s') ? <span style={{opacity: S.lin('9.44s', 10)}}><Check size={30} /></span> : null}
      </div>
      {S.on('5.92s') ? (
        <div style={{position: 'absolute', left: LX + 58 + 14 * 19.2, top: 292, opacity: S.lin('5.92s', 10)}}>
          <div style={{width: 200, height: 46, borderRadius: 10, border: `2.5px dashed ${C.dim}`}} />
          <div style={{marginTop: 6, ...txt(24, 600, C.dim)}}>no F's: zero applies F no times</div>
        </div>
      ) : null}
      {/* (b) */}
      <div style={{position: 'absolute', left: LX, top: 400, display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'pre'}}>
        {S.on('b') ? <span style={{...txt(30, 700, C.slate), opacity: S.lin('b', 10)}}>(b)</span> : null}
        {S.on('b') ? <span style={{...txt(32, 500, C.text, true), opacity: S.lin('b', 10)}}>{paint('iszero n → n F true → F(F(…(F true)…))')}</span> : null}
        {S.on('20.16s') ? <span style={{...txt(32, 700, C.green, true), opacity: S.lin('20.16s', 10)}}>→ false</span> : null}
        {S.on('20.16s') ? <span style={{opacity: S.lin('20.16s', 10)}}><Check size={30} /></span> : null}
      </div>
      {/* the stack */}
      {S.on('b') ? (
        <>
          <div style={{position: 'absolute', left: SX, top: SB, opacity: Math.min(1, stackIn(0) * 1.5) * (1 - gone)}}><Tile t="true" c={C.slate} /></div>
          {[0, 1].map(k => (
            <div key={k} style={{position: 'absolute', left: SX, top: SB - (k + 1) * (TH + 2) - (1 - stackIn(k + 1)) * 40, opacity: Math.min(1, stackIn(k + 1) * 1.5) * (1 - gone)}}><Tile t="F" /></div>
          ))}
          {/* darkening inside the shadow */}
          {spread > 0 ? <div style={{position: 'absolute', left: SX - 8, top: SB - 2 * (TH + 2) - 8, width: TW + 16, height: 3 * TH + 20, borderRadius: 14, background: `rgba(0,0,0,${0.5 * spread * (1 - land)})`}} /> : null}
          <Note x={SX + TW + 30} y={SB - TH} at="13.44s" out="15.76s" s={28}>n ≥ 1: at least one F</Note>
          <Note x={SX + TW + 30} y={SB - 3 * TH - 40} at="15.76s" out="20.16s" s={28} c={C.orange}>the F on the outside</Note>
          <Note x={SX + TW + 30} y={SB - TH} at="17.60s" out="20.16s" s={28} c={C.dim}>whatever it's given: thrown away</Note>
          <Illus x={SX - 210} y={SB + 20} at="b" />
        </>
      ) : null}
      {/* the outermost F, on its own layer so drop-shadow applies to it alone */}
      {S.on('b', 16) ? (
        <Fx x={FXX} y={FXY} w={760} h={480} effects={fxOn ? [dropShadow({offsetX: 0, offsetY: lerp(10, 150, lift) + 60 * spread, radius: lerp(8, 34, lift) + 46 * spread, opacity: shadowO, color: '#000000'})] : []}>
          <div style={{position: 'absolute', left: SX - FXX, top: tileY - FXY - (1 - stackIn(3)) * 40, opacity: Math.min(1, stackIn(3) * 1.5), transform: `scale(${1 + 0.06 * lift * (1 - land)})`}}>
            <Tile t={land > 0.5 ? 'false' : 'F'} green={land > 0.5} />
          </div>
        </Fx>
      ) : null}
      <Plain>One F is enough to turn anything into false.</Plain>
    </>
  );
};
