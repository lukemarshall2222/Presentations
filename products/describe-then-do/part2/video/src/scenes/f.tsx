// Close: three callbacks (catapult, board, graph) and the evaluate/execute pair; the control room, a day or two later.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {Lab} from '../motifs';
import {ActCard, actW, Catapult, cupAt, SeqBoard, boardGeom, Wall, Clock, Window, Calendar, mono, lerp, smooth} from '../world';
import {GNode, GLink, nodeW} from '../graph';

const ACTS = [...['5', '4', '3', '2', '1'].map(n => `IO.println "${n}"`), 'IO.println "Blast off!"'];

// ------------------------------------------------------------------ S0601 Held, then run
const PY = 200, PH = 360, PW = 540;
const PX = [90, 690, 1290];
const Panel: React.FC<{i: number; lit: number; o: number; children?: React.ReactNode}> = ({i, lit, o, children}) => (
  <div style={{position: 'absolute', left: PX[i], top: PY, width: PW, height: PH, opacity: o, borderRadius: 20, boxSizing: 'border-box', overflow: 'hidden',
    background: 'linear-gradient(180deg, #1f242d, #191d25)', border: `2.5px solid ${rgba(C.gold, 0.25 + 0.75 * lit)}`,
    boxShadow: `0 16px 36px rgba(0,0,0,0.45)${lit > 0 ? `, 0 0 ${36 * lit}px ${rgba(C.gold, 0.35 * lit)}` : ''}`}}>{children}</div>
);
export const S0601: React.FC = () => {
  const S = useS();
  const o = (k: number) => S.ease('so', 14, k * 6);
  // each picture lights on its phrase and stays warm (dimmer) after
  const glow = (on: string, off?: string) => S.ease(on, 10) * (off ? 1 - 0.6 * S.ease(off, 12) : 1);
  const l0 = glow('pass', 'keep'), l1 = glow('keep', 'nothing'), l2 = glow('lake', 'exe');
  // panel 2: the six slips fold into one card on "combine"
  const fold = S.ease('combine', 22, 6);
  const FB = {w: 1010, h: 780}, bsc = (PH - 36) / FB.h;
  const bx = PX[1] + (PW - FB.w * bsc) / 2, by = PY + 18, bw = FB.w * bsc, bh = FB.h * bsc;
  const fg = boardGeom(0, 0, FB.w, FB.h);
  const one = 'runActions from5';
  const s1 = 22, oneW = actW(one, s1);
  const mid = {x: bx + bw / 2 - oneW / 2, y: by + bh / 2 - 12};
  const midF = {x: (mid.x - bx) / bsc, y: (mid.y - by) / bsc};
  // panel 3: the graph as S0501 left it, small; the package outline on "lake"
  const gc = {x: PX[2] + PW / 2, y: PY + PH / 2 + 14};
  const N: Record<string, {x: number; y: number; c: string}> = {
    'Greeting.Basic': {x: gc.x - 112, y: gc.y - 92, c: C.gold}, Greeting: {x: gc.x + 128, y: gc.y - 40, c: C.gold},
    'Greeting.Smile': {x: gc.x - 112, y: gc.y + 60, c: C.gold}, Main: {x: gc.x + 128, y: gc.y + 96, c: C.blue},
  };
  const pk = S.ease('lake', 18);
  const pages = [S.ease('evald', 14), S.ease('execd', 14)];
  const cap = (k: string) => S.ease(k, 12);
  // the catapult, held loaded
  const cx = PX[0] + PW / 2 - 40, cy = PY + PH - 46, cs = 0.95, arm = -24;
  const cup = cupAt(cx, cy, cs, arm);
  return (<>
    <H at="so" color={C.gold}>Held, then run</H>
    <Panel i={0} lit={l0} o={o(0)} />
    <Panel i={1} lit={Math.max(l1, S.ease('combine', 10) * (1 - S.ease('nothing', 12)) )} o={o(1)} />
    <Panel i={2} lit={l2} o={o(2)} />
    <Svg style={{opacity: o(0)}}>
      <rect x={PX[0] + 20} y={cy} width={PW - 40} height={6} rx={3} fill="#3a3326" />
      <Catapult x={cx} y={cy} s={cs} armDeg={arm} latched={1} />
      <circle cx={cup.x} cy={cup.y - 4} r={14} fill={C.gold} stroke="#9a6a1e" strokeWidth={3} />
    </Svg>
    {/* the board from the control room, drawn at full size and scaled into the panel; the slips are blank (their text was read in its own scene) */}
    <div style={{position: 'absolute', left: bx, top: by, width: FB.w, height: FB.h, transform: `scale(${bsc})`, transformOrigin: '0 0', opacity: o(1)}}>
      <svg width={FB.w + 20} height={FB.h + 20} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><SeqBoard x={0} y={0} w={FB.w} h={FB.h} open={[]} header="" /></svg>
      {ACTS.map((t, i) => {
        const r = fg.rail(i);
        const p = smooth((fold - i * 0.04) / 0.8);
        const w0 = actW(t, 30);
        return <div key={i} style={{position: 'absolute', left: lerp(r.cardX + 8, midF.x, p), top: lerp(r.cardY + 6, midF.y, p), width: lerp(w0, oneW / bsc, p), height: r.cardH - 12,
          opacity: 1 - smooth((fold - 0.7) / 0.3), borderRadius: 14, boxSizing: 'border-box', background: 'linear-gradient(180deg, #232a33, #1a1f27)', border: `3px solid ${rgba(C.teal, 0.5)}`, borderLeft: `14px solid ${C.teal}`}} />;
      })}
    </div>
    {fold > 0.7 ? <ActCard x={mid.x} y={mid.y - 6} t={one} s={s1} w={oneW} o={smooth((fold - 0.7) / 0.3)} glow={S.ease('combine', 10, 24) * (1 - S.ease('nothing', 12))} /> : null}
    <div style={{opacity: o(2)}}>
      {pk > 0 ? <div style={{position: 'absolute', left: PX[2] + 18, top: PY + 18, width: PW - 36, height: PH - 36, borderRadius: 26, border: `3px solid ${rgba(C.gold, 0.9)}`, background: rgba(C.gold, 0.05), opacity: pk, transform: `scale(${1.06 - 0.06 * pk})`}}>
        <div style={{position: 'absolute', left: 20, top: -2, padding: '2px 14px', borderRadius: '0 0 10px 10px', background: C.gold, fontFamily: mono, fontSize: 24, fontWeight: 700, color: '#1a1d23'}}>greeting</div>
      </div> : null}
      <Svg>
        <GLink a={N.Greeting} b={N['Greeting.Basic']} p={1} color={C.gold} />
        <GLink a={N.Main} b={N.Greeting} p={1} color={C.blue} />
        <GLink a={N.Main} b={N['Greeting.Smile']} p={1} color={C.blue} />
      </Svg>
      {Object.entries(N).map(([k, v]) => <GNode key={k} x={v.x} y={v.y} w={nodeW(k)} label={k} color={v.c} scale={0.82}
        glow={(k === 'Main' ? S.ease('exe', 10) : k === 'Greeting' ? S.ease('libs', 10) * (1 - S.ease('names', 10)) : 0)} />)}
    </div>
    {/* captions: three summary lines under the pictures */}
    <Lab x={PX[0]} y={PY + PH + 14} w={PW} center s={26} c={C.text} wt={600} o={cap('pass')}>pass it: <span style={{fontFamily: mono, color: C.blue}}>twice</span>, <span style={{fontFamily: mono, color: C.blue}}>nTimes</span></Lab>
    <Lab x={PX[1]} y={PY + PH + 14} w={PW} center s={26} c={C.text} wt={600} o={cap('keep')}>keep it in a list{S.on('combine') ? <span style={{opacity: cap('combine')}}>, combine many</span> : null}</Lab>
    <Lab x={PX[2]} y={PY + PH + 14} w={PW} center s={26} c={C.text} wt={600} o={cap('lake')}>Lake builds a package</Lab>
    {/* the page from "evaluate, then execute": its two headings, side by side, no turn */}
    {[0, 1].map(i => {
      const head = i ? 'execute' : 'evaluate', col = i ? C.gold : C.blue;
      const x = i ? 990 : 90;
      const body = i ? 'then the actions, in order, as main runs' : 'the whole program, first: nothing happens';
      return pages[i] > 0 ? <div key={i} style={{position: 'absolute', left: x, top: 690 + (1 - pages[i]) * 20, width: 840, height: 180, opacity: pages[i], borderRadius: 18, background: 'linear-gradient(180deg, #252a33, #1d2129)', border: `2px solid ${C.line}`, boxShadow: '0 20px 46px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 36, top: 22, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: col}}>{head}</div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 86, height: 2, background: rgba(col, 0.5)}} />
        <div style={{position: 'absolute', left: 36, top: 112, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>{body}</div>
      </div> : null;
    })}
    {S.on('nothing') ? <Lab x={90} y={628} w={1740} center s={28} c={C.dim} o={S.ease('nothing', 12)}>executed only in <span style={{fontFamily: mono, color: C.text}}>main</span>, or under <span style={{fontFamily: mono, color: C.text}}>#eval</span></Lab> : null}
    {S.on('libs') ? <Lab x={90} y={905} w={1740} center s={26} c={C.dim} wt={600} o={S.ease('libs', 12)}>
      libraries of modules, imported by file{S.on('names') ? <span style={{opacity: S.ease('names', 12)}}> · names organised by namespace</span> : null}{S.on('exe') ? <span style={{opacity: S.ease('exe', 12)}}> · an executable whose <span style={{fontFamily: mono, color: C.text}}>main</span> runs</span> : null}
    </Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Run it later
const BD = {x: 900, y: 190, w: 900, h: 720};
export const S0602: React.FC = () => {
  const S = useS();
  const g = boardGeom(BD.x, BD.y, BD.w, BD.h);
  const lit = S.ease('put', 16);
  const f1 = S.ease('day', 12), f2 = S.ease('day', 12, 18);
  const cal = f1 < 1 ? {day: '12', next: '13', flip: f1} : {day: '13', next: '14', flip: f2};
  const line = S.ease('put', 18, 16);
  const tg = S.ease('today', 10) * (1 - S.ease('day', 12));
  return (<>
    <Svg>
      <Wall />
      <Clock x={150} y={200} w={470} h={210} text="T−5" lit={lit} />
      <Window x={168} y={480} w={434} h={380} />
      <SeqBoard {...BD} />
      <Calendar x={660} y={590} {...cal} />
    </Svg>
    {ACTS.map((t, i) => {
      const r = g.rail(i);
      return <ActCard key={i} x={r.cardX + 8} y={r.cardY + (r.cardH - 70) / 2} t={t} s={30} glow={tg} />;
    })}
    {line > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 930 + (1 - line) * 16, textAlign: 'center', opacity: line, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: '#f2ecdf', letterSpacing: -0.5}}>Run it later.</div> : null}
  </>);
};
void interpolate; void CL;
