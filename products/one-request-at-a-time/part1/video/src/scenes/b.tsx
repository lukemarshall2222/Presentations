/// <reference path="../decl.d.ts" />
// "Two protocols": TCP carries the bytes, HTTP gives them meaning; the address 127.0.0.1:7878.
import React from 'react';
import * as d3 from 'd3';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Lab} from '../motifs';
import {mono, lerp, cl01, smooth, path, PAPER, INK, Tx, Brace, dk, useUid} from '../world';

// ------------------------------------------------------------------ S0101 TCP and HTTP
// The server sits on the left and the client on the right, so the request's bytes travel right to left and
// read left to right as they arrive: G first, at the server's end, and none overtaking another.
const REQ1 = 'GET / HTTP/1.1';
const HEX = [...REQ1].map(ch => ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'));
const CELL = 62, GAP = 10, ROW_W = HEX.length * (CELL + GAP) - GAP;
const SRV = {x: 100, y: 370, w: 300, h: 250}, CLI = {x: 1520, y: 370, w: 300, h: 250};
const TUBE = {x0: SRV.x + SRV.w, x1: CLI.x, y: 450, h: 90};
const ROW_X = (TUBE.x0 + TUBE.x1) / 2 - ROW_W / 2;
const cellX = (i: number) => ROW_X + i * (CELL + GAP);

const Machine: React.FC<{x: number; y: number; w: number; h: number; kind: 'client' | 'server'; lit?: number; label: string; sub?: string; subO?: number}> = ({x, y, w, h, kind, lit = 0, label, sub, subO = 0}) => {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={22} fill={C.panel} stroke={lit > 0 ? C.gold : C.line} strokeOpacity={lit > 0 ? 0.4 + 0.6 * lit : 1} strokeWidth={3} />
      <rect x={x + 3} y={y + 3} width={w - 6} height={h * 0.45} rx={20} fill="#fff" opacity={0.025} />
      {kind === 'server' ? (
        <g>{[0, 1, 2].map(i => <g key={i}>
          <rect x={cx - 74} y={y + 34 + i * 40} width={148} height={32} rx={6} fill="#2c323d" stroke="#454d5c" strokeWidth={2} />
          <circle cx={cx - 54} cy={y + 50 + i * 40} r={5} fill={C.green} opacity={0.85} />
          <rect x={cx - 34} y={y + 47 + i * 40} width={80} height={6} rx={3} fill="#454d5c" />
        </g>)}</g>
      ) : (
        <g>
          <rect x={cx - 84} y={y + 30} width={168} height={110} rx={10} fill="#2c323d" stroke="#454d5c" strokeWidth={3} />
          <rect x={cx - 72} y={y + 42} width={144} height={86} rx={4} fill="#dfe6f2" />
          <rect x={cx - 60} y={y + 54} width={70} height={10} rx={3} fill="#9aa6ba" /><rect x={cx - 60} y={y + 72} width={110} height={7} rx={3} fill="#b9c3d3" /><rect x={cx - 60} y={y + 86} width={96} height={7} rx={3} fill="#b9c3d3" />
          <path d={`M${cx - 20},${y + 140} h40 l10,20 h-60 Z`} fill="#454d5c" />
        </g>
      )}
      <Tx x={cx} y={y + h - 62} s={38} w={800}>{label}</Tx>
      {sub ? <Tx x={cx} y={y + h - 24} s={24} w={600} c={C.gold} o={subO}>{sub}</Tx> : null}
    </g>
  );
};
const Tube: React.FC<{glint: number; o?: number}> = ({glint, o = 1}) => {
  const id = useUid();
  const {x0, x1, y, h} = TUBE;
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id + 'g'} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#bfe6ff" stopOpacity={0.28} /><stop offset="0.18" stopColor="#ffffff" stopOpacity={0.22} />
          <stop offset="0.45" stopColor="#9cc9e6" stopOpacity={0.06} /><stop offset="0.85" stopColor="#5d8aa8" stopOpacity={0.12} /><stop offset="1" stopColor="#bfe6ff" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={id + 'l'} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="0.5" stopColor="#fff" stopOpacity={0.35} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
        <clipPath id={id + 'c'}><rect x={x0} y={y} width={x1 - x0} height={h} rx={h / 2} /></clipPath>
      </defs>
      <rect x={x0 - 10} y={y} width={x1 - x0 + 20} height={h} rx={h / 2} fill="#0f1a24" opacity={0.55} />
      <rect x={x0 - 10} y={y} width={x1 - x0 + 20} height={h} rx={h / 2} fill={`url(#${id}g)`} stroke="#8fb7d4" strokeOpacity={0.55} strokeWidth={3} />
      <rect x={x0 + 20} y={y + 10} width={x1 - x0 - 40} height={7} rx={3.5} fill="#fff" opacity={0.28} />
      {glint > 0 && glint < 1 ? <g clipPath={`url(#${id}c)`}><rect x={lerp(x0 - 300, x1, glint)} y={y} width={300} height={h} fill={`url(#${id}l)`} /></g> : null}
      {/* collars where the tube meets each box */}
      {[x0 - 4, x1 - 22].map(cx => <rect key={cx} x={cx} y={y - 8} width={26} height={h + 16} rx={6} fill="#5a6372" stroke="#7a8496" strokeWidth={2} />)}
    </g>
  );
};
export const S0101: React.FC = () => {
  const S = useS();
  const show = S.ease('shape', 18);
  const arrO = 1 - S.ease('tcp', 14);
  const reqA = S.ease('client', 22) * arrO, resA = S.ease('server', 22) * arrO;
  // the bytes travel one behind another from the client (right) to their places; the train never reorders
  const T0 = S.at('bytes', -4), SPACING = 7, RUN = 46;
  const cellPos = (i: number) => {
    const p = smooth((S.f - T0 - i * SPACING) / RUN);
    return lerp(CLI.x + 10, cellX(i), p);
  };
  const flip = (i: number) => S.ease('http', 12, 6 + i * 3);
  const dull = S.ease('care', 14) * (1 - S.ease('http', 10));
  const allTick = S.ease('all', 14);
  const glint = S.on('over') ? S.lin('over', 34) : -1;
  const ours = S.ease('raw', 18);
  const br = (k: string, d = 0) => S.ease(k, 16, d);
  return (<>
    <H at="two" color={C.teal} sub={<span style={{opacity: S.ease('agreed', 16)}}>a protocol: an agreed format for a conversation</span>}>Two protocols</H>
    <Svg>
      <g opacity={show} transform={`translate(0,${(1 - show) * 20})`}>
        <Tube glint={glint} />
        {/* the bytes */}
        <g>
          {HEX.map((h, i) => {
            if (S.f < T0 + i * SPACING) return null;
            const x = cellPos(i), y = TUBE.y + (TUBE.h - 56) / 2;
            const fp = flip(i), a = fp * Math.PI, sy = Math.abs(Math.cos(a)), back = fp > 0.5;
            const ch = REQ1[i] === ' ' ? '␣' : REQ1[i];
            return (
              <g key={i} transform={`translate(${x + CELL / 2},${y + 28}) scale(1,${Math.max(0.02, sy)})`}>
                <rect x={-CELL / 2} y={-28} width={CELL} height={56} rx={9} fill={back ? '#fff6e0' : PAPER} stroke={back ? C.gold : '#b8ad94'} strokeWidth={back ? 3 : 2} />
                <text x={0} y={11} textAnchor="middle" fontFamily={mono} fontSize={back ? 34 : 28} fontWeight={700} fill={back ? (REQ1[i] === ' ' ? '#a89878' : INK) : lerp(0, 1, dull) > 0.01 ? dk('#6b6458', 0.0) : '#4a443b'} opacity={back ? 1 : 1 - 0.45 * dull}>{back ? ch : h}</text>
              </g>
            );
          })}
        </g>
      </g>
      <Machine {...SRV} kind="server" label="server" lit={ours} sub="ours, by hand" subO={ours} />
      <Machine {...CLI} kind="client" label="client" />
      {/* request above the tube (client to server), response below (server to client) */}
      {reqA > 0 ? <g>
        <path d={`M${CLI.x - 40},${TUBE.y - 46} H${lerp(CLI.x - 40, SRV.x + SRV.w + 52, reqA)}`} stroke={C.blue} strokeWidth={5} strokeLinecap="round" />
        <polygon points="0,0 22,-12 22,12" fill={C.blue} transform={`translate(${SRV.x + SRV.w + 34},${TUBE.y - 46})`} opacity={cl01(reqA * 4 - 3)} />
        <Tx x={(TUBE.x0 + TUBE.x1) / 2} y={TUBE.y - 66} s={30} c={C.blue} o={reqA}>a request</Tx>
      </g> : null}
      {resA > 0 ? <g>
        <path d={`M${SRV.x + SRV.w + 40},${TUBE.y + TUBE.h + 46} H${lerp(SRV.x + SRV.w + 40, CLI.x - 52, resA)}`} stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
        <polygon points="0,0 -22,-12 -22,12" fill={C.teal} transform={`translate(${CLI.x - 34},${TUBE.y + TUBE.h + 46})`} opacity={cl01(resA * 4 - 3)} />
        <Tx x={(TUBE.x0 + TUBE.x1) / 2} y={TUBE.y + TUBE.h + 92} s={30} c={C.teal} o={resA}>a response</Tx>
      </g> : null}
      {/* the three parts of the request line */}
      <Brace x1={cellX(0) + 4} x2={cellX(2) + CELL - 4} y={TUBE.y + TUBE.h + 74} p={br('what')} c={C.violet} label="method" s={28} />
      <Brace x1={cellX(4) + 4} x2={cellX(4) + CELL - 4} y={TUBE.y + TUBE.h + 74} p={br('what', 8)} c={C.gold} label="path" s={28} />
      <Brace x1={cellX(6) + 4} x2={cellX(13) + CELL - 4} y={TUBE.y + TUBE.h + 74} p={br('what', 16)} c={C.teal} label="version" s={28} />
    </Svg>
    {/* the two layers, as lines of text */}
    {S.on('http') ? <div style={{position: 'absolute', left: 400, top: 790, opacity: S.ease('http', 16), display: 'flex', alignItems: 'center', gap: 22}}>
      <span style={{fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.gold, border: `2.5px solid ${rgba(C.gold, 0.7)}`, background: rgba(C.gold, 0.1), borderRadius: 10, padding: '2px 14px', width: 96, textAlign: 'center'}}>HTTP</span>
      <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}>says what they mean</span>
    </div> : null}
    {S.on('tcp') ? <div style={{position: 'absolute', left: 400, top: 866, opacity: S.ease('tcp', 16), display: 'flex', alignItems: 'center', gap: 22}}>
      <span style={{fontFamily: mono, fontSize: 30, fontWeight: 700, color: '#8fc6ea', border: '2.5px solid rgba(143,198,234,.7)', background: 'rgba(143,198,234,.1)', borderRadius: 10, padding: '2px 14px', width: 96, textAlign: 'center'}}>TCP</span>
      <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}>gets the bytes there{S.on('all') ? <span style={{opacity: allTick}}>, all of them, in order <span style={{color: C.green}}>✓</span></span> : null}</span>
    </div> : null}
    {S.on('care') && dull > 0 ? <Lab x={460} w={1000} center y={TUBE.y + TUBE.h + 30} s={28} c={C.dim} o={dull}>just bytes: TCP doesn't read them</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 This computer, door 7878
const ADDR = '127.0.0.1:7878', AS = 72, ACW = AS * 0.6;
const AX = 960 - (ADDR.length * ACW) / 2, AY = 160;
const G = {x: 960, y: 690, r: 285};
const YOU: [number, number] = [10, 46];
const CITIES: [number, number][] = [[-74, 40.7], [-0.1, 51.5], [37.6, 55.8], [31.2, 30], [77, 28.6], [-46.6, -23.5], [18.4, -33.9], [-3.7, 40.4], [28.9, 41], [-9.1, 38.7]];
const ARCS: [number, number][] = [[0, 1], [5, 7], [3, 4], [9, 6], [2, 8], [1, 5]];
const OTHERS = [3, 4];   // other cities that get their own loop on "whichever computer"
const KEYS: [string, string][] = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']];
const PRESS: [number, string][] = [[6, 'R'], [7, 'U'], [6, 'S'], [7, 'T']];
const KW = 132, KH = 104, KG = 18, KX = 800 - (3 * KW + 2 * KG) / 2, KY = 440;

/** A loop that leaves a point on the globe and comes back to it: a teardrop standing on the surface. */
const loopPath = (p: [number, number], c: [number, number], h: number) => {
  const nx = p[0] - c[0], ny = p[1] - c[1], L = Math.hypot(nx, ny) || 1, ux = nx / L, uy = ny / L, tx = -uy, ty = ux;
  const a = [p[0] + ux * h * 1.25 + tx * h * 0.75, p[1] + uy * h * 1.25 + ty * h * 0.75], b = [p[0] + ux * h * 1.25 - tx * h * 0.75, p[1] + uy * h * 1.25 - ty * h * 0.75];
  return {d: `M${p[0]},${p[1]} C${a[0]},${a[1]} ${b[0]},${b[1]} ${p[0]},${p[1]}`, top: [p[0] + ux * h * 0.95, p[1] + uy * h * 0.95] as [number, number]};
};
export const S0102: React.FC = () => {
  const S = useS();
  // the address types in as it is spoken
  const n1 = Math.floor(9 * S.lin('addr', 44, 2)), n2 = S.on('colon') ? 1 + Math.floor(4 * S.lin('colon', 26, 10)) : 0;
  const shown = ADDR.slice(0, n1) + (S.on('colon') ? ADDR.slice(9, 9 + n2) : '');
  const colonHi = S.ease('colon', 8) * (1 - S.ease('colon', 14, 18));
  // the globe turns until "this computer", then eases to a stop
  const T1 = S.at('this', 6), D = 24, V = 0.55;
  const LAM_STOP = -50;
  const L0 = LAM_STOP - V * (T1 + D / 2);
  const u = cl01((S.f - T1) / D);
  const lam = S.f <= T1 ? L0 + V * S.f : L0 + V * T1 + V * D / 2 * (1 - (1 - u) * (1 - u));
  const gk = S.ease('keypad', 22);                       // globe gives way to the keypad
  const pr = d3.geoOrthographic().scale(G.r).translate([G.x, G.y]).rotate([lam, -28]).clipAngle(90);
  const gp = d3.geoPath(pr);
  const arcsO = 1 - S.ease('norm', 24);
  const youP = pr(YOU) as [number, number];
  const loop = loopPath(youP, [G.x, G.y], 130);
  const lp = S.ease('this', 30, -4);
  const others = OTHERS.map(i => ({p: pr(CITIES[i]) as [number, number], k: S.ease('any', 24, 6 + OTHERS.indexOf(i) * 8)}));
  const ipB = S.ease('ip', 16), thisL = S.ease('this', 16, 8), portB = S.ease('port', 16);
  return (<>
    {/* the address, and its two labels */}
    <div style={{position: 'absolute', left: AX, top: AY, fontFamily: mono, fontSize: AS, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.2, color: C.text}}>
      {[...shown].map((ch, i) => <span key={i} style={{color: i === 9 ? (colonHi > 0 ? C.gold : C.text) : i < 9 ? '#f3efe6' : C.gold, textShadow: i === 9 && colonHi > 0 ? `0 0 ${24 * colonHi}px ${rgba(C.gold, colonHi)}` : undefined}}>{ch}</span>)}
    </div>
    <Svg>
      <Brace x1={AX + 4} x2={AX + 9 * ACW - 4} y={AY + 96} p={ipB} c={C.blue} s={28} />
      <Brace x1={AX + 10 * ACW + 4} x2={AX + 14 * ACW - 4} y={AY + 96} p={portB} c={C.gold} s={28} />
    </Svg>
    <Lab x={AX + 4.5 * ACW - 200} w={400} center y={AY + 132} s={30} c={C.blue} o={ipB}>IP address</Lab>
    {S.on('this', 8) ? <Lab x={AX + 4.5 * ACW - 200} w={400} center y={AY + 170} s={30} c={C.text} wt={600} o={thisL}>this computer</Lab> : null}
    <Lab x={AX + 12 * ACW - 200} w={400} center y={AY + 132} s={30} c={C.gold} o={portB}>port</Lab>
    <Lab x={AX + 12 * ACW - 200} w={400} center y={AY + 170} s={30} c={C.text} wt={600} o={S.ease('port', 16, 8)}>a numbered door</Lab>
    {/* the globe */}
    {gk < 1 ? <Svg>
      <g opacity={1 - gk} transform={`translate(${G.x},${G.y}) scale(${1 - 0.25 * gk}) translate(${-G.x},${-G.y})`}>
        <circle cx={G.x} cy={G.y} r={G.r + 40} fill={rgba(C.blue, 0.05)} />
        <defs><radialGradient id="globeShade" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#2a3a56" /><stop offset="0.7" stopColor="#18202f" /><stop offset="1" stopColor="#0f141d" /></radialGradient></defs>
        <path d={gp({type: 'Sphere'})!} fill="url(#globeShade)" stroke={C.blue} strokeWidth={4} />
        <path d={gp(d3.geoGraticule10())!} fill="none" stroke={C.blue} strokeOpacity={0.3} strokeWidth={2} />
        {ARCS.map(([a, b], i) => {
          const t = S.ease(0, 40, 4 + i * 10), it = d3.geoInterpolate(CITIES[a], CITIES[b]);
          if (t <= 0) return null;
          return <path key={i} d={gp({type: 'LineString', coordinates: d3.range(0, 1.0001, 0.02).map((k: number) => it(k * t))} as any) ?? ''} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={0.85 * arcsO} />;
        })}
        {CITIES.map((q, i) => <path key={i} d={gp(d3.geoCircle().center(q).radius(1.6)()) ?? ''} fill={C.red} opacity={0.9} />)}
        {/* every computer has its own loop */}
        {others.map((o, i) => o.k > 0 && gp({type: 'Point', coordinates: CITIES[OTHERS[i]]}) ? (() => { const L = loopPath(o.p, [G.x, G.y], 70); return <path key={i} d={L.d} fill="none" stroke={C.teal} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - o.k} opacity={0.8} />; })() : null)}
        {/* you */}
        <circle cx={youP[0]} cy={youP[1]} r={13} fill={C.teal} stroke="#0d1b1a" strokeWidth={3} />
        {lp > 0 ? <path d={loop.d} fill="none" stroke={C.teal} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lp} /> : null}
        <rect x={youP[0] + 14} y={youP[1] + 18} width={64} height={38} rx={10} fill={C.bg} opacity={0.85} />
        <Tx x={youP[0] + 46} y={youP[1] + 46} s={28} c={C.teal}>you</Tx>
        {lp > 0.6 ? <Tx x={loop.top[0] - 70} y={loop.top[1] + 12} s={36} m c={C.teal} a="end" o={cl01((lp - 0.6) * 3)}>127.0.0.1</Tx> : null}
      </g>
    </Svg> : null}
    {/* the keypad */}
    {gk > 0 ? <KeyPad o={gk} /> : null}
  </>);
};
const KeyPad: React.FC<{o: number}> = ({o}) => {
  const S = useS();
  const t0 = S.at('spells', 2), STEP = 9;
  const press = (k: number) => PRESS.map(([kk], j) => kk === k ? Math.max(0, 1 - Math.abs(S.f - (t0 + j * STEP)) / 6) : 0).reduce((a, b) => Math.max(a, b), 0);
  const lit = (j: number) => S.on('spells', 2 + j * STEP) ? S.ease('spells', 10, 2 + j * STEP) : 0;
  return (<>
    <div style={{position: 'absolute', left: KX - 34, top: KY - 34, width: 3 * KW + 2 * KG + 68, height: 4 * KH + 3 * KG + 68, borderRadius: 34, background: 'linear-gradient(180deg, #2a2f38, #1d2128)', border: '3px solid #3d4452', boxShadow: '0 24px 60px rgba(0,0,0,.5)', opacity: o, transform: `translateY(${(1 - o) * 40}px)`}} />
    {KEYS.map(([d, letters], i) => {
      const col = i % 3, row = Math.floor(i / 3), pz = press(i);
      return (
        <div key={i} style={{position: 'absolute', left: KX + col * (KW + KG), top: KY + row * (KH + KG) + pz * 5 + (1 - o) * 40, width: KW, height: KH, borderRadius: 20, opacity: o,
          background: pz > 0 ? `linear-gradient(180deg, ${rgba(C.gold, 0.45)}, ${rgba(C.gold, 0.25)})` : 'linear-gradient(180deg, #3a414e, #2d333d)', boxShadow: `0 ${8 - pz * 6}px 0 #171a20`, border: '2px solid #4a5262',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 700, color: C.text, lineHeight: 1}}>{d}</div>
          <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 800, letterSpacing: 3, color: C.dim, marginTop: 4, height: 24}}>
            {[...letters].map((L, k) => { const on = PRESS.some(([kk, LL], j) => kk === i && LL === L && lit(j) > 0); const v = on ? Math.max(...PRESS.map(([kk, LL], j) => kk === i && LL === L ? lit(j) : 0)) : 0; return <span key={k} style={{color: v > 0 ? C.gold : C.dim, textShadow: v > 0 ? `0 0 10px ${rgba(C.gold, v)}` : undefined}}>{L}</span>; })}
          </div>
        </div>
      );
    })}
    {/* the digits and the word they spell */}
    {PRESS.map(([k, L], j) => {
      const v = lit(j);
      if (v <= 0) return null;
      return <React.Fragment key={j}>
        <div style={{position: 'absolute', left: 1140 + j * 110, top: 500, width: 96, textAlign: 'center', fontFamily: mono, fontSize: 64, fontWeight: 700, color: C.text, opacity: v}}>{KEYS[k][0]}</div>
        <div style={{position: 'absolute', left: 1140 + j * 110, top: 610 - (1 - v) * 30, width: 96, textAlign: 'center', fontFamily: FONT, fontSize: 110, fontWeight: 800, color: C.gold, opacity: v, textShadow: `0 0 30px ${rgba(C.gold, 0.35)}`}}>{L}</div>
      </React.Fragment>;
    })}
  </>);
};
