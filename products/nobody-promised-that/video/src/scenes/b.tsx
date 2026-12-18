// The idea (S0201 to S0204).
import React from 'react';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS} from '../kit';
import {Illus} from '../fx';
import {M} from '../palette';
import {facets} from '../rock';
import {Bolt, CAMPS, Chalk, Cross, P2, Pane, Rope, Strip, Tab, Tag5, Tick, Tx, clamp01, crv, curve, ez, io, lerp, lin, mix, pulse, since, steps} from '../motifs';

// ================================================================ S0201 Everything the contract allows
const blob = (cx: number, cy: number, r: number[], sx = 1.35): P2[] => r.map((v, i) => { const a = i / r.length * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * v * sx, cy + Math.sin(a) * v]; });
const ring = (p: P2[]) => { const c = curve([p[p.length - 2], p[p.length - 1], ...p, p[0], p[1]]); const q = c.pts.slice(48, 48 + 24 * p.length + 1); return 'M' + q.map(v => v.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z'; };
export const S0201: React.FC = () => {
  const S = useS();
  const X = 620, Y = 640;
  const paint = blob(X, Y, [300, 285, 310, 290, 300, 315, 290, 280, 305, 295, 285, 310]);
  const b = steps(S, 1, [['all', 0], ['out', 1]], 20);
  const inner = [225, 205, 235, 215, 200, 225, 240, 215, 210, 230, 205, 220], out = [225, 235, 440, 455, 300, 225, 240, 215, 210, 230, 205, 220];
  const loop = blob(X, Y, inner.map((v, i) => lerp(v, out[i], b)));
  const dots = Array.from({length: 46}, (_, i) => { const a = rnd('a' + i) * Math.PI * 2, r = Math.sqrt(rnd('r' + i)) * 180; return [X + Math.cos(a) * r * 1.35, Y + Math.sin(a) * r] as P2; });
  const far: P2[] = [[1125, 590], [1090, 660], [1155, 680], [1050, 715]];
  const bad = S.on('out') ? ez(S, 'out', 14, 10) : 0, code = io(S, 'code', 26, 6);
  return <>
    <H>Everything the contract allows</H>
    <Svg>
      <path d={ring(paint)} fill={rgba('#6fa7a0', 0.5)} stroke={rgba('#a8d6cf', 0.8)} strokeWidth={5} opacity={ez(S, 'acc', 20)} />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${X - 330 + rnd('bx' + i) * 600} ${Y - 200 + rnd('by' + i) * 390} q 40 -10 ${70 + 60 * rnd('bl' + i)} 4`} stroke="#bfe3dd" strokeWidth={4} fill="none" opacity={0.2 * ez(S, 'acc', 20)} strokeLinecap="round" />)}
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={M.chalk} stroke={M.granite} strokeWidth={2} opacity={lin(S, 'loop', 10, 10 + i * 0.5)} />)}
      {far.map(([x, y], i) => { const q = lin(S, 'loop', 10, 20) * b; return <circle key={i} cx={x} cy={y} r={11} fill={S.on('out') ? C.red : M.chalk} stroke={M.granite} strokeWidth={2} opacity={q} />; })}
      {S.on('loop') ? <g><path d={ring(loop)} fill={rgba(M.rope, 0.1)} /><g strokeDasharray={undefined}><Rope d={ring(loop)} w={17} o={lin(S, 'loop', 14)} /></g><circle cx={loop[7][0]} cy={loop[7][1]} r={17} fill={M.ropeLo} stroke={M.rope} strokeWidth={6} /></g> : null}
      {bad > 0 ? <g transform={`translate(1125,590) scale(${bad})`}><path d="M 0 0 V -150" stroke={M.steel} strokeWidth={7} strokeLinecap="round" /><path d="M 3 -148 L 96 -120 L 3 -88 Z" fill={C.red} /></g> : null}
      <Tick x={X} y={Y - 360} s={64} p={S.on('out') ? 0 : ez(S, 'all', 14, 16)} />
    </Svg>
    {S.on('loop') ? <Pane x={100} y={930} at="loop" s={30}><b style={{color: M.rope}}>loop of rope</b>: what the contract allows</Pane> : null}
    {S.on('acc') ? <Pane x={690} y={930} at="acc" s={30}><b style={{color: '#8fd0c6'}}>paint</b>: what the requirement accepts</Pane> : null}
    <Pane x={1280} y={300} w={560} at="acc" d={20} s={40} center c={C.gold}><span style={{fontFamily: MONO, fontSize: 34, whiteSpace: 'nowrap'}}>contract ⇒ requirement?</span></Pane>
    <Pane x={1300} y={404} w={520} at="all" d={18} s={34} center c={C.green} o={S.on('out') ? 0 : 1}>all inside: covered</Pane>
    <Pane x={1270} y={404} w={580} at="out" d={10} s={33} center c={C.red}>refused, and the balance changed</Pane>
    {S.on('not') ? <div style={{position: 'absolute', left: 1300, top: 760, width: 520, height: 120, transform: `translateX(${code * 190}px)`, opacity: ez(S, 'not', 14) * (1 - 0.72 * code)}}><div style={{border: `3px dashed ${M.pale}`, borderRadius: 14, background: rgba(C.bg, 0.8), width: 300, margin: '0 auto', padding: '22px 0', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 38, color: C.text}}>the code</div></div> : null}
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0202 Three jobs, three tools
const ChalkStick: React.FC = () => <g><rect x={-17} y={-10} width={34} height={150} rx={9} fill={M.chalk} stroke="#a7a294" strokeWidth={3} /><rect x={-17} y={30} width={34} height={60} fill="#6d93b8" /><path d="M -15 140 L -6 158 L 8 158 L 15 140" fill="#dcd7c8" /></g>;
const Stamp: React.FC = () => <g><path d="M -26 0 Q -32 -34 0 -38 Q 32 -34 26 0 Q 16 30 18 64 H -18 Q -16 30 -26 0 Z" fill={M.wood} stroke={M.woodLo} strokeWidth={4} transform="translate(0,28)" /><rect x={-44} y={90} width={88} height={26} rx={6} fill={M.brass} stroke={M.brassLo} strokeWidth={4} /><rect x={-38} y={116} width={76} height={16} rx={3} fill={M.brassLo} /></g>;
const Wrench: React.FC<{load?: number}> = ({load = 0}) => <g><rect x={-15} y={-10} width={30} height={170} rx={12} fill={M.steelLo} stroke={M.steelDk} strokeWidth={4} /><rect x={-19} y={-14} width={38} height={62} rx={12} fill={M.strap} stroke={M.strapLo} strokeWidth={4} /><circle cx={0} cy={182} r={30} fill={M.steel} stroke={M.steelDk} strokeWidth={5} /><circle cx={0} cy={182} r={14} fill="#1b1e24" /><g transform="translate(0,98)"><circle r={25} fill="#15171c" stroke={M.steel} strokeWidth={4} /><line x1={0} y1={0} x2={Math.sin(-2.2 + 4 * load) * 17} y2={-Math.cos(-2.2 + 4 * load) * 17} stroke={load > 0.98 ? C.green : M.rope} strokeWidth={5} strokeLinecap="round" /></g></g>;
export const Seal: React.FC<{x: number; y: number; s?: number; p?: number; t?: string; o?: number}> = ({x, y, s = 1, p = 1, t, o = 1}) => p <= 0 || o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s * lerp(1.4, 1, p)})`} opacity={Math.min(1, p * 2) * o}>
  <polygon points={Array.from({length: 32}, (_, i) => { const a = i / 32 * Math.PI * 2, r = i % 2 ? 50 : 57; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ')} fill={M.brass} stroke={M.brassLo} strokeWidth={3.5} /><circle r={40} fill={mix(M.brass, '#ffffff', 0.14)} stroke={M.brassLo} strokeWidth={3} />{t ? <text y={9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={M.ink}>{t}</text> : <path d="M -17 1 l 12 13 l 23 -27" fill="none" stroke={M.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
</g>;
export const S0202: React.FC = () => {
  const S = useS();
  const HX = [500, 960, 1420], hy = 320, P: P2[] = [[760, 640], [1222, 560], [1316, 560]];
  const job = (i: number, a: string, b: string): {p: P2; r: number; u: number} => {
    const go = io(S, a, 22, 4), back = b ? io(S, b, 22, -14) : 0, u = go * (1 - back);
    return {p: [lerp(HX[i], P[i][0], u), lerp(hy + 20, P[i][1], u)], r: 0, u};
  };
  const c = job(0, 'm', 'p'), st = job(1, 'p', 'v'), w = job(2, 'v', 'each');
  const write = S.on('m') ? clamp01(since(S, 'm', 26) / 70) : 0, press = S.on('p') ? clamp01(since(S, 'p', 26) / 12) : 0, load = S.on('v') ? clamp01(since(S, 'v', 34) / 60) : 0;
  const names: [string, string, string, string][] = [['a language model', 'drafts', 'm', '#8fb7d6'], ['a person', 'approves', 'p', M.brassHi], ['Verus', 'proves', 'v', C.green]];
  return <>
    <H>Three jobs, three tools</H>
    <Svg>
      <rect x={300} y={hy - 50} width={1320} height={30} rx={8} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><path d={`M 330 ${hy - 39} H 1590`} stroke={M.woodHi} strokeWidth={4} opacity={0.7} />
      {HX.map((x, i) => <g key={i}><path d={`M ${x} ${hy - 22} v 26 a 10 10 0 0 0 20 0`} fill="none" stroke={M.steel} strokeWidth={7} strokeLinecap="round" /></g>)}
      {/* the small slate they all work on */}
      <g opacity={ez(S, 'three', 16)}><rect x={560} y={726} width={810} height={200} rx={14} fill="#000" opacity={0.35} transform="translate(8,12)" /><rect x={560} y={726} width={810} height={200} rx={14} fill="#2c3139" stroke={M.pale} strokeWidth={5} />
        <g clipPath={undefined}><text x={598} y={812} fontFamily={MONO} fontWeight={700} fontSize={35} fill={M.chalk}>{'balance@post == balance@pre'.slice(0, Math.round(27 * write))}</text></g>
        <Bolt x={1316} y={776} s={0.95} drive={load > 0 ? 0.35 + 0.65 * load : S.on('v', 20) ? 0.3 : 0} />
        <Seal x={1222} y={862} s={0.98} p={press} /></g>
      <g transform={`translate(${c.u > 0.98 ? 590 + write * 570 : c.p[0]},${c.u > 0.98 ? 654 - 40 + Math.sin(S.f * 1.1) * 5 : c.p[1]}) rotate(${c.u * 20})`}><ChalkStick /></g>
      <g transform={`translate(${st.p[0]},${st.p[1] + (st.u > 0.98 ? 170 * press * (1 - clamp01(since(S, 'p', 42) / 12)) : 0)})`}><Stamp /></g>
      <g transform={`translate(${lerp(HX[2], 1316, w.u)},${lerp(hy + 20, 776, w.u)}) rotate(${w.u * lerp(120, 205, load)}) translate(0,${-182 * w.u})`}><Wrench load={w.u > 0.1 ? load : 0} /></g>
      {S.on('v', 94) && !S.on('each') ? <g opacity={1 - clamp01(since(S, 'v', 94) / 20)} stroke={C.green} strokeWidth={6} strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return <line key={i} x1={1316 + Math.cos(a) * 62} y1={776 + Math.sin(a) * 62} x2={1316 + Math.cos(a) * 88} y2={776 + Math.sin(a) * 88} />; })}</g> : null}
    </Svg>
    {names.map(([n, v, k, col], i) => S.on(k) ? <div key={i} style={{position: 'absolute', left: HX[i] - 200 + (i - 1) * 130, top: 618, width: 400, textAlign: 'center', opacity: ez(S, k, 14) * 1, fontFamily: FONT}}><span style={{background: rgba('#15171c', 0.94), border: `2.5px solid ${col}`, borderRadius: 12, padding: '10px 20px', fontSize: 33, fontWeight: 700, whiteSpace: 'nowrap', color: C.text}}>{n} <b style={{color: col}}>{v}</b></span></div> : null)}
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0203 The rule
const SCR = ['post == pre', 'a > b', 'b >= 0 ?', 'Refused ==> …', 'open && a <= b', 'pre - a', 'b == 0', 'a >= b', 'post > 0', 'Paid ==> b', '!open', 'b + a', 'post <= pre', 'a != b', 'always', 'old(b)', 'b < a', 'ok ?', 'closed ==> 0', 'x == x', 'post == 0', 'a == b', 'Paid || …', 'b - a >= 0', 'pre == pre', 'open ==> b'];
export const S0203: React.FC = () => {
  const S = useS();
  const keep: {x: number; y: number; t: string}[] = [{x: 560, y: 640, t: 'post == pre'}, {x: 1380, y: 720, t: 'a > b'}];
  const spots = Array.from({length: 48}, (_, i) => { const c = i % 8, r = Math.floor(i / 8); return {x: 150 + c * 226 + (rnd('sx' + i) - 0.5) * 90, y: 425 + r * 108 + (rnd('sy' + i) - 0.5) * 50, t: SCR[i % SCR.length], a: (rnd('sr' + i) - 0.5) * 24, s: 30 + rnd('ss' + i) * 16}; }).filter(p => p.y < 1015 && keep.every(k => Math.abs(p.x + 60 - k.x) > 250 || Math.abs(p.y - k.y) > 90));
  const rain = S.on('rain') ? lin(S, 'rain', 14) * (1 - 0.75 * lin(S, 'cost', 40, 30)) : 0, T = since(S, 'rain');
  return <>
    <H>The rule</H>
    <Svg>
      {spots.map((p, i) => { const wash = S.on('rain') ? clamp01((T - 10 - 50 * rnd('w' + i)) / 70) : 0, vis = lin(S, 't0', 6, 4 + i * 1.1) * (1 - 0.35 * lin(S, 'a', 12)); return wash >= 1 ? <g key={i} opacity={0.13}>{[0, 1, 2].map(k => <path key={k} d={`M ${p.x + 20 + k * 44} ${p.y} v ${70 + 90 * rnd('v' + i + k)}`} stroke={M.chalk} strokeWidth={9} strokeLinecap="round" />)}</g> : <g key={i} transform={`translate(${p.x},${p.y}) rotate(${p.a * (1 - wash)})`} opacity={vis * (1 - wash * 0.9)}><text fontFamily={MONO} fontWeight={700} fontSize={p.s} fill={M.chalk} transform={`scale(1,${1 + wash * 1.6})`}>{p.t}</text>{wash > 0 ? [0, 1, 2].map(k => <path key={k} d={`M ${20 + k * 44} 4 v ${wash * (110 + 80 * rnd('v' + i + k))}`} stroke={M.chalk} strokeWidth={8} strokeLinecap="round" opacity={0.5 * (1 - wash * 0.5)} />) : null}</g>; })}
      {keep.map((k, i) => { const u = ez(S, i ? 'b' : 'a', 18, 4); return <g key={i}>{u > 0 ? <rect x={k.x - 215} y={k.y - 74} width={430} height={148} rx={16} fill={rgba('#15171c', 0.7 * u)} stroke={i ? M.steel : M.brass} strokeWidth={4} opacity={u} /> : null}<text x={k.x - (i ? 30 : 170)} y={k.y + 14} fontFamily={MONO} fontWeight={800} fontSize={42} fill={M.chalk} opacity={lin(S, 't0', 8)}>{k.t}</text>{i ? <Bolt x={k.x - 130} y={k.y - 10} s={1.5} drive={lin(S, 'b', 20, 8)} /> : <Seal x={k.x + 168} y={k.y} s={0.95} p={lin(S, 'a', 10, 10)} />}</g>; })}
      {rain > 0 ? <g stroke="#a9c4da" strokeWidth={3.5} strokeLinecap="round" opacity={0.5 * rain}>{Array.from({length: 170}, (_, i) => { const x = rnd('rx' + i) * 2000 - 40, sp = 26 + 16 * rnd('rv' + i), y = ((rnd('ry' + i) * 1300 + S.f * sp) % 1300) - 120; return <line key={i} x1={x} y1={y} x2={x - 7} y2={y + 46} />; })}</g> : null}
    </Svg>
    <Pane x={100} y={222} w={1720} at="rule" s={38} c={C.gold}>Nothing a model writes can lead to <b style={{color: C.green}}>Proved</b>{S.on('a') ? <>, unless <b style={{color: M.brassHi}}>a person approved it</b></> : null}{S.on('b') ? <> or <b style={{color: M.steel}}>Verus checked it</b></> : null}{S.on('b') ? '.' : ''}</Pane>
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0204 The whole way up
const CX6 = [360, 1030, 1700, 2370, 3040, 3710], CY6 = [760, 610, 690, 470, 560, 330];
const RIDGE: P2[] = [[-400, 900], [60, 860], ...CX6.flatMap((x, i) => [[x - 130, CY6[i] + 6], [x + 130, CY6[i] + 6], [x + 330, (CY6[i] + (CY6[i + 1] ?? 420)) / 2 + (i % 2 ? 90 : 110)]] as P2[]), [4300, 560], [4700, 700]];
const PEAKS = facets(-400, 250, 5100, 1400, 260, 'ridge', '#3b4049', 0.18);
export const Tent: React.FC<{x: number; y: number; s?: number; lit?: boolean; p?: number}> = ({x, y, s = 1, lit = true, p = 1}) => p <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={p}>{lit
  ? <g><ellipse cx={0} cy={2} rx={170} ry={30} fill={M.rope} opacity={0.18} /><path d="M -104 0 L 0 -132 L 104 0 Z" fill="#d9772f" stroke="#7c3d12" strokeWidth={5} strokeLinejoin="round" /><path d="M -46 0 L 0 -132 L 46 0 Z" fill="#ffd89a" /><path d="M -22 0 L 0 -132 L 22 0 Z" fill="#fff3d3" /><path d="M -104 0 L -138 10 M 104 0 L 138 10 M 0 -132 V -150" stroke={M.chalk} strokeWidth={4} /></g>
  : <g><path d="M -104 0 L 0 -132 L 104 0 Z M 0 -132 L 0 0" fill={rgba(C.bg, 0.5)} stroke={M.chalk} strokeWidth={6} strokeDasharray="17 13" strokeLinecap="round" strokeLinejoin="round" /></g>}</g>;
export const S0204: React.FC = () => {
  const S = useS();
  const cx = steps(S, 520, [['s2', CX6[1]], ['s3', CX6[2]], ['s4', CX6[3]], ['s5', CX6[4]], ['s6', CX6[5]]], 34), cyy = steps(S, 720, [['s2', 600], ['s3', 620], ['s4', 500], ['s5', 510], ['s6', 430]], 34);
  const z = io(S, 'today', 46), k = lerp(1.05, 0.43, z), X = lerp(cx, 2110, z), Y = lerp(cyy, 620, z), sy = lerp(640, 600, z);
  const d = 'M' + curve(RIDGE).pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
  const names = ['read the sentence', 'turn it into a formula', 'tie its words to the code', 'build a harness', 'let Verus judge', 'write the report'];
  const px = (x: number) => 960 + (x - X) * k, py = (y: number) => sy + (y - Y) * k;
  return <>
    <Svg>
      <rect width={1920} height={1080} fill="#161b25" /><rect width={1920} height={1080} fill="url(#dusk)" /><defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#10141d" /><stop offset="0.65" stopColor="#2b3446" /><stop offset="1" stopColor="#5d5560" /></linearGradient><clipPath id="rg"><path d={`${d} L 4700 1900 L -400 1900 Z`} /></clipPath></defs>
      {Array.from({length: 80}, (_, i) => <circle key={i} cx={rnd('st' + i) * 1920} cy={rnd('su' + i) * 520} r={1.4 + 1.8 * rnd('sv' + i)} fill="#fff" opacity={0.3 + 0.5 * rnd('sw' + i)} />)}
      <path d="M 0 700 L 260 520 L 460 640 L 760 430 L 1010 610 L 1300 450 L 1560 600 L 1920 430 V 1080 H 0 Z" fill="#2b3242" transform={`translate(${-(X - 2110) * 0.06},0)`} />
      <g transform={`translate(${960 - X * k},${sy - Y * k}) scale(${k})`}>
        <g clipPath="url(#rg)">{PEAKS}</g><path d={d} fill="none" stroke={M.rockHi} strokeWidth={9} strokeLinejoin="round" />
        {CX6.map((x, i) => <g key={i}>
          <Tent x={[1, 2].includes(i) ? x - 60 : i === 4 ? x - 60 : x} y={CY6[i] + 4} s={[1, 2, 4].includes(i) ? 0.92 : 1.1} p={lin(S, `s${i + 1}`, 12, 6)} />
          {[1, 2, 4].includes(i) ? <Tent x={x + 118} y={CY6[i] + 8} s={0.72} lit={false} p={lin(S, i === 4 ? 'last' : 'dr', 14)} /> : null}
        </g>)}
      </g>
      {CX6.map((x, i) => S.on(`s${i + 1}`) ? <g key={i}>
        {z < 0.5 ? <Tab x={px(x)} y={py(CY6[i]) - 215} t={`${i + 1}  ${names[i]}`} s={36} o={(1 - z * 2) * lin(S, `s${i + 1}`, 12, 8)} line={M.rope} /> : null}
        {z > 0.5 ? <Tab x={px(x)} y={py(CY6[i]) + 62} t={`${i + 1}  ${CAMPS[i]}`} s={30} o={z * 2 - 1} line={M.rope} /> : null}
      </g> : null)}
    </Svg>
    <H>The whole way up</H>
    {S.on('dr') ? <><Tag5 x={px(CX6[1]) - 110} y={py(CY6[1]) + 108} t="built, not connected" s={25} at="dr" d={8} /><Tag5 x={px(CX6[2]) - 52} y={py(CY6[2]) + 108} at="dr" d={16} /></> : null}
    <Tag5 x={px(CX6[4]) - 52} y={py(CY6[4]) + 108} at="last" d={8} />
    {z > 0.5 ? <Pane x={100} y={930} at="today" d={30} s={31}><b style={{color: M.ropeHi}}>lit</b>: runs today{S.on('dr') ? <>{'    '}<b>chalk outline</b>: the model's drafting</> : null}{S.on('last') ? <>, the search for counterexamples</> : null}</Pane> : null}
    <Illus x={1680} y={56} />
  </>;
};
