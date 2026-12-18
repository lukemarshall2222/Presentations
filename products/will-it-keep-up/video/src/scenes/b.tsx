// Seven bars, and pictures made of dots (S0201, S0202, S0301 to S0303).
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {V, n0} from '../values';
import {Bobbin, Fray, Head, Key, Lab, Lines, MillPlan, P2, Plank, Slip, Tag, Term, Thread, Tx, clamp01, crv, ez, io, lerp, lin, mix, shade, since, win} from '../motifs';

// the seven bars, as [x0, y0, x1, y1] in a 1 × 2 box
export const BARS: Record<string, [number, number, number, number]> = {a: [0, 0, 1, 0], b: [1, 0, 1, 1], c: [1, 1, 1, 2], d: [0, 2, 1, 2], e: [0, 1, 0, 2], f: [0, 0, 0, 1], g: [0, 1, 1, 1]};
const DIG: Record<string, string> = {0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg'};
export const Seg7: React.FC<{x: number; y: number; s: number; on: (k: string) => number; w?: number; c?: string; off?: string; point?: number}> = ({x, y, s, on, w = s * 0.2, c = M.gold, off = '#2d3343', point}) => <g>
  {Object.entries(BARS).map(([k, [a, b, d, e]]) => { const dx = d - a, dy = e - b, g = w * 0.62, v = on(k); return <g key={k}><line x1={x + a * s + dx * g} y1={y + b * s + dy * g} x2={x + d * s - dx * g} y2={y + e * s - dy * g} stroke={mix(off, c, v)} strokeWidth={w} strokeLinecap="round" />{v > 0.5 && s > 60 ? <line x1={x + a * s + dx * g} y1={y + b * s + dy * g} x2={x + d * s - dx * g} y2={y + e * s - dy * g} stroke={shade(c, 0.35)} strokeWidth={w * 0.3} strokeDasharray={`${w * 0.4} ${w * 0.4}`} /> : null}</g>; })}
  {point !== undefined ? <circle cx={x + s * 1.36} cy={y + s * 2} r={w * 0.62} fill={mix(off, c, point)} /> : null}
</g>;

// ================================================================ S0201 A three isn't a 3
export const S0201: React.FC = () => {
  const S = useS();
  const order = V.seg.on;                                  // a b c d g
  const names = 'abcdefg'.split('');
  const lift = (k: string) => { const i = order.indexOf(k); return i < 0 ? 0 : ez(S, 'lift', 12, i * 11); };
  const X = 350, Y = 470, s = 210;
  const hx = (i: number) => 150 + i * 102;
  const mid = (k: string): P2 => { const [a, b, c, d] = BARS[k]; return [X + (a + c) / 2 * s, Y + (b + d) / 2 * s]; };
  const bx = (c: number) => 1000 + c * 98;
  const row = (j: number, cue: string, y: number) => {
    const o = V.seg.orders[j];
    return <g key={j}>{o.names.map((nm, c) => {
      const from = nm ? mid(nm) : [bx(c) + 43, y + 43] as P2, t = nm ? io(S, cue, 22, c * 2) : ez(S, cue, 12);
      if (!S.on(cue)) return null;
      const cx = lerp(from[0], bx(c) + 43, t), cy = lerp(from[1], y + 43, t), v = o.bits[c];
      return <g key={c}><rect x={cx - 43} y={cy - 43} width={86} height={86} rx={10} fill={v ? M.gold : C.panel} stroke={v ? M.goldHi : C.line} strokeWidth={3} /><Tx x={cx} y={cy + 17} s={46} mono c={v ? M.ink : C.dim}>{v}</Tx><Tx x={cx} y={y - 12} s={26} mono c={nm ? C.text : C.dim} o={clamp01(t * 3 - 2)}>{nm || '·'}</Tx></g>;
    })}</g>;
  };
  const flip = ez(S, 'tab', 18, 70);
  return <>
    <H>A three isn't a 3</H>
    <Term x={1000} y={930} at="bars" word="segment" def="one bar of the digit" />
    <Svg>
      {/* the cloth behind the bars */}
      <rect x={130} y={410} width={680} height={560} rx={8} fill="#1d222f" stroke={C.line} strokeWidth={3} />
      {Array.from({length: 33}, (_, i) => <line key={i} x1={140 + i * 20.6} y1={412} x2={140 + i * 20.6} y2={968} stroke="#262c3b" strokeWidth={7} />)}
      {/* the comb: one hook a bar */}
      <Plank x={110} y={244} w={720} h={40} c={M.wood} rx={8} />
      {names.map((k, i) => { const v = lift(k), y = 342 - v * 30, [mx, my] = mid(k), show = ez(S, 'bars', 12, i * 5); return <g key={k} opacity={show}>
        <path d={`M ${hx(i)} ${y + 18} C ${hx(i)} ${y + 90}, ${mx} ${my - 110}, ${mx} ${my}`} fill="none" stroke={v > 0.3 ? M.goldHi : M.iron} strokeWidth={4} opacity={(v > 0.3 ? 0.9 : 0.55) * (1 - 0.6 * ez(S, 'h79', 16))} />
        <rect x={hx(i) - 7} y={284} width={14} height={y - 284} fill={M.ironHi} />
        <rect x={hx(i) - 30} y={y - 24} width={60} height={46} rx={8} fill={mix(M.ironLo, M.gold, v)} stroke={M.ironDk} strokeWidth={3} /><Tx x={hx(i)} y={y + 10} s={32} mono c={v > 0.5 ? M.ink : C.text}>{k}</Tx>
      </g>; })}
      <g opacity={ez(S, 'bars', 16)}><Seg7 x={X} y={Y} s={s} on={lift} w={44} />
        {names.map(k => { const [mx, my] = mid(k); return <Tx key={k} x={mx} y={my + 11} s={30} mono c={lift(k) > 0.5 ? M.ink : C.dim}>{k}</Tx>; })}</g>
      {row(0, 'h79', 420)}{row(1, 'h4f', 600)}
    </Svg>
    <Slip x={1000} y={240} w={520} at="lift" s={36} lines={[{t: `3 = ${order.join(' ')}`, at: 'lift', d: 40, big: true}]} />
    <Lab x={1000} y={512} s={30} o={ez(S, 'h79', 14, 26)}>{'a at the top:  '}<span style={{fontFamily: MONO, fontWeight: 800, color: C.gold, fontSize: 40}}>{V.seg.orders[0].hex}</span></Lab>
    <Lab x={1000} y={692} s={30} o={ez(S, 'h4f', 14, 26)}>{'a as the lowest bit:  '}<span style={{fontFamily: MONO, fontWeight: 800, color: C.gold, fontSize: 40}}>{V.seg.orders[1].hex}</span></Lab>
    <Lab x={1460} y={604 - 88} s={30} c={C.red} o={ez(S, 'not', 12)} wt={800}>neither is 3</Lab>
    {S.on('tab') ? <div style={{position: 'absolute', left: 1000, top: 790, width: 520, opacity: ez(S, 'tab', 14), fontFamily: FONT}}>
      <div style={{background: M.linen, color: M.ink, borderRadius: 10, padding: '12px 24px', transform: `perspective(900px) rotateX(${flip < 1 ? Math.sin(flip * Math.PI) * 80 : 0}deg)`, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>
        <div style={{fontSize: 24, fontWeight: 800, color: M.inkDim}}>{flip > 0.5 ? 'the table for a new display' : 'the table for this display'}</div>
        <div style={{display: 'flex', gap: 26, fontFamily: MONO, fontSize: 34, fontWeight: 800, marginTop: 8}}><span>3</span><span>→</span><span style={{color: '#8a5a10'}}>{V.seg.orders[flip > 0.5 ? 1 : 0].hex}</span></div>
      </div></div> : null}
    <MillPlan lit="screen" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0202 Eighty-one things, twenty-five wires
export const S0202: React.FC = () => {
  const S = useS();
  const A = V.calc;
  const gone = ez(S, 'pl', 16);
  const num = '31415926';
  const k17 = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+', 'C'];
  // three homes for every button: in the calculator, laid out, in its 4 × 5 grid
  const home = (i: number): P2 => [420 + (i % 4) * 92, 560 + Math.floor(i / 4) * 78];
  const row = (i: number): P2 => [150 + i * 78, 360];
  const grid = (i: number): P2 => [230 + (i % 4) * 120, 500 + Math.floor(i / 4) * 98];
  const ap = (i: number) => io(S, 'ap', 22, i), g1 = (i: number) => io(S, 'gr', 24, i);
  const put = (a: P2, b: P2, c: P2, u: number, v: number): P2 => [lerp(lerp(a[0], b[0], u), c[0], v), lerp(lerp(a[1], b[1], u), c[1], v)];
  const bars = Object.keys(BARS);
  const dgx = (c: number) => 930 + c * 66, dgy = (r: number) => 452 + r * 62;
  const dp = (i: number) => io(S, 'di', 24, i * 2), g2 = (i: number) => io(S, 'g2', 26, i % 8);
  const body = 1 - ez(S, 'ap', 16, 10);
  // the spinning plates: a lit digit fades until the bobbin comes round again
  const fast = ez(S, 'fast', 30), T0 = since(S, 'pl');
  const period = S.on('fast', 24) ? 4 : 72;
  const t = S.on('fast', 24) ? since(S, 'fast', 24) : T0;
  const head = (t / period) % 1 * A.digits;
  const bright = (i: number) => { const age = ((head - i + A.digits) % A.digits) / A.digits * period; return T0 < (i + 1) * 9 && !S.on('fast') ? (head >= i ? Math.exp(-age / 16) : 0) : Math.exp(-age / 16); };
  const px = (i: number) => 220 + i * 150;
  const bob = S.on('fast', 24) ? px(0) + ((t * 260) % (150 * 7)) : px(0) + head * 150 - 40;
  return <>
    <H>Eighty-one things, twenty-five wires</H>
    {gone < 1 ? <Svg style={{opacity: 1 - gone}}>
      <g opacity={body}><rect x={360} y={250} width={400} height={720} rx={34} fill={M.ironLo} stroke={M.iron} strokeWidth={5} /><rect x={392} y={300} width={336} height={170} rx={12} fill="#141a18" /></g>
      {/* the buttons */}
      {S.on('gr') ? <g>{[0, 1, 2, 3, 4].map(r => <Thread key={r} d={`M 170 ${500 + r * 98} H 650`} w={10} p={ez(S, 'gr', 16, 20 + r * 3)} />)}{[0, 1, 2, 3].map(c => <Thread key={c} d={`M ${230 + c * 120} 440 V 950`} w={10} c="#c9b58a" p={ez(S, 'gr', 16, 20 + c * 3)} />)}
        {[17, 18, 19].map(i => <circle key={i} cx={grid(i)[0]} cy={grid(i)[1]} r={34} fill={C.bg} stroke={C.dim} strokeWidth={3} strokeDasharray="8 7" opacity={ez(S, 'gr', 14, 50)} />)}</g> : null}
      {k17.map((k, i) => { const [x, y] = put(home(i), row(i), grid(i), ap(i), g1(i)); return <Key key={k} x={x} y={y} r={33} t={k} s={34} />; })}
      {/* the bars and points */}
      {S.on('g2') ? <g>{Array.from({length: 8}, (_, r) => <Thread key={r} d={`M 880 ${dgy(r)} H 1440`} w={8} p={ez(S, 'g2', 16, 22 + r * 2)} />)}{Array.from({length: 8}, (_, c) => <Thread key={c} d={`M ${dgx(c)} 410 V 935`} w={8} c="#c9b58a" p={ez(S, 'g2', 16, 22 + c * 2)} />)}</g> : null}
      {[...num].flatMap((d, i) => [...bars.map((b, j) => {
        const [a0, b0, a1, b1] = BARS[b], horiz = b0 === b1;
        const h0: P2 = [404 + i * 41 + (a0 + a1) / 2 * 24, 350 + (b0 + b1) / 2 * 30], h1: P2 = [160 + i * 160 + j * 18, 570], h2: P2 = [dgx(i), dgy(j)];
        const u = dp(i), v = g2(i + j), [x, y] = put(h0, h1, h2, u, v), L = lerp(horiz ? 20 : 25, 92, u) * lerp(1, 0.4, v);
        const ang = lerp(lerp(horiz ? 90 : 0, 0, u), 0, v), lit = DIG[d].includes(b);
        return <line key={b + i} x1={0} y1={-L / 2} x2={0} y2={L / 2} transform={`translate(${x},${y}) rotate(${ang})`} stroke={u < 0.5 ? (lit ? M.gold : '#2b3230') : M.gold} strokeWidth={lerp(5, 12, u)} strokeLinecap="round" />;
      }), (() => { const u = io(S, 'pt', 20, i * 2), v = g2(i + 7), [x, y] = put([404 + i * 41 + 33, 412], [178 + i * 160 + 40, 740], [dgx(i), dgy(7)], u, v); return <circle key={'p' + i} cx={x} cy={y} r={lerp(3, 16, u)} fill={u < 0.5 ? '#3a423f' : M.gold} />; })()])}
      {S.on('ap') && !S.on('gr') ? <g><Tx x={1500} y={376} s={48} a="start" c={C.gold} o={ez(S, 'ap', 12, 18)}>{A.buttons}</Tx><Tx x={1500} y={586} s={48} a="start" c={C.gold} o={ez(S, 'di', 12, 18)}>{`${A.digits} × ${A.bars}`}</Tx><Tx x={1500} y={756} s={48} a="start" c={C.gold} o={ez(S, 'pt', 12, 14)}>{A.points}</Tx></g> : null}
    </Svg> : null}
    <Slip x={1470} y={236} w={380} at="tot" s={26} o={1 - gone} pin lines={[{t: `17 + 8 × 7 + 8 = ${A.things}`, at: 'tot', d: 4, big: true}, {t: `buttons ${A.buttonGrid.join(' + ')} = ${A.buttonWires}`, at: 'gr', d: 20}, {t: `screen ${A.screenGrid.join(' + ')} = ${A.screenWires}`, at: 'g2', d: 20}, {t: `→ ${A.wires} wires`, at: 'g2', d: 44, big: true}]} />
    <Lab x={170} y={962} s={26} c={C.dim} o={ez(S, 'gr', 12, 54) * (1 - gone)}>{`${A.spare} places to spare`}</Lab>
    {S.on('pl') ? <Svg style={{opacity: gone}}>
      <Plank x={130} y={900} w={1330} h={34} c={M.wood} />
      {[...num].map((d, i) => { const b = bright(i), wob = (1 - b) * 10 * Math.sin(S.f * 0.4 + i); return <g key={i}>
        <path d={`M ${px(i)} 900 Q ${px(i) + wob} 720 ${px(i)} 520`} stroke={M.woodHi} strokeWidth={11} fill="none" />
        <g transform={`rotate(${wob}, ${px(i)}, 520)`}><ellipse cx={px(i)} cy={516} rx={66} ry={14} fill={M.ironLo} stroke={M.ironHi} strokeWidth={4} /><rect x={px(i) - 60} y={286} width={120} height={222} rx={14} fill="#11151e" stroke={mix(C.line, M.gold, b)} strokeWidth={4} /><Seg7 x={px(i) - 32} y={322} s={70} w={15} on={k => DIG[d].includes(k) ? Math.max(0.04, b) : 0} off="#1d2331" /></g>
      </g>; })}
      {fast < 1 || true ? <g opacity={1}><Bobbin x={bob} y={900} s={1.25} c={M.teal} walk step={S.on('fast', 24) ? S.f * 1.7 : S.f * 0.5}><path d="M 26 -50 L 52 -92" stroke={M.woodHi} strokeWidth={7} strokeLinecap="round" /></Bobbin>{S.on('fast', 24) ? [1, 2, 3].map(i => <g key={i} opacity={0.35 - i * 0.08}><Bobbin x={px(0) + ((t * 260 + i * 330) % 1050)} y={900} s={1.25} c={M.teal} walk step={i} /></g>) : null}</g> : null}
      {/* the dial: rounds a second */}
      <g transform="translate(1655,440)"><circle r={138} fill={C.panel} stroke={M.ironHi} strokeWidth={8} />{[0, 10, 20, 30, 40].map(v => { const a = (-120 + v * 6) * Math.PI / 180; return <g key={v}><line x1={Math.sin(a) * 112} y1={-Math.cos(a) * 112} x2={Math.sin(a) * 130} y2={-Math.cos(a) * 130} stroke={v >= 30 ? C.teal : C.dim} strokeWidth={6} /><Tx x={Math.sin(a) * 86} y={-Math.cos(a) * 86 + 9} s={25} c={v === 30 ? C.teal : C.dim}>{v}</Tx></g>; })}<line x1={0} y1={14} x2={0} y2={-62} stroke={M.gold} strokeWidth={8} strokeLinecap="round" transform={`rotate(${lerp(-114, 66, fast)})`} /><circle r={13} fill={M.goldHi} /></g>
      <Tx x={1655} y={636} s={30} c={C.text}>{fast > 0.6 ? `${A.rate} times a second` : 'slowly'}</Tx><Tx x={1655} y={676} s={25} c={C.dim}>{`each lit ${A.duty[0]}/${A.duty[1]} of the time`}</Tx>
      {S.on('eye') ? <g opacity={ez(S, 'eye', 14)}><circle cx={1380} cy={236} r={26} fill="none" stroke={C.teal} strokeWidth={6} /><circle cx={1380} cy={236} r={7} fill={C.teal} /><path d="M 1348 244 Q 1200 262 1060 276" fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="6 10" /></g> : null}
    </Svg> : null}
    {S.on('eye') ? <Lab x={1420} y={216} s={28} c={C.teal} o={ez(S, 'eye', 14)}>look here, just past the display</Lab> : null}
    <MillPlan lit={['buttons', 'screen']} />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0301 From a letter to dots
export const S0301: React.FC = () => {
  const S = useS();
  const G = V.glyph3.rows, g = 74, bx = 130, by = 270;
  const rowsIn = (r: number) => ez(S, 'gl', 10, 14 + r * 9);
  const unr = io(S, 'gr', 30), pts = 18;
  const dots = ez(S, 'gr', 24, 12);
  const fxOn = S.on('gr', 12) && !S.on('d1');
  const segs = V.seg.on, X = 290, Y = 350, s = 230;
  const cellC = (r: number, c: number) => G[r][c] === '1' ? mix('#4a5166', M.gold, rowsIn(r)) : '#4a5166';
  const keys = ['d1', 'd2', 'd3', 'd4'] as const;
  const dr = (i: number) => ez(S, keys[i], 14);
  const L = V.glyph3.lookup;
  const what = ['character', 'font', 'character map', 'bitmap', 'screen'];
  const cards = [['the code says', '3'], ['look in', L[0].holds], ['stored at', L[1].holds], ['light these', L[2].holds]];
  return <>
    <H>From a letter to dots</H>
    <Svg>
      {dots > 0 ? <rect x={bx - 6} y={by - 6} width={8 * g + 12} height={8 * g + 12} rx={10} fill="#171b26" stroke={C.line} strokeWidth={3} opacity={dots} /> : null}
      {unr < 1 ? segs.map((k, i) => { const [a, b, c, d] = BARS[k]; const x0 = X + a * s, y0 = Y + b * s, x1 = X + c * s, y1 = Y + d * s;
        const line: P2[] = Array.from({length: pts}, (_, j) => { const u = j / (pts - 1), n = 34 * unr * Math.sin(u * 9 + i); return [lerp(lerp(x0, x1, u), 180 + i * 110 + 40 * Math.sin(u * 8 + i), unr) + n, lerp(lerp(y0, y1, u), 640 + 300 * u, unr) + n * 0.4]; });
        return <Thread key={k} d={crv(line)} w={lerp(40, 10, clamp01(unr * 1.6))} o={1 - clamp01(unr * 3 - 2)} />; }) : null}
    </Svg>
    {fxOn ? <Fx x={bx} y={by} w={9 * g} h={9 * g} effects={[dotGrid({gridSize: g, dotSize: 60 * dots})]}>
      <svg width={9 * g} height={9 * g}>{G.map((row, r) => [...row].map((_, c) => <rect key={`${r}${c}`} x={c * g} y={r * g} width={g} height={g} fill={cellC(r, c)} />))}</svg>
    </Fx> : null}
    {S.on('d1') ? <Svg>{G.map((row, r) => [...row].map((ch, c) => { const hot = ch === '1' ? win(S, 'd4', 'ver', 10, r * 3) : 0; return <circle key={`${r}${c}`} cx={bx + (c + 0.5) * g} cy={by + (r + 0.5) * g} r={30 + 4 * hot} fill={mix(cellC(r, c), M.goldHi, hot)} />; }))}</Svg> : null}
    <Svg>
      {/* four drawers; each holds the way to the next */}
      {S.on('gr') ? <g opacity={ez(S, 'gr', 14, 10)}>{[0, 1, 2, 3].map(i => {
        const x = 800 + i * 262, y = 300, v = dr(i); return <g key={i}>
          <rect x={x} y={y} width={244} height={220} rx={10} fill={M.woodLo} stroke="#2d1f16" strokeWidth={5} />
          <g transform={`translate(0,${v * 64})`}><rect x={x + 12} y={y + 16 - v * 50} width={220} height={v * 60 + 4} fill="#1a130e" />
            {v > 0.05 ? <g opacity={v}><rect x={x + 24} y={y - 74} width={196} height={92} rx={6} fill={M.linen} /><text x={x + 122} y={y - 43} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={22} fill={M.inkDim}>{cards[i][0]}</text><text x={x + 122} y={y - 4} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={M.ink}>{cards[i][1]}</text></g> : null}
            <rect x={x + 8} y={y + 26} width={228} height={176} rx={8} fill={v > 0 ? M.woodHi : M.wood} stroke={M.woodLo} strokeWidth={5} /><circle cx={x + 122} cy={y + 156} r={13} fill={M.gold} stroke={M.goldLo} strokeWidth={3} /><Tx x={x + 122} y={y + 106} s={34} c={M.ink}>{['font', 'map', 'bitmap', 'screen'][i]}</Tx></g>
          {i < 3 && S.on(keys[i + 1]) ? <g opacity={ez(S, keys[i + 1], 12)}><path d={`M ${x + 122} ${y + 300} Q ${x + 253} ${y + 350} ${x + 376} ${y + 306}`} fill="none" stroke={M.gold} strokeWidth={6} strokeDasharray="14 9" /><Head x={x + 382} y={y + 302} a={-32} s={17} /></g> : null}
        </g>; })}</g> : null}
      {S.on('ver') ? <g transform={`rotate(-6, 300, 905)`} opacity={ez(S, 'ver', 8)}><Tag x={285} y={905} t="version 7" s={34} w={250} bg={M.goldHi} /></g> : null}
    </Svg>
    <Lab x={800} y={664} s={34} wt={700}>{what.map((w, i) => { const q = i === 0 ? ez(S, 'd1', 10) : ez(S, i < 4 ? keys[Math.min(3, i)] : 'd4', 10, i < 4 ? 0 : 20); return <span key={w} style={{opacity: S.on('gl') ? 0.35 + 0.65 * q : 0, color: q > 0.5 ? C.gold : C.dim}}>{i ? <span style={{color: C.dim}}>{' → '}</span> : null}{w}</span>; })}</Lab>
    <Term x={800} y={748} at="gr" word="pixel" def="one dot of the picture" />
    <Term x={800} y={816} at="gl" word="glyph" def="any picture you put on the screen" />
    <Term x={800} y={884} at="gl" d={70} word="font" def="a set of glyphs for letters and numbers" />
    <MillPlan lit="screen" />
    <Illus x={1640} y={170} />
    <Illus x={440} y={890} t="for example" at="ver" d={10} />
  </>;
};

// ================================================================ S0302 It's bigger than you think
export const S0302: React.FC = () => {
  const S = useS();
  const Z = V.sizes, [b0, b1, b2, b3] = Z.bolts, u = 8;        // one stitch is one byte, 8 px
  const grey = ez(S, 's2', 24), grow = io(S, 's3', 36);
  const toFloor = io(S, 'f1', 26), K = 54;
  // the floor, in stitches × u. The road starts at x = 1000 and is b3.w stitches long.
  const RX = 1000, RL = b3.w * u, RH = b3.h * u, Y0 = 300;
  const roll = S.on('sc') ? Math.pow(clamp01((S.f - S.at('sc')) / (S.at('kb') - S.at('sc') - 4)), 2.2) : 0;
  const out = io(S, 'all', 50, -20);
  const front = RX + Math.max(roll > 0 ? 90 : 0, RL * roll);
  const camX = lerp(Math.max(0, front - 1350), 0, out), k = lerp(1, 1700 / (RX + RL), out);
  const cam = `translate(${lerp(0, 110, out)},${lerp(0, 470, out)}) scale(${k}) translate(${-camX},${lerp(0, -Y0, out)})`;
  const font = ez(S, 'f1', 16, 14), tall = io(S, 'f2', 30);
  const KB = 1024 / b3.h * u;                                  // px of road per KB
  const floorLab = (x: number, y: number, t: string, sub: string, at: string, d = 0) => { const o = ez(S, at, 12, d) * (1 - out) * (camX > 900 ? 0 : 1); return <g opacity={o} key={t}><Tx x={x} y={y} a="start" s={26} c={C.text}>{t}</Tx><Tx x={x} y={y + 36} a="start" s={30} mono c={C.gold}>{sub}</Tx></g>; };
  return <>
    {S.on('sc', 20) && out < 0.2 ? null : <H>It's bigger than you think</H>}
    {toFloor < 1 ? <Svg style={{opacity: 1 - toFloor}}>
      {Z.grey.map((r, y) => r.map((v, x) => { const b = Z.bits[y][x] * 255, val = lerp(b, v, grey) / 255; return <rect key={`${x}${y}`} x={150 + x * K} y={250 + y * K} width={K - 3} height={K - 3} rx={8} fill={mix('#2a3040', M.linen, val)} />; }))}
      {/* the letter's own length of cloth: one cell a byte */}
      {Array.from({length: b1.bytes}, (_, i) => { const on = i < 8 ? ez(S, 's1', 8, i * 2) : clamp01(grow * 56 - (i - 8)); if (on <= 0) return null; const v = i < 8 && grow === 0 ? 1 : Z.grey.flat()[i] / 255; return <rect key={i} x={150 + i * 25} y={770} width={23} height={64} rx={4} fill={grow > 0 ? mix('#3a4154', M.gold, 0.15 + 0.85 * v) : M.gold} opacity={on} />; })}
      {S.on('s1') ? <Tx x={150} y={882} a="start" s={32} c={C.dim}>{S.on('s2') ? 'one byte a dot' : 'one bit a dot: a byte a row'}</Tx> : null}
    </Svg> : null}
    <Slip x={700} y={260} w={720} at="s1" s={34} o={1 - toFloor} lines={[{t: `${b0.what}:   ${b0.bytes} B`, at: 's1', big: true}, {t: `${b1.what}: ${b1.bytes} B`, at: 's3', big: true}]} />
    {S.on('f1', 8) ? <Svg>
      <defs>
        <pattern id="w302" width={16} height={16} patternUnits="userSpaceOnUse"><rect width={16} height={16} fill="#20150f" /><rect x={0.6} y={1} width={7} height={6} rx={2.6} fill={M.gold} /><rect x={9} y={8.6} width={7} height={6} rx={2.6} fill={M.gold} /><rect x={9.2} y={0.4} width={6} height={7.2} rx={2.6} fill="#b98634" /><rect x={1} y={8.4} width={6} height={7.2} rx={2.6} fill="#b98634" /></pattern>
        <pattern id="w302b" width={16} height={16} patternUnits="userSpaceOnUse"><rect width={16} height={16} fill="#20150f" /><rect x={0.6} y={1} width={7} height={6} rx={2.6} fill={M.teal} /><rect x={9} y={8.6} width={7} height={6} rx={2.6} fill={M.teal} /><rect x={9.2} y={0.4} width={6} height={7.2} rx={2.6} fill="#328a84" /><rect x={1} y={8.4} width={6} height={7.2} rx={2.6} fill="#328a84" /></pattern>
      </defs>
      <g transform={cam} opacity={toFloor}>
        {/* the mill floor, its door, and the road outside */}
        <rect x={-400} y={210} width={2900} height={780} fill="#2d2825" /><path d={Array.from({length: 9}, (_, i) => `M -400 ${230 + i * 92} H 2500`).join('')} stroke="#211d1b" strokeWidth={4} />
        <rect x={2560} y={180} width={30000} height={840} fill="#232a26" /><path d={Array.from({length: 110}, (_, i) => `M ${2700 + i * 270} ${230 + rnd('gr' + i) * 40} l 14 -22 l 8 22`).join('')} stroke="#4d6350" strokeWidth={6} fill="none" />
        <rect x={2500} y={130} width={70} height={150} fill={M.brick} /><rect x={2500} y={840} width={70} height={200} fill={M.brick} />
        <rect x={150} y={Y0} width={b0.w * u} height={b0.h * u} fill="url(#w302)" /><rect x={150} y={Y0 + 130} width={b1.w * u} height={b1.h * u} fill="url(#w302)" />
        <g opacity={font}><rect x={380} y={Y0} width={b2.w * u * font} height={lerp(8, b2.h, tall) * u} fill="url(#w302b)" /><rect x={376} y={Y0 + lerp(8, b2.h, tall) * u - 4} width={b2.w * u + 8} height={22} rx={10} fill={M.woodHi} stroke={M.woodLo} strokeWidth={3} /></g>
        {roll > 0 ? <g><rect x={RX} y={Y0} width={front - RX} height={RH} fill="url(#w302)" /><rect x={RX} y={Y0 + RH * 0.4} width={front - RX} height={RH * 0.2} fill={M.brick} opacity={0.55} />
          {roll < 1 ? <g><rect x={front - 40} y={Y0 - 14} width={lerp(170, 60, roll)} height={RH + 28} rx={36} fill={M.gold} stroke={M.goldLo} strokeWidth={6} /><path d={Array.from({length: 4}, (_, i) => `M ${front - 40 + lerp(170, 60, roll) * (0.2 + i * 0.2)} ${Y0} V ${Y0 + RH}`).join('')} stroke={M.goldLo} strokeWidth={4} opacity={0.6} /></g> : null}
          {Z.milestones.map(m => { const x = RX + m * KB; return x <= front + 20 ? <g key={m} opacity={1 - out}><path d={`M ${x - 62} ${Y0 - 34} v -64 a 62 34 0 0 1 124 0 v 64 Z`} fill={M.linenLo} stroke={M.inkDim} strokeWidth={4} /><Tx x={x} y={Y0 - 58} s={32} c={M.ink}>{m} KB</Tx></g> : null; })}
        </g> : null}
      </g>
      {floorLab(150, Y0 + 50, 'on or off', `${b0.bytes} B`, 'f1')}{floorLab(150, Y0 + 238, 'shades', `${b1.bytes} B`, 'f1')}
      {floorLab(380, Y0 + lerp(120, RH + 60, tall), 'a 62-character font', tall > 0.5 ? `${Z.font1} B → about 4 KB` : `${Z.font1} B`, 'f1', 20)}
      {out > 0 ? <g opacity={clamp01(out * 30 - 29)}>
        <Tx x={110} y={430} a="start" s={34} c={C.text}>a 240 × 320 colour screen, three bytes a dot</Tx>
        <path d={`M ${110 + RX * k} 540 v 26 H ${110 + (RX + RL) * k} v -26`} stroke={M.gold} strokeWidth={5} fill="none" /><Tx x={110 + (RX + RL / 2) * k} y={640} s={64} c={C.gold}>{Z.screenKB} KB</Tx>
        <path d={`M ${110 + (380 + b2.w * u / 2) * k} 545 v 120`} stroke={M.teal} strokeWidth={4} /><Tx x={110} y={704} a="start" s={30} c={C.teal}>the whole font, 4 KB</Tx>
      </g> : null}
    </Svg> : null}
    {S.on('kb') && out < 0.3 ? <Lab x={150} y={880} s={44} wt={800} o={ez(S, 'kb', 10) * (1 - out * 3)} style={{background: rgba(C.bg, 0.9), padding: '8px 22px', borderRadius: 12}}>{`240 × 320 × 3 B = `}<span style={{color: C.gold}}>{Z.screenKB} KB</span></Lab> : null}
    {out > 0.5 ? <Lab x={110} y={780} s={30} c={C.dim} o={clamp01(out * 2 - 1)}>{`true to scale: one stitch, one byte. ${n0(b3.bytes)} of them.`}</Lab> : null}
    {S.on('sc', 10) && out < 0.2 ? null : <MillPlan lit="screen" />}
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0303 Say it shorter
const RC: Record<string, string> = {W: M.linen, B: M.teal};
export const S0303: React.FC = () => {
  const S = useS();
  const R = V.rle, cw = 130, y = 300;
  const fold = io(S, 'fo', 44);
  // accordion: within a run every stitch but the first turns edge-on
  const th = fold * Math.PI / 2 * 0.955, pleat = cw * Math.cos(th);
  let x = 150; const cells: {x: number; w: number; c: string; first: boolean; k: number; run: number}[] = []; const starts: number[] = [];
  R.runs.forEach(([ch, n], run) => { starts.push(x); for (let i = 0; i < n; i++) { const w = i === 0 ? cw : pleat; cells.push({x, w, c: RC[ch], first: i === 0, k: i, run}); x += w; } x += 26 * fold; });
  const sp = ez(S, 'sp', 40, 10);
  let sx = 150; const spk = [...R.speck].map((ch, i) => { const o = {x: sx, c: RC[ch]}; sx += 78 + 62 * sp; return o; });
  return <>
    <H>Say it shorter</H>
    <Svg>
      {cells.map((c, i) => { const tilt = c.first ? 0 : 16 * Math.sin(th) * (c.k % 2 ? 1 : -1), col = c.first ? c.c : shade(c.c, -0.28 * fold * (c.k % 2 ? 1 : 0.35)); const y1 = y + (c.k % 2 ? tilt : 0), y2 = y + (c.k % 2 ? 0 : -tilt); const said = win(S, 'say', 'fo', 8, i * 9) * (i < 4 ? 1 : 0);
        return <g key={i}><path d={`M ${c.x + 1.5} ${y1 - 8 * said} L ${c.x + c.w - 1.5} ${y2 - 8 * said} V ${y2 + cw - 8 * said} L ${c.x + 1.5} ${y1 + cw - 8 * said} Z`} fill={col} stroke="rgba(0,0,0,0.5)" strokeWidth={2} strokeLinejoin="round" />
          {c.w > 60 ? Array.from({length: 5}, (_, j) => <path key={j} d={`M ${c.x + 10} ${y + 15 + j * 25 - 8 * said} H ${c.x + c.w - 10}`} stroke={shade(c.c, -0.22)} strokeWidth={5} strokeDasharray={j % 2 ? '16 10' : '10 16'} />) : null}
          {said > 0.5 && i < 4 ? <Tx x={c.x + c.w / 2} y={y + cw + 44} s={30} c={C.text}>white</Tx> : null}</g>; })}
      {R.runs.map(([, n], i) => { const p = ez(S, 'n3', 14, i * 8); return p <= 0 ? null : <g key={i} opacity={p} transform={`translate(0,${(1 - p) * -30})`}><circle cx={starts[i] + cw - 8} cy={y + 4} r={38} fill={M.gold} stroke={M.goldLo} strokeWidth={5} /><Tx x={starts[i] + cw - 8} y={y + 20} s={46} c={M.ink}>{n}</Tx></g>; })}
      {S.on('sp') ? <g>{spk.map((c, i) => <g key={i} opacity={ez(S, 'sp', 8, 0)}><rect x={c.x} y={790} width={74} height={74} rx={8} fill={c.c} stroke="rgba(0,0,0,0.5)" strokeWidth={2} /><path d={`M ${c.x + 8} 808 h 58 M ${c.x + 8} 828 h 58 M ${c.x + 8} 848 h 58`} stroke={shade(c.c, -0.22)} strokeWidth={4} strokeDasharray="12 8" />
        {sp > 0 ? <g opacity={sp}><circle cx={c.x + 106} cy={827} r={27} fill={M.gold} stroke={M.goldLo} strokeWidth={4} /><Tx x={c.x + 106} y={838} s={32} c={M.ink}>1</Tx></g> : null}</g>)}</g> : null}
    </Svg>
    <Lab x={150} y={500} s={46} mono wt={800} o={ez(S, 'n3', 14, 10)}>{R.flat}<span style={{color: C.dim}}>{'  →  '}</span><span style={{color: C.gold}}>{R.short}</span></Lab>
    <Term x={150} y={606} at="rle" word="run-length encoding" def="write each colour once, with how many" s={32} />
    <Slip x={1180} y={470} w={640} at="n3" d={16} s={32} lines={[{t: `1 byte a dot:  ${R.b1[0]} → ${R.b1[1]} B`, at: 'n3', d: 20}, {t: `3 bytes a dot: ${R.b3[0]} → ${R.b3[1]} B`, at: 'b3', big: true}, {t: '1 bit a dot:   no gain', at: 'b1', c: '#9b2537', big: true}]} />
    <Lab x={150} y={720} s={30} c={C.dim} o={ez(S, 'sp', 12)}>a speckled row, like a photograph</Lab>
    <Lab x={150} y={896} s={34} wt={800} c={C.red} o={ez(S, 'sp', 12, 40)}>{`${R.speckB[0]} → ${R.speckB[1]} B: longer`}</Lab>
    <MillPlan lit="screen" />
    <Illus x={1640} y={170} />
  </>;
};
void Lines; void Plank; void rgba; void Fray; void lin;
