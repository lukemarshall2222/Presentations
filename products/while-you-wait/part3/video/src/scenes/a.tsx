// Cold open and title.
import React from 'react';
import {C, FONT, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, CompilerMessage, msgGeom, rustGeom} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {Door, Receding, corr, CORNER, Reminder, mono, lerp, smooth, settle, INK, useUid} from '../world';
import {VEC_BOX, JOIN_ALL_ERR} from '../code';

const ERR1 = JOIN_ALL_ERR.split('\n')[0];
const UNP = ERR1.indexOf('unpinned');

// ------------------------------------------------------------------ S0001 Cannot be unpinned
export const S0001: React.FC = () => {
  const S = useS();
  const cs = 34, cx = 130, cy = 250;
  const ms = 44, mx = 130, my = 600;
  const g = msgGeom(mx, my, ms);
  // the card drops with weight and settles
  const dropT = S.f - S.at('rust');
  const drop = S.on('rust') ? settle(dropT, 6) : 0;
  const dimRest = S.ease('rust', 16, 22);
  const lift = S.ease('most', 30);
  const fly = smooth(S.lin('ask', 34));
  const gone = S.lin('ask', 16, 4);
  // the bright word: from its place in the card to the corner
  const wx0 = g.colX(UNP), wy0 = g.lineTop(0) + (1 - drop) * -420 - lift * 30;
  const wS0 = ms, wS1 = 30;
  const wx = lerp(wx0, CORNER.x + 22, fly), wy = lerp(wy0, CORNER.y + (CORNER.h - wS1 * 1.5) / 2, fly), ws = lerp(wS0, wS1, fly);
  const q = S.ease('never', 12);
  return (<>
    <RustCard code={VEC_BOX} x={cx} y={cy} s={cs} at="code" type="code" typeDur={34} dimLines={[{lines: [0, 1, 2], at: S.at('rust', 22)}]} />
    {/* the place where the vector's futures would be: three small boxes */}
    {S.on('rust') ? (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - gone, transform: `translateY(${(1 - drop) * -420}px)`}}>
        <CompilerMessage text={ERR1} x={mx} y={my} s={ms} at="rust" stagger={0} />
        <div style={{position: 'absolute', left: g.colX(0) - 4, top: g.lineTop(0) + 4, width: UNP * g.cw, height: g.lh - 8, background: '#101216', opacity: 0.7 * dimRest}} />
        <Lab x={mx} y={my + 140} s={24} o={S.ease('rust', 14, 26)}>rustc, on this vector</Lab>
      </div>
    ) : null}
    {S.on('rust') ? (
      <div style={{position: 'absolute', left: wx, top: wy, fontFamily: mono, fontSize: ws, fontWeight: 700, color: C.red, lineHeight: `${ws * 1.5}px`, whiteSpace: 'pre', opacity: 1 - S.lin('ask', 6, 30),
        textShadow: `0 0 ${18 * dimRest * (1 - fly)}px ${rgba(C.red, 0.7)}`}}>unpinned<span style={{opacity: q}}>?</span></div>
    ) : null}
    {S.on('ask', 30) ? <Reminder o={S.lin('ask', 6, 30)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title: a dressing-room door
export const S0002: React.FC = () => {
  const S = useS();
  const id = useUid();
  // the title door stands near the front of a corridor that runs away to the right
  const tx = 560, ty = corr.floor(tx), ts = corr.scale(tx) * 1.55;
  const write = S.lin('door', 40, 6);
  const bulb = S.ease('title', 14);
  const pull = smooth(S.lin('sub', 36, -4));
  // camera: start close on the card, pull back to the corridor
  const cardX = tx, cardY = ty - 330 * 0.7 * ts;
  const k = lerp(2.25, 1, pull);
  const fx = lerp(960 - cardX * k, 0, pull), fy = lerp(470 - cardY * k, 0, pull);
  const doors: [number, string, string][] = [[1060, C.orange, ''], [1400, C.slate, ''], [1640, C.blue, ''], [1810, C.orange, ''], [1930, C.slate, '']];
  const cardText = 'Ask Again Later';
  return (<>
    <Svg>
      <g transform={`translate(${fx},${fy}) scale(${k})`}>
        <Receding light={lerp(0.45, 1, bulb)} />
        {doors.map(([x, c], i) => {
          const s = corr.scale(x) * 1.55, on = S.ease('sub', 12, 12 + i * 6);
          return <Door key={i} x={x} y={corr.floor(x)} s={s} color={c} name="" bulb={on} lit={0.3} bulbSpill={0.7} />;
        })}
        <Door x={tx} y={ty} s={ts} color={C.blue} bulb={bulb} lit={0.3} name="" cardW={216} cardH={92} />
        {/* the hand-lettered title, written in as if by brush */}
        <g transform={`translate(${tx},${cardY})`}>
          <clipPath id={id}><rect x={-108 * ts} y={-60 * ts} width={216 * ts * write} height={120 * ts} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <text x={0} y={-4 * ts} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={800} fontSize={30 * ts} fill={INK}>Ask Again</text>
            <text x={0} y={30 * ts} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={800} fontSize={30 * ts} fill={INK}>Later</text>
          </g>
        </g>
      </g>
    </Svg>
    <div style={{position: 'absolute', left: 1010, top: 250, width: 820, opacity: S.ease('sub', 16, 18), transform: `translateY(${(1 - S.ease('sub', 16, 18)) * 20}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 100, fontWeight: 800, color: C.text, lineHeight: 1.02}}>{cardText}</div>
      <div style={{fontFamily: FONT, fontSize: 42, fontWeight: 600, color: C.dim, marginTop: 22}}>what a Rust future really is</div>
    </div>
  </>);
};
