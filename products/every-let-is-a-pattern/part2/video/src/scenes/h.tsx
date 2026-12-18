// "The at sign" and "Close".
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage, paintRust} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Template, tplGeom, sockAt, Tile, tileW, seat, PLATE_H, type Part} from '../template';
import {Book, Ball as CricketBall, CodeLines, INK, LEATHER, WOOD_L, cl01, lerp, smooth, mix, mono, typed} from '../world';
import {Table} from './a';
import {AT_LET, AT_MATCH, AT_OUT, AT_THREE_OUT, E0425, CLOSE_ARM, CLOSE_OUT, MSG_LET, SHORT_LET, ENUM_MOVE_ARM, TUPLE_IGNORE, FOO, REST_STRUCT, UNDER_VAR, GUARD} from '../code';

// ------------------------------------------------------------------ S0501 Test it and keep it
const AL = AT_MATCH.split('\n');
const AT_VAL = AT_LET.slice(AT_LET.indexOf('Message'), -1);      // Message::Hello { id: 5 }
const SK: Part[] = [{name: 'id'}];
const SS = 1.5, LY = 700, SX = 250, SY = LY - 74 * SS;          // the socket; the line everything runs along
const GX0 = 760, GX1 = 1040, GT = 540, GB = 860;                  // the gate's posts and its top and bottom
const VX = 1150, VS = 42;
export const S0501: React.FC = () => {
  const S = useS();
  const g = tplGeom(SK);
  const [scx, scy] = sockAt(g, SX, SY, SS, 0);
  const pre = AT_VAL.slice(0, AT_VAL.indexOf('5')), post = AT_VAL.slice(AT_VAL.indexOf('5') + 1);
  const valX5 = VX + pre.length * VS * 0.6 + 40;
  // the 5: out of the message, through the gate, then on into id
  const f1 = S.at('checked', 4), f2 = S.at('bound', 2);
  // up out of its slot, over the words, down beside the gate, then in at the height of the 5
  const gx = (GX0 + GX1) / 2, UP = LY - 100, NEAR = GX1 + 70;
  const k1 = smooth(cl01((S.f - f1) / 8)), k2 = smooth(cl01((S.f - f1 - 8) / 14)), k3 = smooth(cl01((S.f - f1 - 22) / 8)), k4 = smooth(cl01((S.f - f1 - 30) / 12));
  const st = seat(S.f, f2, [gx, LY], [scx, scy], 22, SS);
  const moving = S.f >= f2;
  const tx = moving ? st.x : lerp(lerp(valX5, NEAR, k2), gx, k4), ty = moving ? st.y : lerp(lerp(LY, UP, k1), LY, k3);
  const passed = S.f >= f1 && tx < GX1 + 30;
  const gateLit = passed ? 1 : 0;
  const trail = moving ? 1 - smooth(cl01((S.f - f2 - 20) / 24)) : 0;
  const rangeO = S.ease('know', 12), sockO = S.ease('use', 12);
  const dimGate = S.ease('name', 10) * (1 - S.lin('both', 10)), dimSock = S.ease('range', 10) * (1 - S.lin('name', 10));
  const atO = S.ease('both', 14);
  const FXX = 200, FXY = LY - 130, FXW = 960, FXH = 260;
  return (<>
    <H at="last">Test it and keep it</H>
    <CodeLines x={80} y={200} s={22} lines={AL} o={S.ease('last', 12)} boxes={[{line: 1, from: 21, to: 34, o: S.ease('pat', 10), color: C.gold}]} />
    {/* the message, carrying its id */}
    <div style={{position: 'absolute', left: VX, top: LY - VS * 0.75, height: VS * 1.5, lineHeight: `${VS * 1.5}px`, fontFamily: mono, fontSize: VS, fontWeight: 600, whiteSpace: 'pre', opacity: S.ease('say', 12)}}>
      {paintRust(pre)}<span style={{display: 'inline-block', width: 80}} />{paintRust(post)}
    </div>
    {/* the gate: the range 3..=7, its numbers marked on the posts */}
    <Svg style={{opacity: rangeO * (1 - 0.6 * dimGate)}}>
      {[GX0, GX1].map((x, i) => <g key={i}>
        <rect x={x - 12} y={GT} width={24} height={GB - GT} rx={6} fill="#3a4250" stroke={gateLit ? C.green : '#8c97ad'} strokeWidth={3} style={gateLit ? {filter: `drop-shadow(0 0 10px ${C.green})`} : undefined} />
        {[3, 4, 5, 6, 7].map((n, k) => { const y = GB - 30 - k * ((GB - GT - 60) / 4); return <g key={n}>
          <line x1={i ? x - 12 : x + 12} y1={y} x2={i ? x - 24 : x + 24} y2={y} stroke="#8c97ad" strokeWidth={3} />
          <text x={i ? x + 22 : x - 22} y={y + 9} textAnchor={i ? 'start' : 'end'} fontFamily={mono} fontWeight={700} fontSize={26} fill={n === 5 && gateLit ? C.green : C.dim}>{n}</text>
        </g>; })}
      </g>)}
      <rect x={GX0 - 22} y={GT - 26} width={GX1 - GX0 + 44} height={26} rx={8} fill="#3a4250" stroke={gateLit ? C.green : '#8c97ad'} strokeWidth={3} />
      <text x={(GX0 + GX1) / 2} y={GT - 44} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill={C.gold}>3..=7</text>
    </Svg>
    <Lab x={GX0 - 60} y={GB + 18} w={GX1 - GX0 + 120} center s={28} c={gateLit ? C.green : C.dim} o={S.ease('range', 10) * (1 - 0.6 * dimGate)}>tests</Lab>
    {/* the name: a socket with its tag */}
    <Template parts={SK} x={SX} y={SY} s={SS} o={sockO * (1 - 0.6 * dimSock)} lit={{0: moving ? st.done : 0}} />
    <Lab x={scx - 100} y={SY + (PLATE_H + 50 + 22) * SS} w={200} center s={28} c={moving && st.done ? C.gold : C.dim} o={S.ease('name', 10) * (1 - 0.6 * dimSock)}>binds</Lab>
    {/* the at sign joins them */}
    {atO > 0 ? <div style={{position: 'absolute', left: 540, top: LY - 76, width: 130, textAlign: 'center', fontFamily: mono, fontSize: 120, lineHeight: '150px', fontWeight: 800, color: C.violet, opacity: atO, transform: `scale(${0.6 + 0.4 * atO})`}}>@</div> : null}
    {/* the 5 */}
    {S.on('say') && !moving ? <Tile x={tx} y={ty} v="5" s={1} lift={S.on('checked') ? 1 : 0} o={S.ease('say', 12)} /> : null}
    {moving ? <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={[lightTrail({direction: 0, distance: 300 * trail, intensity: 1.3, decay: 0.94, samples: 40, color: C.gold})]}>
      <Tile x={st.x - FXX} y={st.y - FXY} v="5" s={1 + (SS - 1) * st.done} lift={st.lift} sx={st.sx} sy={st.sy} />
    </Fx> : null}
    <TerminalCard x={1250} y={800} s={26} at="five" cmdAt={S.at('five', -30)} lines={[{t: AT_OUT[0], at: 'five', d: 4}]} />
  </>);
};

// ------------------------------------------------------------------ S0502 One without the other
const PX0 = 110, PX1 = 1090, PY0 = 480, PY1 = 600, PM = (PY0 + PY1) / 2;
const DX = (d: number) => 200 + d * 52;
const BALLS = [{id: 5, cue: 'other', d: 40, band: 0, write: true}, {id: 11, cue: 'eleven', d: 0, band: 1, write: false}, {id: 15, cue: 'fifteen', d: 0, band: -1, write: true}] as const;
const BKX = 1260, BKY = 250, BKW = 580, BKH = 410;
const BK_COLS: [string, number][] = [['ball', 240], ['id', 260]];
const BK_TX = 40, BK_TY = 28, BK_ROWS = [100, 100, 100];
export const S0502: React.FC = () => {
  const S = useS();
  const flight = (i: number) => { const b = BALLS[i]; const f0 = S.at(b.cue, b.d); return {f0, u: cl01((S.f - f0) / 22), v: cl01((S.f - f0 - 22) / 14)}; };
  const pitchX = (i: number) => DX(BALLS[i].id + 0.5);
  const bandLit = (k: number) => { let o = 0; BALLS.forEach((b, i) => { if (b.band === k) { const fl = flight(i); if (S.f >= fl.f0 + 22) o = Math.max(o, 1 - 0.5 * cl01((S.f - fl.f0 - 40) / 30)); } }); return o; };
  const check = S.on('check') ? Math.max(0, Math.sin(cl01((S.f - S.at('check')) / 40) * Math.PI)) : 0;
  const write = S.on('write') ? Math.max(0, Math.sin(cl01((S.f - S.at('write')) / 40) * Math.PI)) : 0;
  const errO = S.ease('err', 10) * (1 - S.lin('third', 12));
  const bands: [number, number, string, string][] = [[3, 8, C.gold, '3..=7'], [10, 13, C.violet, '10..=12']];
  const colX0 = BK_TX + BK_COLS[0][1], rowY0 = BK_TY + 26 * 2.1;
  return (<>
    <H at="other">One without the other</H>
    <CodeLines x={80} y={200} s={22} lines={AL} o={S.ease('other', 12) * (1 - 0.5 * S.ease('cricket', 14))}
      boxes={[{line: 2, from: 4, to: 34, o: S.ease('second', 10) * (1 - S.lin('third', 10)), color: C.violet}, {line: 3, from: 4, to: 25, o: S.ease('third', 10), color: C.teal}]} />
    {/* the pitch map: the strip from above, the stumps at the left, two bands painted at measured distances */}
    <Svg style={{opacity: S.ease('other', 14, 6)}}>
      <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={10} fill="#a8946a" stroke="#6f5f3d" strokeWidth={3} />
      <path d={`M${DX(0) - 30},${PY0} V${PY1}`} stroke="#efe6cf" strokeWidth={4} />
      {[-1, 0, 1].map(k => <circle key={k} cx={DX(0) - 52} cy={PM + k * 16} r={6} fill="#efe6cf" stroke="#6f5f3d" strokeWidth={2} />)}
      {bands.map(([a, b, col, t], k) => { const lit = Math.max(bandLit(k), k === 0 ? check : 0); return <g key={k}>
        <rect x={DX(a)} y={PY0 + 4} width={DX(b) - DX(a)} height={PY1 - PY0 - 8} fill={rgba(col, 0.32 + 0.45 * lit)} stroke={col} strokeWidth={2 + 3 * lit} style={lit > 0 ? {filter: `drop-shadow(0 0 ${10 * lit}px ${col})`} : undefined} />
        <text x={(DX(a) + DX(b)) / 2} y={PY0 - 14} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill={col}>{t}</text>
      </g>; })}
      {/* the balls: each comes in from the bowler's end, pitches, and runs on to the stumps; a mark stays */}
      {BALLS.map((b, i) => { const fl = flight(i); if (S.f < fl.f0) return null; const px = pitchX(i);
        const mark = fl.u >= 1 ? <g key={'m' + i}><circle cx={px} cy={PM} r={13} fill="#7a2a22" opacity={0.75} /><text x={px} y={PY1 + 58} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill={C.text}>{b.id}</text></g> : null;
        const x = fl.u < 1 ? lerp(PX1 + 40, px, fl.u) : lerp(px, DX(0) - 40, fl.v), h = fl.u < 1 ? Math.sin(fl.u * Math.PI * 0.5 + Math.PI * 0.5) * 1 : 0.25 * Math.sin(fl.v * Math.PI);
        return <g key={i}>{mark}{fl.v < 1 ? <CricketBall x={x} y={PM - 30 * h} r={18 + 8 * h} rot={S.f * 9} /> : null}</g>; })}
    </Svg>
    {/* the scorebook again, with a column for the id */}
    <div style={{opacity: S.ease('other', 14, 10)}}>
      <Book x={BKX} y={BKY} w={BKW} h={BKH} cols={BK_COLS} tableX={BK_TX} tableY={BK_TY} rows={BK_ROWS} headS={26}>
        {BALLS.map((b, i) => { const fl = flight(i), wr = cl01((S.f - fl.f0 - 30) / 14); const y = rowY0 + BK_ROWS.slice(0, i).reduce((a, c) => a + c, 0);
          const lit = i === 0 ? Math.max(check, write) : 0;
          return S.f >= fl.f0 ? <g key={i}>
            {lit > 0 ? <rect x={colX0 + 6} y={y + 6} width={BK_COLS[1][1] - 12} height={BK_ROWS[i] - 12} rx={8} fill={rgba(C.gold, 0.35 * lit)} /> : null}
            <text x={BK_TX + BK_COLS[0][1] / 2} y={y + 63} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={600} fontSize={38} fill="#3a4157">{['1st', '2nd', '3rd'][i]}</text>
            {b.write ? <text x={colX0 + BK_COLS[1][1] / 2} y={y + 68} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={800} fontSize={52} fill={INK} opacity={wr}>{b.id}</text>
              : <rect x={colX0 + 14} y={y + 14} width={BK_COLS[1][1] - 28} height={BK_ROWS[i] - 28} rx={8} fill="none" stroke="#b5523f" strokeWidth={3} strokeDasharray="8 7" opacity={S.ease('noname', 10) * (1 - S.lin('third', 14))} />}
          </g> : null; })}
      </Book>
    </div>
    <Illus x={BKX + BKW - 150} y={BKY + BKH + 30} o={S.ease('other', 12, 10)} />
    {/* the outputs (for example), and the second arm asking for id */}
    <div style={{opacity: (1 - errO) * (1 - 0.5 * S.ease('cricket', 14))}}>
      <TerminalCard x={80} y={690} s={24} at="other" d={50} cmdAt={S.at('other', 34)} lines={AT_THREE_OUT.map((t, i) => ({t, at: BALLS[i].cue, d: BALLS[i].d + 40}))} rows={4} />
      <Illus x={80 + 490} y={700} t="for example" o={S.ease('other', 10, 50)} />
    </div>
    {errO > 0 ? <div style={{opacity: errO}}>
      <CompilerMessage text={E0425} x={80} y={704} s={22} at="err" d={2} />
      <Illus x={80} y={704 + 44 + 5 * 22 * 1.5 + 12} t="output trimmed" o={1} />
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0601 All of it at once
// The nested value again, and under it the arm, column by column: each column as wide as the wider of the two.
type Col = {v: string | {tile: string} | null; a: string};
const CCOLS: Col[] = [{v: 'Message::ChangeColor(', a: 'Message::ChangeColor('}, {v: 'Color::Hsv(', a: 'Color::Hsv('}, {v: {tile: '0'}, a: 'h @ 0..=59'}, {v: ', ', a: ', '}, {v: {tile: '160'}, a: 's'}, {v: ', ', a: ', '}, {v: {tile: '255'}, a: '_'}, {v: ')', a: ')'}, {v: ')', a: ')'}, {v: null, a: ' if s > 100'}];
const CF = 40, CCW = CF * 0.6, CT = 0.66, CG = 18;
const CBOUND = new Set([1, 2, 7, 8]);    // a frame edge sits before these columns
const ARM_CUES = ['cc', 'hsv', 'hue', null, 'ig', null, 'ig', 'hsv', 'cc', 'sat'] as const;
const ARM_D = [0, 0, 0, 0, 0, 0, 12, 0, 0, 0];
// the tools, each with a piece of real code that uses it
const cut = (t: string, a: string, b?: string) => { const i = t.indexOf(a); if (i < 0) throw new Error('recap snippet missing: ' + a); return b === undefined ? a : t.slice(i, t.indexOf(b, i) + b.length); };
const RECAP: {k: string; t: string; code: string; col: string}[] = [
  {k: 'st', t: 'structs by field', code: cut(SHORT_LET, 'Point { x, y }'), col: C.teal},
  {k: 'en', t: 'enums by variant', code: cut(ENUM_MOVE_ARM, 'Message::Move { x, y }'), col: C.violet},
  {k: 'tu', t: 'tuples by position', code: cut(TUPLE_IGNORE, '(first, _, third, _, fifth)'), col: C.blue},
  {k: 'u1', t: '_ for one part', code: cut(FOO, 'fn foo(_: i32, y: i32)'), col: C.gold},
  {k: 'dd', t: '.. for the rest', code: cut(REST_STRUCT, 'Point { x, .. }'), col: C.gold},
  {k: 'un', t: '_name, kept quiet', code: cut(UNDER_VAR, 'let _x = 5;'), col: C.gold},
  {k: 'gd', t: 'a guard', code: cut(GUARD, 'Some(x) if x % 2 == 0'), col: C.green},
  {k: 'at', t: 'name @ range', code: cut(AT_MATCH, 'id @ 3..=7'), col: C.orange},
];
const ROWS: [string, string, number[]][] = [['so', 'take apart', [0, 1, 2]], ['ign', 'ignore', [3, 4, 5]], ['gd', 'test', [6, 7]]];
const RC_X = 250, RC_W = 516, RC_G = 20, RC_Y = 236, RC_H = 146, RC_RG = 40;
export const S0601: React.FC = () => {
  const S = useS();
  // check the columns spell the real value and the real arm
  const vs = CCOLS.map(c => c.v === null ? '' : typeof c.v === 'string' ? c.v : c.v.tile).join(''), as = CCOLS.map(c => c.a).join('');
  if (vs !== MSG_LET.slice(MSG_LET.indexOf('Message'), -1) || as !== CLOSE_ARM.split('\n')[0].replace(/ => \{$/, '')) throw new Error('S0601 columns drifted from code.ts');
  const w = CCOLS.map(c => Math.max(c.v === null ? 0 : typeof c.v === 'string' ? c.v.length * CCW : tileW(c.v.tile) * CT + 8, c.a.length * CCW));
  let x = 0; const xs = CCOLS.map((_, i) => { if (CBOUND.has(i)) x += CG; const v = x; x += w[i]; return v; });
  const X0 = Math.round(960 - x / 2), VY = 560, AY = 760;
  const cx = (i: number) => X0 + xs[i], cmid = (i: number) => cx(i) + w[i] / 2;
  const drop = (i: number) => smooth(cl01((S.f - S.at('comb', 2 + i * 2)) / 16));
  const comb = S.ease('comb', 16, 22);
  const frames: [number, number, number, string][] = [[0, 8, 74, C.teal], [1, 7, 56, C.violet], [2, 6, 38, C.gold]];
  const fr = (a: number, b: number) => ({x0: a === 0 ? cx(0) - 22 : cx(a) - CG / 2, x1: b === 8 ? cx(8) + w[8] + 14 : cx(b + 1) - CG / 2});
  const armO = (i: number) => { const k = ARM_CUES[i]; if (k === null) { const prev = ARM_CUES[i - 1]; return prev ? S.ease(prev, 12, 4) : 0; } return S.ease(k, 12, ARM_D[i]); };
  const tileDim = (v: string) => v === '255' ? 0.7 * S.ease('ig', 12, 12) : 0;
  const tileTaken = (v: string) => v === '0' ? S.ease('hue', 12, 6) : v === '160' ? S.ease('ig', 12, 6) : 0;
  const guard = S.ease('sat', 12, 18);
  return (<>
    <H at="so">All of it at once</H>
    {/* the tools: three rows of cards; when they combine, each drops into the arm */}
    {ROWS.map(([k, t], r) => <div key={k} style={{position: 'absolute', left: 60, top: RC_Y + r * (RC_H + RC_RG) + 52, width: RC_X - 80, textAlign: 'right', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, opacity: S.ease(k, 10) * (1 - drop(r * 3))}}>{t}</div>)}
    {ROWS.map(([, , idx], r) => idx.map((i, c) => { const {k, t, code, col} = RECAP[i]; const d = drop(i); const x = RC_X + c * (RC_W + RC_G), y = RC_Y + r * (RC_H + RC_RG);
      return <div key={k} style={{position: 'absolute', left: x, top: y, width: RC_W, height: RC_H, borderRadius: 14, background: C.panel2, border: `2px solid ${rgba(col, 0.75)}`, boxSizing: 'border-box', padding: '20px 24px',
        opacity: S.ease(k, 10) * (1 - cl01(d * 1.8)), transform: `translate(${(960 - x - RC_W / 2) * d}px, ${(AY - y - RC_H / 2) * d + (1 - S.ease(k, 12)) * 16}px) scale(${1 - 0.7 * d})`}}>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
        <div style={{fontFamily: mono, fontSize: 28, marginTop: 16, whiteSpace: 'pre'}}>{paintRust(code)}</div>
      </div>; }))}
    {/* the value, in its three frames */}
    <Svg style={{opacity: comb}}>
      {frames.map(([a, b, hh, col], i) => { const r = fr(a, b); return <rect key={i} x={r.x0} y={VY - hh} width={r.x1 - r.x0} height={2 * hh} rx={14 + 2 * i} fill={rgba(col, 0.04)} stroke={col} strokeWidth={3} opacity={0.85} />; })}
      {/* the arm's parts reach up to the parts they take */}
      {CCOLS.map((c, i) => { const o = armO(i); if (o <= 0 || c.v === null || i === 3 || i === 5) return null; const col = i === 6 ? C.slate : i === 2 || i === 4 ? C.gold : i === 0 || i === 8 ? C.teal : C.violet;
        return <path key={'l' + i} d={`M${cmid(i)},${AY - 34} V${VY + (i === 0 || i === 8 ? 78 : i === 1 || i === 7 ? 60 : 42) + 6}`} stroke={col} strokeWidth={3} strokeDasharray="5 7" opacity={o} />; })}
    </Svg>
    {CCOLS.map((c, i) => c.v === null ? null : typeof c.v === 'string'
      ? <div key={'v' + i} style={{position: 'absolute', left: cx(i), top: VY - CF * 0.75, height: CF * 1.5, lineHeight: `${CF * 1.5}px`, fontFamily: mono, fontSize: CF, fontWeight: 600, whiteSpace: 'pre', opacity: comb}}>{paintRust(c.v)}</div>
      : <Tile key={'v' + i} x={cmid(i)} y={VY} v={c.v.tile} s={CT} o={comb} dim={tileDim(c.v.tile)} lift={0.6 * Math.sin(Math.PI * cl01(tileTaken(c.v.tile)))} />)}
    {/* the arm, built from the left */}
    {CCOLS.map((c, i) => { const o = armO(i); if (o <= 0) return null; const t = c.a.trim(); const left = i === 9 ? cx(i) + CCW + 10 : cx(i) + (w[i] - t.length * CCW) / 2;
      return <div key={'a' + i} style={{position: 'absolute', left, top: AY - CF * 0.75, height: CF * 1.5, lineHeight: `${CF * 1.5}px`, fontFamily: mono, fontSize: CF, fontWeight: 600, whiteSpace: 'pre', opacity: o, transform: `translateY(${(1 - o) * 20}px)`,
        padding: i === 9 ? '0 8px' : undefined, marginLeft: i === 9 ? -8 : 0, borderRadius: 10, background: i === 9 && guard > 0 ? rgba(C.green, 0.16 * guard) : undefined, boxShadow: i === 9 && guard > 0 ? `0 0 0 3px ${rgba(C.green, 0.9 * guard)}` : undefined}}>{paintRust(t)}</div>; })}
    <TerminalCard x={560} y={830} s={26} at="sat" d={20} cmdAt={S.at('sat', 0)} lines={[{t: CLOSE_OUT[0], at: 'sat', d: 24}]} />
    <Illus x={560 + 810} y={840} t="for example" o={S.ease('sat', 10, 20)} />
  </>);
};

// ------------------------------------------------------------------ S0602 Take it apart
const PT_TPL: Part[] = ['Point { ', {name: 'x'}, ', ', {name: 'y'}, ' }'];
const CLOSING = 'Write the shape. Rust takes it apart.';
export const S0602: React.FC = () => {
  const S = useS();
  const back = smooth(S.lin('every2', 60));
  const k = lerp(1, 0.46, back);
  const g = tplGeom(PT_TPL);
  const TS_ = 1.15, BW = 940, BH = 640, BXc = 960, BYc = 520;
  const tx = BXc - (g.w * TS_) / 2, ty = BYc - 90;
  const glow = S.ease('shape', 12) * (1 - S.lin('names', 10));
  const drops = ['0', '7'].map((v, i) => { const [sx, sy] = sockAt(g, tx, ty, TS_, i); return {v, st: seat(S.f, S.at('apart', 4 + i * 8), [sx, ty - 64], [sx, sy], 16, TS_)}; });
  const lit = {0: S.ease('names', 12) * 0.6 + drops[0].st.done * 0.4, 1: S.ease('names', 12, 6) * 0.6 + drops[1].st.done * 0.4};
  const line = typed(CLOSING, S.f, S.at('every2', 30), 1.4);
  return (<>
    <Table />
    {/* everything on the table, drawn in table coordinates; the camera pulls back by scaling it about the book */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: `${BXc}px ${BYc}px`}}>
      {/* things further out on the table, seen as the camera draws back */}
      <svg style={{position: 'absolute', left: -1200, top: -700, width: 4320, height: 2500, overflow: 'visible'}} viewBox="-1200 -700 4320 2500">
        {/* the window, with the covers rolled up beside it */}
        <rect x={2100} y={-190} width={640} height={420} rx={12} fill="#8fb4d6" stroke="#3e2919" strokeWidth={22} />
        <path d={`M2420,-190 V230 M2100,20 H2740`} stroke="#3e2919" strokeWidth={14} />
        <rect x={2140} y={-150} width={240} height={140} fill="#5e8f4e" opacity={0.6} />
        {[0, 1, 2].map(i => <g key={i}><rect x={2190 + i * 130} y={330} width={110} height={380} rx={55} fill={['#d9d4c3', '#c9c2ad', '#d2ccb8'][i]} stroke="#7d7560" strokeWidth={4} /><ellipse cx={2245 + i * 130} cy={342} rx={55} ry={16} fill="#b9b19a" /></g>)}
        {/* the pitch map, on its board */}
        <rect x={-900} y={-170} width={720} height={400} rx={16} fill="#2f3d33" stroke="#18241b" strokeWidth={8} />
        <rect x={-850} y={-50} width={620} height={170} rx={8} fill="#a8946a" />
        <rect x={-750} y={-46} width={130} height={162} fill={rgba(C.gold, 0.5)} /><rect x={-570} y={-46} width={80} height={162} fill={rgba(C.violet, 0.5)} />
        {[0, 1, 2].map(i => <circle key={i} cx={-690 + i * 130} cy={35} r={10} fill="#7a2a22" />)}
        {/* the keeper's gloves */}
        {[0, 1].map(i => <g key={i} transform={`translate(${-720 + i * 240},${930}) rotate(${i ? 18 : -14})`}><rect x={-80} y={-110} width={170} height={220} rx={70} fill="#e8e2d2" stroke="#8a8270" strokeWidth={5} /><rect x={-70} y={40} width={150} height={60} rx={20} fill="#2c5aa0" /></g>)}
        {/* the ball */}
        <CricketBall x={2300} y={1130} r={70} rot={30} />
        {/* a pen beside the book */}
        <g transform="translate(1520,840) rotate(60)"><rect x={-14} y={-200} width={28} height={260} rx={12} fill="#24324f" /><rect x={-15} y={-120} width={30} height={12} fill="#d8a94c" /></g>
      </svg>
      {/* the closed scorebook: its cover is ruled with the template's sockets */}
      <div style={{position: 'absolute', left: BXc - BW / 2, top: BYc - BH / 2, width: BW, height: BH, borderRadius: 18, background: `linear-gradient(160deg, ${mix(LEATHER, '#ffffff', 0.08)}, ${LEATHER} 60%, ${mix(LEATHER, '#000000', 0.25)})`,
        boxShadow: '0 30px 60px rgba(0,0,0,0.55), inset 0 0 0 6px rgba(0,0,0,0.18)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 70, borderRadius: '18px 0 0 18px', background: 'rgba(0,0,0,0.25)'}} />
        <div style={{position: 'absolute', left: 120, right: 50, top: 60, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, letterSpacing: 8, color: '#e8c98a'}}>SCORES</div>
        {[[BW - 70, 0], [BW - 70, BH - 70]].map(([l, t], i) => <div key={i} style={{position: 'absolute', left: l, top: t, width: 70, height: 70, background: WOOD_L, opacity: 0.9, borderRadius: i ? '0 0 18px 0' : '0 18px 0 0'}} />)}
      </div>
      <Template parts={PT_TPL} x={tx} y={ty} s={TS_} tint={LEATHER} lit={lit} glow={{0: glow, 1: glow}} />
      {drops.map(d => S.on('apart', 4) ? <Tile key={d.v} x={d.st.x} y={d.st.y} v={d.v} s={TS_} lift={d.st.lift} sx={d.st.sx} sy={d.st.sy} /> : null)}
    </div>
    <Illus x={1620} y={952} o={S.ease('every2', 12, 50)} />
    {/* the closing line, across the foot of the frame */}
    {line ? <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: '#fff3d6', textShadow: '0 4px 18px rgba(0,0,0,0.8)'}}>{line}</div> : null}
  </>);
};
