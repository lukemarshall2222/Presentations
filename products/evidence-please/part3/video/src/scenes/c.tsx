// Inputs and outputs: a stuck search (thermal vision), a loop only an annotation breaks, and the output wheel (D3 radial cluster).
import React, {useMemo} from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
// @ts-ignore d3 has no types here
import * as d3 from 'd3';
import {C, H, Svg, useS, rgba, interpolate, CL, MONO, FONT} from '../kit';
import {LeanCard, leanGeom, Info, Nope} from '../lean';
import {Fx, Illus} from '../motifs';
import {Tx, LnL, Cap, TPOS, TNAT, WARM, lerp, smooth, cl01, mix, dk, tyCol} from '../world';
import {HPLUS_CLASS, HPLUS_INSTS, HPLUS_CALL, STUCK_MSG, STUCK_LINE, HPLUS_ANNOT, OUT_8, HPLUS_OUT_CLASS, HPLUS_OUT_CALL, HPLUS_OUT_CHECK, HPLUS_OUT_REPLY} from '../code';

const cw = (s: number) => s * 0.6;
const cardW = (lines: string[], s: number) => Math.round(Math.max(...lines.map(l => l.length)) * s * 0.6 + s * 1.6 + 8);

// ------------------------------------------------------------------ S0201 Stuck
export const S0201: React.FC = () => {
  const S = useS();
  const CD = {x: 80, y: 232, s: 26};
  const L = [...HPLUS_CLASS.split('\n'), '', ...HPLUS_INSTS.split('\n'), '', HPLUS_CALL];
  const at = (i: number) => i < 2 ? S.at('cls', i * 5) : i < 8 ? S.at('insts', (i - 2) * 4) : S.at('doesnt', 4);
  const lines = L.map((t, i) => ({t, at: at(i)}));
  const W = cardW(L, CD.s);
  const g = leanGeom(CD.x, CD.y, CD.s);
  // the problem line, large
  const PX = 970, PY = 236, PW = 870, PH = 150, PS = 72;
  const big = S.ease('wont', 16);
  const heat = S.ease('third', 26);
  const tokens = [{t: 'HPlus', lum: '#8e8e8e', c: C.teal}, {t: 'Pos', lum: '#d2d2d2', c: TPOS}, {t: 'Nat', lum: '#d2d2d2', c: TNAT}, {t: '?m.6', lum: '#2e2e2e', c: C.slate}];
  const tx0 = PX + (PW - STUCK_LINE.length * PS * 0.6) / 2;
  let col = 0;
  const pos = tokens.map(k => { const x = tx0 + col * PS * 0.6; col += k.t.length + 1; return {...k, x, w: k.t.length * PS * 0.6}; });
  const lamps = S.ease('every', 14);
  const lineRow = (lumMode: boolean) => pos.map((k, i) => (
    <span key={i} style={{position: 'absolute', left: k.x - PX, top: (PH - PS * 1.2) / 2, fontFamily: MONO, fontSize: PS, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'pre',
      color: lumMode ? k.lum : k.c, textShadow: lumMode ? `0 0 ${k.t === '?m.6' ? 6 : 26}px ${k.lum}, 0 0 ${k.t === '?m.6' ? 2 : 10}px ${k.lum}` : undefined}}>{k.t}</span>
  ));
  return (<>
    <H at="cls">Stuck</H>
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={W} lines={lines} at="cls"
      marks={[{at: 'msg', line: 10, a: 16, b: 47, wave: true}]} />
    {/* the problem line: painted, then seen through thermal vision */}
    {S.on('wont') ? <>
      {heat > 0 ? <Fx x={PX} y={PY} w={PW} h={PH} effects={[thermalVision({amount: 1})]}>
        <div style={{position: 'absolute', inset: 0, background: '#000'}} />
        {lineRow(true)}
      </Fx> : null}
      <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 16, boxSizing: 'border-box',
        opacity: big * (1 - heat), transform: `scale(${0.9 + 0.1 * big})`}}>
        <div style={{position: 'relative', left: -2, top: -2}}>{lineRow(false)}</div>
      </div>
    </> : null}
    {/* under each part: known (warm lamp) or not (cold) */}
    {lamps > 0 ? <Svg style={{opacity: lamps}}>
      {pos.slice(1).map((k, i) => {
        const hot = k.t !== '?m.6';
        return <g key={i}>
          <circle cx={k.x + k.w / 2} cy={PY + PH + 30} r={13} fill={hot ? '#ff7a1a' : '#1f4cff'} stroke={hot ? '#ffd08a' : '#7aa0ff'} strokeWidth={3} />
          <Tx x={k.x + k.w / 2} y={PY + PH + 76} s={24} c={hot ? '#ffb36b' : '#8fb0ff'}>{hot ? 'known' : 'unknown'}</Tx>
        </g>;
      })}
      <Tx x={pos[0].x + pos[0].w / 2} y={PY + PH + 50} s={26} c={C.dim}>search:</Tx>
      <Tx x={pos[0].x + pos[0].w / 2} y={PY + PH + 82} s={26} c={C.red} w={800}>not started</Tx>
    </Svg> : null}
    <Nope x={PX} y={PY + PH + 112} w={PW} s={24} msg={STUCK_MSG.map(l => l || ' ')} at="msg" />
    {S.on('msg') ? <Illus x={PX + PW - 196} y={PY + PH + 112 + 272} t="output trimmed" o={S.ease('msg', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Only the search could say
export const S0202: React.FC = () => {
  const S = useS();
  const OX = 1400, OY = 590, R = 215;
  const NL = {x: OX - R, y: OY}, NR = {x: OX + R, y: OY};
  const a1 = S.ease('search', 22), a2 = S.ease('wont', 22);
  // a dot runs round the loop twice from {nothing}
  const n0 = S.at('nothing');
  const run = cl01((S.f - n0) / 110);
  const open = S.ease('say', 16, 10);
  const dotA = -Math.PI + run * 4 * Math.PI;
  const dot = S.on('nothing') && open < 1 ? {x: OX + Math.cos(dotA) * R, y: OY + Math.sin(dotA) * R} : null;
  const arc = (from: number, to: number, r: number) => {
    const p = (a: number) => `${OX + Math.cos(a) * r},${OY + Math.sin(a) * r}`;
    return `M${p(from)} A${r},${r} 0 0 1 ${p(to)}`;
  };
  const arcLen = Math.PI * R * 0.78;
  const Node = ({x, y, t, lit, c}: {x: number; y: number; t: string; lit: number; c: string}) => (
    <g>
      <rect x={x - 125 + 5} y={y - 44 + 10} width={250} height={88} rx={20} fill="#000" opacity={0.35} />
      <rect x={x - 125} y={y - 44} width={250} height={88} rx={20} fill={mix('#232833', dk(c, 0.55), lit)} stroke={mix(C.line, c, 0.4 + 0.6 * lit)} strokeWidth={3} />
      <Tx x={x} y={y + 11} s={32} c={C.text} w={700}>{t}</Tx>
    </g>
  );
  const annY = 560;
  const ann = S.ease('say', 14);
  const g = leanGeom(80, annY, 26);
  return (<>
    <H at="why">Only the search could say</H>
    <LnL x={80} y={250} t={HPLUS_CALL} s={26} bg />
    {S.on('itself') ? <Cap x={96} y={322} o={S.ease('itself', 12)}>its type: <span style={{fontFamily: MONO, color: C.slate}}>?</span></Cap> : null}
    {/* the instance that would say Pos */}
    {S.on('inst') ? <Svg style={{opacity: S.ease('inst', 12)}}>
      {['HPlus', 'Pos', 'Nat', 'Pos'].map((t, i) => {
        const x = 96 + [0, 150, 270, 390][i], w = [140, 110, 110, 110][i];
        const lit = i === 3 ? 0.45 : 1;
        return <g key={i} opacity={lit}>
          <rect x={x} y={392} width={w} height={60} rx={10} fill={i === 3 ? rgba(WARM, 0.12) : '#1c2028'} stroke={i === 0 ? C.line : i === 3 ? WARM : tyCol(t)} strokeWidth={2.5} strokeDasharray={i === 3 ? '8 6' : undefined} />
          <Tx x={x + w / 2} y={432} s={28} m c={i === 0 ? C.teal : i === 3 ? WARM : tyCol(t)}>{t}</Tx>
        </g>;
      })}
      <Tx x={622} y={432} s={26} a="start" c={C.dim} w={600}>would say: a Pos</Tx>
    </Svg> : null}
    {/* the loop */}
    <Svg>
      {a1 > 0 ? <g>
        <path d={arc(Math.PI * 1.11, Math.PI * 1.89, R)} fill="none" stroke={C.slate} strokeWidth={5} strokeDasharray={`${arcLen} ${arcLen}`} strokeDashoffset={arcLen * (1 - a1)} strokeLinecap="round" />
        {a1 > 0.9 ? <polygon points="0,0 -22,-11 -22,11" fill={C.slate} transform={`translate(${OX + Math.cos(Math.PI * 1.89) * R},${OY + Math.sin(Math.PI * 1.89) * R}) rotate(${(Math.PI * 1.89 + Math.PI / 2) * 180 / Math.PI})`} /> : null}
        <Tx x={OX} y={OY - R - 24} s={26} c={C.dim} o={a1}>needs</Tx>
      </g> : null}
      {a2 > 0 ? <g opacity={1 - open * 0.75}>
        <path d={arc(Math.PI * 0.11, Math.PI * 0.89, R)} fill="none" stroke={C.slate} strokeWidth={5} strokeDasharray={open > 0 ? '10 10' : `${arcLen} ${arcLen}`} strokeDashoffset={open > 0 ? 0 : arcLen * (1 - a2)} strokeLinecap="round" />
        {a2 > 0.9 ? <polygon points="0,0 -22,-11 -22,11" fill={C.slate} transform={`translate(${OX + Math.cos(Math.PI * 0.89) * R},${OY + Math.sin(Math.PI * 0.89) * R}) rotate(${(Math.PI * 0.89 + Math.PI / 2) * 180 / Math.PI})`} /> : null}
        <Tx x={OX} y={OY + R + 44} s={26} c={C.dim} o={a2}>needs</Tx>
      </g> : null}
      {dot ? <circle cx={dot.x} cy={dot.y} r={12} fill={C.gold} stroke="#fff3d6" strokeWidth={3} /> : null}
      <Node x={NL.x} y={NL.y} t="the search" lit={a1} c={C.blue} />
      <Node x={NR.x} y={NR.y} t="result type" lit={a2 + open} c={S.on('say') ? TPOS : C.slate} />
      {/* the annotation cuts in from outside */}
      {S.on('say') ? (() => {
        const p = S.ease('say', 18, 6);
        const x1 = OX - 250, y1 = OY + R + 110, x2 = NR.x - 70, y2 = NR.y + 48;
        const xe = lerp(x1, x2, p), ye = lerp(y1, y2, p);
        const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        return <g>
          <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={TPOS} strokeWidth={6} strokeLinecap="round" />
          {p > 0.9 ? <polygon points="0,0 -26,-13 -26,13" fill={TPOS} transform={`translate(${x2},${y2}) rotate(${ang})`} /> : null}
          <Tx x={x1 - 20} y={y1 + 46} s={30} m c={TPOS} o={p}>: Pos</Tx>
        </g>;
      })() : null}
    </Svg>
    {/* the annotated line */}
    {S.on('say') ? <LnL x={80} y={annY} t={HPLUS_ANNOT} s={26} bg o={ann} /> : null}
    {S.on('say') ? <Svg><rect x={g.col(38) + 20 - 4} y={annY + 8} width={cw(26) * 6 + 8} height={40} rx={8} fill="none" stroke={TPOS} strokeWidth={3} opacity={S.ease('say', 10, 8)} /></Svg> : null}
    <Info x={80} y={annY + 80} w={200} lines={[OUT_8]} at="eight" />
    {/* a nuisance: the annotation, again and again */}
    {S.on('nuisance') ? <>
      {['(HPlus.hPlus p n : Pos)', '(HPlus.hPlus (2 : Pos) k : Pos)', '(HPlus.hPlus start (5 : Nat) : Pos)'].map((t, i) => (
        <LnL key={i} x={330} y={annY + 90 + i * 62} t={t} s={26} c={C.slate} o={S.ease('nuisance', 12, i * 8) * 0.8} />
      ))}
      <Illus x={330} y={annY + 290} t="sketch" o={S.ease('nuisance', 12)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 An output parameter: the output wheel
type TNode = {name: string; faint?: boolean; children?: TNode[]};
const WHEEL: TNode = {name: 'HPlus', children: [
  {name: 'Nat', children: [{name: 'Pos', children: [{name: 'Pos'}]}, {name: 'Nat', faint: true, children: [{name: 'Nat', faint: true}]}]},
  {name: 'Pos', children: [{name: 'Nat', children: [{name: 'Pos'}]}]},
  {name: 'Int', faint: true, children: [{name: 'Int', faint: true, children: [{name: 'Int', faint: true}]}]},
  {name: 'Float', faint: true, children: [{name: 'Float', faint: true, children: [{name: 'Float', faint: true}]}]},
]};
const WX = 480, WY = 615, RR = [0, 128, 250, 345];
const useWheel = () => useMemo(() => {
  const root = d3.hierarchy(WHEEL);
  d3.cluster().size([2 * Math.PI, 1]).separation(() => 1)(root);
  const nodes = root.descendants();
  // turn the wheel so the lit leaf (Pos, Nat → Pos) points east, towards the code
  const target = nodes.find((n: any) => n.depth === 3 && n.parent.data.name === 'Nat' && n.parent.parent.data.name === 'Pos');
  const rot = Math.PI / 2 - target.x;
  nodes.forEach((n: any) => { n.a = n.x + rot; n.r = RR[n.depth]; n.px = WX + Math.sin(n.a) * n.r; n.py = WY - Math.cos(n.a) * n.r; n.faint = !!n.data.faint; });
  const link = d3.linkRadial().angle((d: any) => d.a).radius((d: any) => d.r);
  const links = root.links().map((l: any) => ({s: l.source, t: l.target, d: link(l), faint: l.target.faint}));
  const path = [target.parent.parent, target.parent, target];
  return {nodes, links, path, target};
}, []);

export const S0203: React.FC = () => {
  const S = useS();
  const {nodes, links, path, target} = useWheel();
  const grow = S.ease('most', 30);
  const inputs = S.ease('used', 16);
  const outs = S.ease('out', 20);
  const lit = S.lin('think', 36);
  const fly = smooth(S.lin('how', 22));
  const CD = {x: 942, y: 236, s: 24};
  const gC = leanGeom(CD.x, CD.y, CD.s);
  const CALL = {x: 942, y: 470, s: 26};
  const CHK = {x: 942, y: 640, s: 26};
  const REP = {x: 942, y: 712};
  // where the reply's "Pos" sits: Info pads 0.7 s, title above
  const repPos = {x: REP.x + 2 + 26 * 0.7 + 18 * 26 * 0.6, y: REP.y + 2 + 26 * 0.4 + Math.max(22, 26 * 0.72) * 1.25 + 26 * 0.2};
  const leafCol = (n: any) => mix(C.teal, WARM, outs);
  const onPath = (n: any) => path.includes(n);
  const pathP = (n: any) => cl01(lit * 3 - (n.depth - 1));
  return (<>
    <H at="better">An output parameter</H>
    <Svg>
      {/* the rings: two of inputs, one of outputs */}
      {[1, 2, 3].map(d => {
        const isOut = d === 3;
        const c = isOut ? mix(C.line, WARM, outs) : mix(C.line, C.teal, inputs);
        return <circle key={d} cx={WX} cy={WY} r={RR[d]} fill="none" stroke={c} strokeWidth={2} strokeDasharray="6 10" opacity={grow * 0.9} />;
      })}
      {links.map((l: any, i: number) => {
        const p = cl01(grow * 3 - (l.t.depth - 1));
        const len = 400;
        const lp = onPath(l.t) ? pathP(l.t) : 0;
        return <g key={i} transform={`translate(${WX},${WY})`}>
          <path d={l.d} fill="none" stroke={l.faint ? C.line : C.slate} strokeWidth={l.faint ? 3 : 4} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} opacity={l.faint ? 0.7 : 1} />
          {lp > 0 ? <path d={l.d} fill="none" stroke={C.gold} strokeWidth={7} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - lp)} strokeLinecap="round" /> : null}
        </g>;
      })}
      {nodes.map((n: any, i: number) => {
        if (n.depth === 0) return <g key={i} opacity={grow}>
          <circle cx={WX} cy={WY} r={50} fill="#262b35" stroke={C.violet} strokeWidth={3} />
          <Tx x={WX} y={WY + 9} s={26} m c={C.teal}>HPlus</Tx>
        </g>;
        const p = cl01(grow * 3 - (n.depth - 1));
        if (p <= 0) return null;
        const isLeaf = n.depth === 3;
        const base = isLeaf ? leafCol(n) : mix(C.slate, C.teal, inputs);
        const c = n.faint ? mix(C.line, base, 0.55) : base;
        const hot = onPath(n) ? pathP(n) : 0;
        const w = n.data.name.length * 15.6 + 26;
        // leaves: the label sits outside the ring
        const lx = isLeaf ? WX + Math.sin(n.a) * (n.r + 18 + w / 2) : n.px, ly = isLeaf ? WY - Math.cos(n.a) * (n.r + 30) : n.py;
        const gone = isLeaf && n === target ? fly : 0;
        return <g key={i} opacity={p * (n.faint ? 0.75 : 1)}>
          <circle cx={n.px} cy={n.py} r={isLeaf ? 9 : 6} fill={hot > 0.5 ? C.gold : c} />
          <rect x={lx - w / 2} y={ly - 21} width={w} height={42} rx={10} fill={hot > 0.5 ? '#3a3220' : '#1b1f27'} stroke={hot > 0.5 ? C.gold : c} strokeWidth={2.5} opacity={1 - gone * 0.4} />
          <Tx x={lx} y={ly + 9} s={26} m c={hot > 0.5 ? C.gold : c} o={1 - gone * 0.5}>{n.data.name}</Tx>
        </g>;
      })}
      {/* the leaf's label flies into the reply */}
      {S.on('how') && fly < 1 ? (() => {
        const w = 3 * 15.6 + 26;
        const sx = WX + Math.sin(target.a) * (target.r + 18 + w / 2), sy = WY - Math.cos(target.a) * (target.r + 30) + 9;
        return <Tx x={lerp(sx, repPos.x + 26 * 0.9, fly)} y={lerp(sy, repPos.y + 26 * 1.05, fly) - Math.sin(fly * Math.PI) * 80} s={26} m c={C.gold}>Pos</Tx>;
      })() : null}
    </Svg>
    {inputs > 0 ? <Cap x={942} y={828} c={C.teal} o={inputs}>inner rings, inputs: used to choose an instance</Cap> : null}
    {outs > 0 ? <Cap x={942} y={866} c={WARM} o={outs}>outer ring, output: the instance decides it</Cap> : null}
    <Illus x={80} y={960} t="for example: the faint pairs" o={grow} />
    {/* code */}
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={cardW(HPLUS_OUT_CLASS.split('\n'), CD.s)} lines={HPLUS_OUT_CLASS.split('\n')} at="better"
      marks={[{at: 'out', line: 1, a: 39, b: 47, c: WARM}]} />
    {S.on('ofnat') ? <div style={{position: 'absolute', left: CD.x, top: 372, opacity: S.ease('ofnat', 12) * (1 - 0.7 * S.ease('out', 12))}}>
      <LnL x={0} y={0} t="OfNat Pos 7" s={30} />
      <div style={{position: 'absolute', left: 6 * 18, top: 42, width: 3 * 18, height: 4, background: C.teal}} />
      <div style={{position: 'absolute', left: 10 * 18, top: 42, width: 18, height: 4, background: C.teal}} />
      <Cap x={260} y={2} c={C.teal}>both are inputs</Cap>
    </div> : null}
    <LeanCard x={CALL.x} y={CALL.y} s={CALL.s} w={cardW([HPLUS_OUT_CALL], CALL.s)} lines={[HPLUS_OUT_CALL]} at="eight" />
    <Info x={CALL.x + cardW([HPLUS_OUT_CALL], CALL.s) + 30} y={CALL.y - 8} w={200} s={26} lines={[OUT_8]} at="eight" d={8} />
    <LeanCard x={CHK.x} y={CHK.y} s={CHK.s} w={cardW([HPLUS_OUT_CHECK], CHK.s)} lines={[HPLUS_OUT_CHECK]} at="think" />
    {S.on('think') ? <Info x={REP.x} y={REP.y} w={cardW([HPLUS_OUT_CHECK], 26)} s={26} lines={[{t: fly >= 1 ? HPLUS_OUT_REPLY : 'HPlus.hPlus 3 5 :'}]} at="think" d={6} /> : null}
    {S.on('decide') ? <Cap x={CD.x} y={926} c={C.text} s={30} o={S.ease('decide', 14)}>an instance: <span style={{color: C.teal}}>inputs</span> → <span style={{color: WARM}}>outputs</span>, like a function</Cap> : null}
  </>);
};
