// A list of futures.
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {RustCard, CompilerMessage, msgGeom, rustGeom} from '../rustkit';
import {Lab, Illus, Fx} from '../motifs';
import {Backstage, Fig, Panel, Reminder, TraitCard, CORNER, Tx, costume, mono, lerp, smooth, clamp01, settle, mix, dk, lt, WOOD, WOOD2, WOODD, BRASS, SELF_COLS} from '../world';
import {VEC_MIXED, E0308_HEAD, E0308_NOTE, VEC_BOX, JOIN_ALL_ERR, VEC_BOX_DECL} from '../code';

const GREEN = '#00ff00';
/** A trunk built to its owner's shape. kind 0: tall with a domed lid; 1: low and wide with sloping sides. (x, y) = bottom centre. */
const Trunk: React.FC<{x: number; y: number; kind: number; c: string; rot?: number}> = ({x, y, kind, c, rot = 0}) => {
  const body = mix(c, '#3a2a1e', 0.55);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <ellipse cx={0} cy={2} rx={kind ? 120 : 70} ry={8} fill="#000" opacity={0.35} />
      {kind === 0 ? <>
        <path d="M-60,0 V-170 Q-60,-232 0,-236 Q60,-232 60,-170 V0 Z" fill={body} stroke={dk(body, 0.4)} strokeWidth={4} />
        <path d="M-60,-170 H60" stroke={BRASS} strokeWidth={8} /><path d="M-60,-60 H60" stroke={BRASS} strokeWidth={8} />
        <rect x={-14} y={-186} width={28} height={30} rx={4} fill={BRASS} /><path d="M-40,-150 V-20 M40,-150 V-20" stroke={dk(body, 0.3)} strokeWidth={6} />
      </> : <>
        <path d="M-120,0 L-100,-96 H100 L120,0 Z" fill={body} stroke={dk(body, 0.4)} strokeWidth={4} />
        <path d="M-104,-96 L-96,-118 H96 L104,-96 Z" fill={lt(body, 0.12)} stroke={dk(body, 0.4)} strokeWidth={3} />
        <path d="M-112,-40 H112" stroke={BRASS} strokeWidth={8} /><rect x={-16} y={-112} width={32} height={26} rx={4} fill={BRASS} />
      </>}
    </g>
  );
};
/** A plain packing crate, all alike, stamped Box. (x, y) = bottom centre. */
const Crate: React.FC<{x: number; y: number; c?: string; o?: number}> = ({x, y, c, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-96} y={-120} width={192} height={120} rx={6} fill="#000" opacity={0.35} transform="translate(6,6)" />
    <rect x={-96} y={-120} width={192} height={120} rx={6} fill="#9a7a52" stroke="#5e4630" strokeWidth={4} />
    {[-80, -40, 0].map(y => <path key={y} d={`M-96,${y} H96`} stroke="#7d6040" strokeWidth={3} />)}
    <path d="M-96,-120 L96,0 M96,-120 L-96,0" stroke="#7d6040" strokeWidth={5} opacity={0.5} />
    <rect x={-50} y={-84} width={100} height={46} rx={4} fill="#c9ad7e" stroke={c ?? '#5e4630'} strokeWidth={c ? 4 : 2} />
    <text x={0} y={-50} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill="#3a2a1e">Box</text>
  </g>
);
/** The outline every future shares once its costume has gone. (x, y) = feet. */
const Outline: React.FC<{x: number; y: number; s?: number; p?: number; c?: string}> = ({x, y, s = 1, p = 1, c = C.teal}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={p}>
    <path d="M-60,-120 L-70,-250 Q-66,-292 -20,-296 L20,-296 Q66,-292 70,-250 L60,-120 L40,-120 L36,0 H6 L0,-100 L-6,0 H-36 L-40,-120 Z" fill={rgba(c, 0.12)} stroke={c} strokeWidth={5} strokeLinejoin="round"
      strokeDasharray="1400" strokeDashoffset={1400 * (1 - p)} />
    <circle cx={0} cy={-336} r={32} fill={rgba(c, 0.12)} stroke={c} strokeWidth={5} />
  </g>
);

// ------------------------------------------------------------------ S0201 Each one is its own type
export const S0201: React.FC = () => {
  const S = useS();
  const P = {x: 780, y: 190, w: 1080, h: 590}, FL = 750;
  const A = [{x: 960, c: C.blue, tx: 1150}, {x: 1420, c: C.orange, tx: 1640}];
  const tryP = S.lin('cant', 70, 6);
  // the wide trunk is lifted onto the tall one, rocks on its dome, and slides back down
  const lift = smooth(Math.min(1, tryP * 2.5)), back = smooth((tryP - 0.6) / 0.4);
  const rock = tryP > 0.4 && tryP < 0.9 ? Math.sin((tryP - 0.4) * 30) * 14 * (1 - (tryP - 0.4) * 2) : 0;
  const t2x = lerp(lerp(A[1].tx, A[0].tx, lift), A[1].tx, back), t2y = lerp(lerp(FL, FL - 236, lift), FL, back) - Math.sin(Math.PI * clamp01(tryP * 2.5)) * 60 * (1 - back);
  const crates = smooth(S.lin('box', 26));
  const trunksOut = smooth(S.lin('box', 20));
  const green = S.lin('treat', 14);
  const key = S.lin('treat', 24, 16);
  const outl = S.lin('treat', 26, 20);
  const pack = smooth(S.lin('dyn', 22));
  const stack = smooth(S.lin('dyn', 24, 18));
  const third = settle(S.f - S.at('dyn', 34), 5);
  const cx = [lerp(A[0].tx, 1500, stack), lerp(A[1].tx, 1500, stack)];
  const cy = [FL, lerp(FL, FL - 126, stack)];
  const FXR = {x: 820, y: 300, w: 760, h: 470};
  const actor = (i: number, g: boolean) => <Fig key={i} x={A[i].x} y={FL} s={i ? 0.78 : 0.86} color={g ? GREEN : costume(A[i].c)} trousers={g ? GREEN : dk(costume(A[i].c), 0.3)} hair={g ? GREEN : i ? '#7a5a3c' : '#2e2622'} skin={g ? GREEN : undefined} ruff={!g && i === 0} back={g} turn={i ? -0.5 : 0.5}
    lean={i ? 4 : -3} hl={i ? [-90, -140] : undefined} hr={i ? undefined : [96, -150]} />;
  return (<>
    <Reminder />
    <RustCard code={VEC_MIXED} x={100} y={190} s={28} at="back" />
    {S.on('join') ? <div style={{position: 'absolute', left: 100, top: 400, width: 640, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, lineHeight: 1.5}}>
      <div style={{opacity: S.ease('join', 12)}}>a few, named in the code: <span style={{fontFamily: mono, color: C.blue, fontWeight: 700}}>join!</span></div>
      <div style={{opacity: S.ease('collection', 12)}}>how many known only at run time: <span style={{fontFamily: mono, color: C.teal, fontWeight: 700}}>Vec</span></div>
    </div> : null}
    {S.on('dyn', 30) ? <div style={{position: 'absolute', left: 100, top: 560, width: 660, opacity: S.ease('dyn', 14, 30)}}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>a trait object: <span style={{fontFamily: mono, color: C.text}}>dyn Future</span></div>
      <div style={{marginTop: 12, fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>{VEC_BOX_DECL.split('\n')[0].slice(13, 46)}</div>
    </div> : null}
    <Svg>
      <Panel {...P} o={S.ease('back', 16)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        {trunksOut < 1 ? <g transform={`translate(${trunksOut * 700},0)`} opacity={1 - trunksOut}>
          <Trunk x={A[0].tx} y={FL} kind={0} c={A[0].c} />
          <Trunk x={t2x} y={t2y} kind={1} c={A[1].c} rot={rock} />
        </g> : null}
        {crates > 0 ? <>
          <g transform={`translate(${(1 - crates) * 800},0)`}>
            {[0, 1].map(i => <g key={i}>
              {pack > 0 && pack < 1 ? <Outline x={lerp(A[i].x, cx[i], pack)} y={lerp(FL, cy[i] - 40, pack)} s={lerp(0.85, 0.3, pack)} p={1 - pack * 0.6} /> : null}
              <Crate x={cx[i]} y={cy[i]} c={pack >= 1 ? C.teal : undefined} />
            </g>)}
            {S.on('dyn', 46) ? <g transform={`translate(0,${(1 - third) * -360})`}><Crate x={1500} y={FL - 252} c={C.slate} /></g> : null}
          </g>
        </> : null}
        {green < 1 ? [0, 1].map(i => actor(i, false)) : null}
        {green > 0 && green < 1 ? <g opacity={green}>{[0, 1].map(i => actor(i, true))}</g> : null}
        {outl > 0 && pack < 1 ? [0, 1].map(i => <g key={i}><Outline x={A[i].x} y={FL} s={0.85} p={outl * (1 - pack)} /><Tx x={A[i].x} y={FL - 390} s={30} m c={C.teal} o={outl * (1 - pack)}>Future</Tx></g>) : null}
      </Panel>
    </Svg>
    {green >= 1 && key < 1 ? <Fx {...FXR} effects={[colorKey({keyColor: GREEN, similarity: 0.05 + 0.5 * key, smoothness: 0.1, spillSuppression: 0.6})]}>
      <svg width={FXR.w} height={FXR.h} viewBox={`${FXR.x} ${FXR.y} ${FXR.w} ${FXR.h}`}>{[0, 1].map(i => actor(i, true))}</svg>
    </Fx> : null}
    <CompilerMessage text={`${E0308_HEAD}\n  …\n${E0308_NOTE}`} x={780} y={812} s={24} at="own" stagger={6} />
    <Illus x={1676} y={826} t="output trimmed" o={S.ease('own', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0202 And there's the error
const ERR = JOIN_ALL_ERR.split('\n');
export const S0202: React.FC = () => {
  const S = useS();
  const es = 20, EX = 100, EY = 584;
  const g = msgGeom(EX, EY, es);
  const tg = rustGeom(100, 190, 22);
  const unp = ERR[0].indexOf('unpinned');
  const l4 = ERR[4], uc = l4.indexOf('`Unpin`') + 1;
  const nl = 8;
  // the word comes home from the corner, then the card is written round it
  const home = smooth(S.lin('error', 40, 50));
  const wx = lerp(CORNER.x + 22, g.colX(unp), home), wy = lerp(CORNER.y + 6, g.lineTop(0), home), ws = lerp(30, es, home);
  const msgAt = S.at('msg', -6);
  const hint = S.ease('hint', 10) * (1 - S.ease('could', 14));
  const lit = S.ease('trait', 12);
  const join = S.lin('want', 24, 10);
  // the connector: a lit copy of Unpin rises to the right of the code, and a line runs from it up to self in the trait
  const rise = smooth(S.lin('want', 18));
  const ux0 = g.colX(uc - 1), uy0 = g.lineTop(4);
  const cxU = lerp(ux0, 1420, rise), cyU = lerp(uy0, 500, rise);
  const sx = tg.colX((SELF_COLS[0] + SELF_COLS[1]) / 2), sy = tg.lineTop(2) + tg.lh;
  const pts: [number, number][] = [[1470, 500], [1470, 381], [sx, 381], [sx, sy + 4]];
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  const d = 'M' + pts.map(p => p.join(',')).join(' L');
  return (<>
    <TraitCard x={100} y={190} s={22} dimSelf={1 - S.ease('want', 12, 30)} dimCx={0} litSelf={S.ease('want', 12, 30)} />
    <RustCard code={VEC_BOX} x={100} y={396} s={24} at="error" />
    {S.on('msg', -6) ? <>
      <CompilerMessage text={JOIN_ALL_ERR} x={EX} y={EY} s={es} at={msgAt} stagger={3} />
      <div style={{position: 'absolute', left: g.colX(unp) - 4, top: g.lineTop(0) + 2, width: 8.4 * g.cw, height: g.lh - 4, background: '#101216'}} />
    </> : null}
    {/* lit spans */}
    {lit > 0 ? <div style={{position: 'absolute', left: g.colX(uc - 1) - 4, top: g.lineTop(4) + 1, width: 7 * g.cw + 8, height: g.lh - 2, borderRadius: 5, border: `2.5px solid ${rgba(C.gold, 0.95 * lit)}`, background: rgba(C.gold, 0.14 * lit)}} /> : null}
    {hint > 0 ? <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(nl), width: 1290, height: g.lh * 2, borderRadius: 5, background: rgba(C.green, 0.13 * hint), borderLeft: `5px solid ${rgba(C.green, hint)}`}} /> : null}
    <Illus x={1440} y={598} t="output trimmed" o={S.ease('msg', 12, 20)} />
    <Lab x={1440} y={646} s={24} wt={600} c={C.dim} o={S.ease('could', 12)} style={{whiteSpace: 'normal', width: 400}}>and that would work. But what does it want?</Lab>
    {join > 0 ? <Svg><path d={d} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray={`${total} ${total}`} strokeDashoffset={total * (1 - join)} strokeLinejoin="round" />
      {join >= 1 ? <circle cx={sx} cy={sy + 4} r={6} fill={C.gold} /> : null}</Svg> : null}
    {rise > 0 ? <div style={{position: 'absolute', left: cxU - 6, top: cyU, padding: '0 8px', borderRadius: 8, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.16), fontFamily: mono, fontSize: lerp(es, 30, rise), fontWeight: 700, color: C.gold, lineHeight: 1.4}}>Unpin</div> : null}
    {/* the word itself, travelling home */}
    <div style={{position: 'absolute', left: wx, top: wy, fontFamily: mono, fontSize: ws, fontWeight: 700, color: C.red, lineHeight: `${ws * 1.5}px`, whiteSpace: 'pre', opacity: S.ease('error', 8, 50)}}>unpinned{home < 1 ? '?' : ''}</div>
    {home <= 0 ? <Reminder /> : null}
  </>);
};
void [WOOD, WOOD2, WOODD];
