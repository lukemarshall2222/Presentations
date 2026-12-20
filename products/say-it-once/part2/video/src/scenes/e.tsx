// A monad with no effects: Id (pixelate takes the frame away, the plain coupling); which monad? (radialProgressiveBlur).
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, H, Svg, useS, rgba, FONT} from '../kit';
import {LeanCard, leanGeom, Info, Nope, paintLean} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {Coupling, couplingGeom, Ctor, Strip} from '../coupling';
import {SpanBox, ValChip, lerp, smooth, cl01, eo, mono} from '../world';
import {ID_DEF, ID_INST, NUMBERS, EVAL_NUMBERS, R_NUMBERS, STUCK} from '../code';

const wOf = (L: string[], s: number) => Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 2 * s * 0.8 + 8);
const TagChip: React.FC<{t: string; s?: number; c?: string; style?: React.CSSProperties}> = ({t, s = 26, c = C.teal, style}) => (
  <span style={{fontFamily: mono, fontWeight: 700, fontSize: s, color: c, background: rgba(c, 0.1), border: `2.5px solid ${rgba(c, 0.85)}`, borderRadius: 9, padding: '2px 12px', whiteSpace: 'pre', ...style}}>{t}</span>
);

// ------------------------------------------------------------------ S0401 Id
const IC = {x: 100, y: 260, s: 30};
const IL = [ID_DEF, '', ...ID_INST.split('\n')];
const IW = wOf(IL, IC.s);
const IG = leanGeom(IC.x, IC.y, IC.s);
const ICH = 2 + IC.s + IL.length * IG.lh + 2;
// the Id frame round the 5, and the box the pixelate works in
const FR = {x: 1150, y: 300, w: 300, h: 160};
const FIVE = {x: FR.x + 205, y: FR.y + FR.h / 2};
const PXB = {x: FR.x - 40, y: FR.y - 40, w: FR.w + 80, h: FR.h + 80};
const CPL = {x: 960, y: 610, s: 0.8};
const IdFrame: React.FC<{ox: number; oy: number}> = ({ox, oy}) => (
  <div style={{position: 'absolute', left: FR.x - ox, top: FR.y - oy, width: FR.w, height: FR.h, boxSizing: 'border-box', borderRadius: 30,
    border: `6px solid ${C.violet}`, background: `linear-gradient(180deg, ${rgba(C.violet, 0.22)}, ${rgba(C.violet, 0.08)})`, boxShadow: '0 14px 30px rgba(0,0,0,0.4)'}}>
    <div style={{position: 'absolute', left: 30, top: '50%', transform: 'translateY(-50%)', fontFamily: mono, fontWeight: 700, fontSize: 56, color: C.violet}}>Id</div>
  </div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const lines = IL.map((t, i) => ({t, at: i === 0 ? S.at('id') : i < 4 ? S.at('pure') + (i - 1) * 4 : S.at('bind')}));
  const hl = [{at: 'just', a: 1, b: 1, c: C.violet, until: 'pure'}, {at: 'pure', a: 4, b: 4, c: C.blue, until: 'bind'}, {at: 'bind', a: 5, b: 5, c: C.blue, until: 'map'}];
  // before Id: effects as data, an API for any monad, a caller that needs none
  const effIn = S.on('eff') ? S.ease('eff', 16) : 0;
  const effOut = S.on('id') ? S.ease('id', 14) : 0;
  const effDim = S.on('none') ? 1 - 0.6 * S.ease('none', 14) : 1;
  const dataO = S.on('data') ? S.ease('data', 12) : 0;
  const apiO = S.on('api') ? S.ease('api', 14) : 0;
  const noneO = S.on('none') ? S.ease('none', 14) : 0;
  const pre = 1 - effOut;
  // the frame with the 5, then pixelate takes the frame away
  const fIn = S.on('id') ? S.ease(S.at('id') + 8, 16) : 0;
  const k = S.on('just') ? cl01(S.lin('just', 36)) : 0;
  const pxOn = S.on('just') && k < 1;
  const block = 1 + 46 * smooth(k);
  const frameO = fIn * (1 - smooth(cl01((k - 0.45) / 0.55)));
  // bind: the plain coupling, the 5 passes straight through
  const cIn = S.on('bind') ? S.ease('bind', 16) : 0;
  const cp = S.on('bind') ? cl01(S.lin(S.at('bind') + 18, 50)) : 0;
  const mapO = S.on('map') ? S.ease('map', 14) : 0;
  const cg = couplingGeom(CPL.x, CPL.y, CPL.s);
  return (<>
    <H at="eff">A monad with no effects</H>
    {/* effects as data (before Id) */}
    {effIn > 0 && pre > 0 ? (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, fontFamily: FONT, opacity: effIn * pre}}>
        <div style={{opacity: effDim}}>
          <div style={{position: 'absolute', left: 1000, top: 340, transform: 'translate(-50%, -50%)'}}><Ctor k="none" s={50} /></div>
          <Strip x={1220} y={306} cells={['2', '4']} cw={90} h={68} s={34} />
          <Lab x={1000} y={402} s={26} style={{transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>failure</Lab>
          <Lab x={1310} y={402} s={26} style={{transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>logging</Lab>
          <Lab x={1150} y={230} s={28} c={C.teal} o={dataO} style={{transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>ordinary data and functions</Lab>
        </div>
        <div style={{position: 'absolute', left: 860, top: 520, opacity: apiO, display: 'flex', alignItems: 'center', gap: 18}}>
          <TagChip t="[Monad m]" s={30} />
          <span style={{fontSize: 30, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>an API written for any monad</span>
        </div>
        <div style={{position: 'absolute', left: 860, top: 620, opacity: noneO, display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{display: 'inline-block', width: 150, height: 56, borderRadius: 14, border: `3px dashed ${C.slate}`}} />
          <span style={{fontSize: 30, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>a caller that needs no effect</span>
        </div>
      </div>
    ) : null}
    <LeanCard x={IC.x} y={IC.y} s={IC.s} w={IW} lines={lines} hl={hl} at="id" />
    <Illus x={IC.x} y={IC.y + ICH + 22} t="simplified" o={S.on('id') ? S.ease(S.at('id') + 10, 12) : 0} />
    <Lab x={IC.x + 170} y={IC.y + ICH + 23} s={22} o={S.on('id') ? S.ease(S.at('id') + 10, 12) : 0}>Lean's library has its own Id, with universe levels</Lab>
    {/* the frame, pixelated away; the 5 stays put */}
    {frameO > 0 ? (pxOn
      ? <div style={{opacity: frameO}}><Fx x={PXB.x} y={PXB.y} w={PXB.w} h={PXB.h} effects={[pixelate({blockSize: block})]}><IdFrame ox={PXB.x} oy={PXB.y} /></Fx></div>
      : <div style={{position: 'absolute', left: 0, top: 0, opacity: frameO}}><IdFrame ox={0} oy={0} /></div>) : null}
    {fIn > 0 ? <ValChip x={FIVE.x} y={FIVE.y} t="5" s={60} o={fIn} lit={S.on('just') ? Math.sin(Math.PI * cl01((k - 0.7) / 0.3)) : 0} /> : null}
    {k >= 1 ? <Lab x={FIVE.x} y={FIVE.y + 62} s={24} o={S.ease(S.at('just') + 36, 12)} style={{transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>just the 5</Lab> : null}
    {/* bind for Id: a plain straight join */}
    {cIn > 0 ? <Coupling x={CPL.x} y={CPL.y} s={CPL.s} label="bind" tag="Id" kind="plain" p={cp} value="5" o={cIn} /> : null}
    {cIn > 0 ? <Lab x={cg.left.x + cg.left.w / 2} y={cg.left.y - 40} s={24} c={C.dim} o={cIn} style={{transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>x</Lab> : null}
    {cIn > 0 ? <Lab x={cg.right.x + cg.right.w / 2} y={cg.right.y - 40} s={24} c={C.dim} o={cIn} style={{transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>f</Lab> : null}
    {mapO > 0 ? (
      <div style={{position: 'absolute', left: IC.x, top: 760, opacity: mapO, transform: `translateY(${(1 - mapO) * 20}px)`, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
        with <TagChip t="Id" s={30} c={C.teal} />,  <span style={{fontFamily: mono, color: C.text}}>mapM</span> is plain <span style={{fontFamily: mono, color: C.text}}>map</span>
      </div>
    ) : null}
  </>);
};

// ------------------------------------------------------------------ S0402 Which monad?
const NC = {x: 100, y: 270, s: 34};
const NG = leanGeom(NC.x, NC.y, NC.s);
const SLOT_A = NUMBERS.indexOf('(m := Id)'), SLOT_B = SLOT_A + '(m := Id)'.length;
const FN_A = NUMBERS.indexOf('(do'), FN_B = NUMBERS.indexOf(') [') + 1;
const LS_A = NUMBERS.indexOf('[1'), LS_B = NUMBERS.length;
const BLANKED = NUMBERS.slice(0, SLOT_A) + ' '.repeat(SLOT_B - SLOT_A) + NUMBERS.slice(SLOT_B);
const NW = wOf([NUMBERS], NC.s);
const NH = 2 + NC.s + NG.lh + 2;
const BLUR = {x: NC.x - 30, y: NC.y - 30, w: NW + 60, h: NH + 60};
const CHIPX = NG.col(SLOT_A) + (SLOT_B - SLOT_A) * NG.cw / 2, CHIPY = NG.mid(1);
const NumbersLine: React.FC<{ox: number; oy: number; slot: number; lift: number; hlFn: number; hlName: number}> = ({ox, oy, slot, lift, hlFn, hlName}) => {
  const g = leanGeom(NC.x - ox, NC.y - oy, NC.s);
  return (<>
    <LeanCard x={NC.x - ox} y={NC.y - oy} s={NC.s} w={NW} lines={[BLANKED]} />
    {slot > 0 ? <div style={{position: 'absolute', left: g.col(SLOT_A), top: g.line(1) - lift * 70, height: g.lh, fontFamily: mono, fontSize: NC.s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', opacity: slot * (1 - lift)}}>{paintLean('(m := Id)', 'slot')}</div> : null}
    <Svg>
      <SpanBox g={g} n={1} a={FN_A} b={FN_B} c={C.gold} o={hlFn} />
      <SpanBox g={g} n={1} a={LS_A} b={LS_B} c={C.gold} o={hlFn} />
      <SpanBox g={g} n={1} a={SLOT_A} b={SLOT_B} c={C.teal} o={hlName} />
    </Svg>
  </>);
};
export const S0402: React.FC = () => {
  const S = useS();
  const cardIn = S.on('hint') ? S.ease('hint', 14) : 0;
  const lift = S.on('leave') ? smooth(cl01(S.lin('leave', 20))) : 0;
  const chipO = S.on('leave') ? S.ease(S.at('leave') + 14, 14) : 0;
  const fade = (a: string, b: string) => (S.on(a) ? S.ease(a, 10) * (S.on(b) ? 1 - S.ease(b, 10) : 1) : 0);
  const hlFn = fade('fn', 'name');
  const hlName = fade('name', 'leave');
  const blurOn = S.on('stop');
  const bk = blurOn ? smooth(cl01(S.lin('stop', 30))) : 0;
  const u = (CHIPX - BLUR.x) / BLUR.w, v = (CHIPY - BLUR.y) / BLUR.h;
  const wontO = S.on('wont') ? S.ease('wont', 14) : 0;
  const pulse = S.on('wont') ? Math.sin(Math.PI * cl01(S.lin('wont', 30))) : 0;
  const line = (ox: number, oy: number) => <NumbersLine ox={ox} oy={oy} slot={cardIn} lift={lift} hlFn={hlFn} hlName={hlName} />;
  return (<>
    <H at="hint">Which monad?</H>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: cardIn, transform: `translateY(${(1 - cardIn) * 24}px)`}}>
      {blurOn
        ? <Fx x={BLUR.x} y={BLUR.y} w={BLUR.w} h={BLUR.h} effects={[radialProgressiveBlur({center: [u, v], width: 1.0, height: 2.4, start: 0.1, startBlur: 0, endBlur: 16 * bk})]}>{line(BLUR.x, BLUR.y)}</Fx>
        : <div style={{position: 'absolute', left: 0, top: 0}}>{line(0, 0)}</div>}
    </div>
    {/* the unknown monad: a grey ?m.6 chip where (m := Id) was */}
    {chipO > 0 ? (
      <div style={{position: 'absolute', left: CHIPX, top: CHIPY, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * eo(chipO)})`, opacity: chipO,
        fontFamily: mono, fontWeight: 700, fontSize: 30, color: C.slate, background: '#23272f', border: `2.5px solid ${C.slate}`, borderRadius: 10, padding: '0 12px',
        boxShadow: pulse > 0 ? `0 0 ${24 * pulse}px ${rgba(C.slate, 0.8 * pulse)}` : undefined}}>?m.6</div>
    ) : null}
    {wontO > 0 ? <Lab x={CHIPX} y={NC.y + NH + 14} s={24} o={wontO} style={{transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>not known yet, so no search</Lab> : null}
    <Info x={NC.x} y={NC.y + NH + 40} w={560} s={28} at="ans" out="leave" lines={[EVAL_NUMBERS, R_NUMBERS]} />
    <Illus x={NC.x + 590} y={NC.y + NH + 52} t="for example" o={S.on('ans') ? S.ease('ans', 12) * (1 - (S.on('leave') ? S.ease('leave', 12) : 0)) : 0} />
    <Nope x={NC.x} y={NC.y + NH + 130} w={1720} s={26} at="stop" msg={STUCK} />
    <Illus x={NC.x + 1720 - 200} y={NC.y + NH + 96} t="output trimmed" o={S.on('stop') ? S.ease('stop', 12) : 0} />
  </>);
};
