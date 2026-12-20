// Cold open and why encode effects: the evaluator with its socket; the title on a route-choice map; brightness on two signatures.
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {RouteMap, Sailplane, RIDGE_ROUTE, VALLEY_ROUTE, MAP, Tx, lerp, smooth, cl01, mix} from '../world';
import {SIG_OPT, SIG_EXC, CLASS, EVAL_DIV, OUT_NONE, OUT_EXC} from '../code';
import {PlugSocket} from '../socket';

// ------------------------------------------------------------------ S0001 An evaluator that doesn't mind which monad
const K1 = {x: 100, y: 196, s: 28};
const K2 = {x: 100, y: 420, s: 28};
export const S0001: React.FC = () => {
  const S = useS();
  const g = leanGeom(K2.x, K2.y, K2.s);
  const L = EVAL_DIV.split('\n');
  const t0 = S.at('eval');
  const lines = L.map((t, i) => ({t, at: t0 + i * 5}));
  const w2 = Math.max(...L.map(l => l.length)) * K2.s * 0.6 + 60;
  const ops = S.on('eval', 46) ? S.ease('eval', 12, 46) : 0;
  const SX = K2.x + w2 + 150, SY = g.mid(2);
  const wire = S.on('div') ? S.ease('div', 16) : 0;
  return (<>
    <LeanCard x={K1.x} y={K1.y} s={K1.s} w={700} lines={CLASS.split('\n')} at="cls"
      hl={[{at: 'pure', a: 2, b: 2, c: C.blue, until: 'bind'}, {at: 'bind', a: 3, b: 3, c: C.blue, until: 'eval'}]} />
    <Illus x={K1.x + 720} y={K1.y + 10} t="simplified" o={S.ease('cls', 10)} />
    {S.on('bind') && !S.on('eval') ? <Lab x={K1.x + 720} y={K1.y + 118} s={30} c={C.blue} o={S.ease('bind', 10)}>written <span style={{fontFamily: MONO}}>{'>>='}</span></Lab> : null}
    {S.on('next') && !S.on('eval') ? <Lab x={K1.x + 720} y={K1.y + 160} s={26} c={C.dim} wt={600} o={S.ease('next', 10)}>this step, then a function for what's next</Lab> : null}
    <LeanCard x={K2.x} y={K2.y} s={K2.s} w={w2} lines={lines} at="eval"
      hl={[{at: 'expr', a: 3, b: 5, c: C.teal}, {at: 'both', a: 6, b: 7, c: C.blue}, {at: 'apply', a: 8, b: 8, c: C.violet, until: 'div'}]}
      marks={ops > 0 ? [{at: 'eval', line: 4, a: 20, b: 24, c: C.blue}, {at: 'eval', line: 6, a: 26, b: 29, c: C.blue}, {at: 'eval', line: 7, a: 26, b: 29, c: C.blue}] : []} />
    {S.on('eval', 46) && !S.on('expr') ? <Lab x={K2.x + w2 + 30} y={g.line(4)} w={260} s={26} c={C.blue} wt={600} o={ops * (1 - S.ease('expr', 8))}>only <span style={{fontFamily: MONO}}>pure</span> and <span style={{fontFamily: MONO}}>{'>>='}</span></Lab> : null}
    {/* applyDiv becomes the plug socket */}
    {wire > 0 ? <Svg>
      <rect x={g.col(5) - 4} y={g.line(2) + 3} width={8 * g.cw + 8} height={g.lh - 6} rx={7} fill="none" stroke={C.blue} strokeWidth={3} opacity={wire} />
      <line x1={g.col(36) + 6} y1={SY} x2={lerp(g.col(36) + 6, SX - 72, wire)} y2={SY} stroke={C.blue} strokeWidth={3} strokeDasharray="8 8" opacity={0.8} />
    </Svg> : null}
    <PlugSocket x={SX} y={SY} side="right" at="div" name="applyDiv"
      plugs={[{name: 'applyDivOption', tag: 'Option', park: [SX + 60, SY + 250], show: ['div', 12], in: 'opt', out: 'exc'},
              {name: 'applyDivExcept', tag: 'Except String', park: [SX + 440, SY + 250], show: ['div', 18], in: ['exc', 18]}]} />
    <Info x={SX + 330} y={210} w={300} lines={[OUT_NONE]} at="opt" d={30} s={26} />
    <Info x={1180} y={330} w={660} lines={[OUT_EXC]} at="exc" d={48} s={24} c={C.teal} />
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const TITLE = 'Bring Your Own Effects';
const SUB = 'no effects, a search, and a shared environment, from one evaluator';
export const S0002: React.FC = () => {
  const S = useS();
  const m = S.sp('map', 0, {damping: 18});
  const ridge = S.ease('map', 34, 6), valley = S.ease('map', 34, 14);
  const t = S.lin('title', 30), sub = S.lin('sub', 34);
  const ink = {fill: '#fff4dc', stroke: '#10150e', strokeWidth: 10, paintOrder: 'stroke' as const, strokeLinejoin: 'round' as const};
  return (
    <Svg style={{opacity: Math.min(1, m * 1.4), transform: `translateY(${(1 - m) * 40}px)`}}>
      <defs>
        <path id="ttlRidge" d={RIDGE_ROUTE} />
        <path id="ttlValley" d={VALLEY_ROUTE} />
      </defs>
      <RouteMap ridge={ridge} valley={valley} idp="s2" />
      <Sailplane x={170} y={560} rot={-30} s={1.05} />
      <g>
        <text fontFamily={FONT} fontWeight={800} fontSize={96} {...ink} letterSpacing={1}>
          <textPath href="#ttlRidge" startOffset="50%" textAnchor="middle"><tspan dy={-30}>{TITLE.split('').map((ch, i) => <tspan key={i} opacity={cl01(t * (TITLE.length + 4) - i)}>{ch}</tspan>)}</tspan></textPath>
        </text>
      </g>
      <g>
        <text fontFamily={FONT} fontWeight={600} fontSize={38} {...ink} strokeWidth={7}>
          <textPath href="#ttlValley" startOffset="50%" textAnchor="middle"><tspan dy={-22}>{SUB.split('').map((ch, i) => <tspan key={i} opacity={cl01(sub * (SUB.length + 6) - i)}>{ch}</tspan>)}</tspan></textPath>
        </text>
      </g>
      <g opacity={S.ease('map', 20, 30)}>
        <rect x={1610} y={928} width={210} height={40} rx={8} fill="none" stroke={rgba(C.dim, 0.5)} strokeWidth={1.5} />
        <Tx x={1715} y={955} s={20} c={C.dim} ls={2}>ILLUSTRATION</Tx>
      </g>
    </Svg>
  );
};

// ------------------------------------------------------------------ S0101 Honest, and your choice
const SIG_S = 34;
const SIGS = [
  {code: SIG_OPT, monad: 'Option Int', y: 300, cue: 'honest', d: 0},
  {code: SIG_EXC, monad: 'Except String Int', y: 410, cue: 'honest', d: 34},
];
const SHELF = ['failure', 'exceptions', 'search', 'continuations', 'logging', 'state'];
const SHELF_Y = 860, SHELF_X0 = 250, SHELF_W = [150, 196, 140, 236, 160, 130];
const shelfX = (i: number) => SHELF_X0 + SHELF_W.slice(0, i).reduce((a, b) => a + b + 28, 0);
const Label: React.FC<{x: number; y: number; t: string; w: number; chosen?: number; rot?: number; lit?: number}> = ({x, y, t, w, chosen = 0, rot = 0, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 60, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, boxSizing: 'border-box', background: `linear-gradient(180deg, ${mix('#3a404d', '#2f5c57', chosen)}, ${mix('#2a2f39', '#1f3d3a', chosen)})`,
      border: `2px solid ${mix(mix('#596173', '#8a93a6', lit), C.teal, chosen)}`, boxShadow: `0 ${8 + 10 * chosen}px ${14 + 14 * chosen}px rgba(0,0,0,0.45)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: mix(mix('#a3a9b6', '#e6e9ef', lit), '#f3efe6', chosen)}}>{t}</div>
    <div style={{position: 'absolute', left: 12, top: 24, width: 10, height: 10, borderRadius: 5, background: '#16181d', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.8)'}} />
  </div>
);
export const S0101: React.FC = () => {
  const S = useS();
  const shelfIn = S.on('choose') ? S.ease('choose', 24) : 0;
  const notes = S.ease('icon', 14);
  return (<>
    <H color={C.teal}>Honest, and your choice</H>
    {/* two signatures, lifted from dim to bright one after the other; the monad in each comes up last */}
    {SIGS.map((g, i) => {
      const p = S.on(g.cue, g.d) ? S.ease(g.cue, 26, g.d) : 0;
      const mon = S.on(g.cue, g.d + 22) ? S.ease(g.cue, 18, g.d + 22) : 0;
      const at = g.code.indexOf(g.monad);
      const w = Math.ceil(g.code.length * SIG_S * 0.6 + 60);
      return (
        <div key={i} style={{position: 'absolute', left: 140, top: g.y, opacity: S.ease('cost', 14, i * 6)}}>
          <div style={{position: 'absolute', left: 0, top: 6, width: w, height: 74, borderRadius: 14, background: '#111318', border: `2px solid ${mix('#2a2e37', C.line, p)}`, boxSizing: 'border-box'}} />
          <Fx w={w} h={86} effects={[brightness({amount: lerp(-0.5, 0, p)})]}>
            <div style={{position: 'absolute', left: 30, top: 6, height: 74, lineHeight: '74px', fontFamily: MONO, fontSize: SIG_S, whiteSpace: 'pre', color: C.text}}>
              {paintLean(g.code.slice(0, at), `a${i}`)}
              <span style={{color: mix('#3c6f69', '#a8fff2', mon), textShadow: mon > 0 ? `0 0 ${18 * mon}px ${rgba(C.teal, 0.9 * mon)}` : undefined, fontWeight: 700}}>{g.monad}</span>
            </div>
          </Fx>
          {mon > 0 ? <div style={{position: 'absolute', left: 30 + at * SIG_S * 0.6, top: 76, width: g.monad.length * SIG_S * 0.6 * mon, height: 5, borderRadius: 3, background: C.teal}} /> : null}
        </div>
      );
    })}
    {S.on('glance') ? <Lab x={140} y={530} s={30} c={C.dim} wt={600} o={S.ease('glance', 14)}>the type says what it may do, <span style={{color: C.teal}}>not only what it takes and returns</span></Lab> : null}
    {/* languages that ship rarer effects */}
    {notes > 0 ? <div style={{position: 'absolute', left: 140, top: 620, display: 'flex', gap: 22, alignItems: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.slate, opacity: notes}}>
      <span>Icon: search</span>
      <span style={{opacity: S.ease('scheme', 14)}}>·  Scheme, Ruby: continuations</span>
      <span style={{marginLeft: 16, fontSize: 20, letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', color: C.dim, opacity: S.ease('scheme', 14)}}>other languages</span>
    </div> : null}
    {/* the shelf of effects */}
    {shelfIn > 0 ? <>
      <div style={{position: 'absolute', left: 200 - (1 - shelfIn) * 400, top: SHELF_Y + 60, width: 1300, opacity: shelfIn}}>
        <div style={{height: 22, borderRadius: 4, background: 'linear-gradient(180deg, #8a6a48, #5e4630)', boxShadow: '0 14px 22px rgba(0,0,0,0.5)'}} />
        <div style={{height: 10, margin: '0 10px', background: '#3d2d1f', borderRadius: '0 0 4px 4px'}} />
        <div style={{position: 'absolute', left: 60, top: 32, width: 18, height: 50, background: 'linear-gradient(90deg, #4a3826, #2c2117)'}} />
        <div style={{position: 'absolute', right: 60, top: 32, width: 18, height: 50, background: 'linear-gradient(90deg, #4a3826, #2c2117)'}} />
      </div>
      {SHELF.map((t, i) => {
        const sl = S.on('choose', i * 3) ? S.ease('choose', 22, i * 3) : 0;
        const goes = i === 0 ? 0 : i === 1 ? 1 : -1;
        const lift = goes >= 0 && S.on('pick', goes * 8) ? smooth(S.lin('pick', 30, goes * 8)) : 0;
        const x0 = shelfX(i) - (1 - sl) * 500, y0 = SHELF_Y;
        const x1 = 140 + Math.ceil(SIGS[goes < 0 ? 0 : goes].code.length * SIG_S * 0.6 + 60) + 40, y1 = SIGS[goes < 0 ? 0 : goes].y + 13;
        const arc = Math.sin(lift * Math.PI) * -120;
        const lit = (t === 'search' ? S.ease('icon', 12) : 0) + (t === 'continuations' ? S.ease('scheme', 12) : 0);
        return <Label key={t} t={t} w={SHELF_W[i]} x={lerp(x0, x1, lift)} y={lerp(y0, y1, lift) + arc} chosen={lift} rot={Math.sin(lift * Math.PI) * -6} lit={Math.min(1, lit) * (1 - lift)} />;
      })}
    </> : null}
  </>);
};
