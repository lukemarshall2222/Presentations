// More wires, and judging a bus (S0501–S0506).
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx} from '../fx';
import {P} from '../palette';
import {V, LST} from '../values';
import {TrailMap, MapItem, DiffSign, Icon} from '../hill';
import {Dressed} from './b';
import {Head, Tag, SvgL, Dot, Skier, Pine, Piste, Slope, Say, Pill, Tx, Lab, Code, WireCount, ScopeBox, ez, go, lin, pulse, lerp, clamp01, steps, easeIO, pd, Pt} from '../motifs';

// ================================================================ S0501 Eight abreast (xyTranslate)
const Gauge: React.FC<{x: number; y: number; r: number; v: number; max?: number; num?: boolean}> = ({x, y, r, v, max = 120, num}) => {
  const pt = (f: number, rr: number): Pt => { const a = Math.PI * (1 - f); return [x + rr * Math.cos(a), y - rr * Math.sin(a)]; };
  const arc = (a: number, b: number, rr: number) => `M${pt(a, rr)} A${rr},${rr} 0 0 1 ${pt(b, rr)}`;
  const f = clamp01(v / max), n = pt(f, r * 0.8);
  return <g>
    <path d={`M${x - r * 1.12},${y + r * 0.2} V${y} A${r * 1.12},${r * 1.12} 0 0 1 ${x + r * 1.12},${y} V${y + r * 0.2} Z`} fill={P.deep} stroke={P.ropeHi} strokeWidth={Math.max(3, r * 0.035)} />
    <path d={arc(0, 0.5, r * 0.93)} fill="none" stroke={P.pineHi} strokeWidth={r * 0.13} /><path d={arc(0.5, 1, r * 0.93)} fill="none" stroke={P.err} strokeWidth={r * 0.13} />
    <line x1={x} y1={y} x2={n[0]} y2={n[1]} stroke={P.snow} strokeWidth={r * 0.07} strokeLinecap="round" /><circle cx={x} cy={y} r={r * 0.1} fill={P.snow} />
    {num ? <Tx x={x} y={y + r * 0.2 + 44} s={34} mono c={f > 0.5 ? P.err : P.pineHi}>{Math.round(v)}</Tx> : null}
  </g>;
};
export const S0501: React.FC = () => {
  const S = useS();
  const cx = 1270, fan = go(S, 'eight', 30), top = 560, bot = 990, W8 = 1040;
  const w = lerp(120, W8, fan), lw = W8 / 8, yy = 100;
  const v1 = steps(S, 4, [['fps', 60], ['mb', V.screen.mbit_s]], 30);
  const st = S.on('eight', 34) ? S.f - S.at('eight', 34) : -1, per = 22, n = Math.max(0, Math.floor(st / per)), off = st < 0 ? 0 : easeIO(clamp01((st % per) / 12)) * yy;
  const bitsAt = (r: number) => V.frames_hi[((r % 3) + 3) % 3].slice(1, 9);
  const t = S.on('mb') ? S.f - S.at('mb') : -1;
  const gh = t >= 0 ? (t % 60) / 60 : 0;
  const screenO = S.on('px') ? S.sp('px') : 0;
  const line = (k: string, d: number, y: number, node: React.ReactNode, c: string = P.gold) => <Say x={100} y={y} at={k} d={d} s={33} c={c}>{node}</Say>;
  return <>
    <SvgL>
      <Slope id="s501" d="M-20,700 C300,650 560,520 760,500 L1940,500 L1940,1090 L-20,1090Z" edge="M-20,700 C300,650 560,520 760,500 L1940,500" y0={500} y1={1080} />
      <Piste x0={cx} w0={w} y0={top} x1={cx} w1={w} y1={bot} lanes={fan > 0.97 ? 8 : 1} />
      {/* the chip and its pins */}
      <g><rect x={cx - w / 2 - 20} y={top - 66} width={w + 40} height={50} rx={10} fill={P.blueLo} stroke={P.blue} strokeWidth={4} /><Tx x={cx} y={top - 32} s={26} c={P.snow}>{fan > 0.5 ? 'the processor' : 'chip'}</Tx>
        {Array.from({length: fan > 0.9 ? 8 : 1}, (_, i) => <rect key={i} x={(fan > 0.9 ? cx - W8 / 2 + (i + 0.5) * lw : cx) - 11} y={top - 18} width={22} height={28} rx={4} fill={P.gold} stroke={S.on('pins') ? P.snow : P.deep} strokeWidth={S.on('pins') ? 5 : 3} />)}
      </g>
      {/* one wire: the dot can't keep up with the ring that marks where it should be */}
      {t >= 0 && fan < 0.05 ? <g><circle cx={cx} cy={lerp(top + 40, bot - 40, gh)} r={31} fill="none" stroke={P.err} strokeWidth={6} strokeDasharray="10 8" /><Skier x={cx} y={lerp(top + 40, bot - 40, gh * 0.42)} r={21} c={P.blue} /><Tx x={cx + 84} y={lerp(top + 40, bot - 40, gh) + 10} s={28} a="start" c={P.err}>needed</Tx><Tx x={cx + 84} y={lerp(top + 40, bot - 40, gh * 0.42) + 10} s={28} a="start" c={P.blue} o={gh > 0.2 ? 1 : 0}>one wire</Tx></g> : null}
      {fan < 0.5 ? <g opacity={1 - fan * 2}><Gauge x={cx} y={400} r={170} v={v1} /><Tx x={cx + 220} y={372} s={54} mono a="start" c={v1 > 60 ? P.err : P.pineHi}>{Math.round(v1)}</Tx><Tx x={cx + 220} y={410} s={28} a="start" c={C.dim}>Mb a second</Tx></g>
        : <g opacity={fan * 2 - 1}>{Array.from({length: 8}, (_, i) => <Gauge key={i} x={cx - W8 / 2 + (i + 0.5) * lw} y={410} r={50} v={lerp(V.screen.mbit_s, V.screen.per_wire, go(S, 'eight', 24, 16))} num={S.on('each')} />)}</g>}
      {S.on('pins') ? <g opacity={S.lin('pins', 10)}><path d={`M${cx - W8 / 2},${top + 26} v14 H${cx + W8 / 2} v-14`} fill="none" stroke={P.gold} strokeWidth={5} /><Pill x={cx} y={top + 62} c={P.gold} s={30}>eight pins, and the room they take</Pill></g> : null}
    </SvgL>
    {st >= 0 ? <Fx x={cx - W8 / 2} y={top + 10} w={W8} h={bot - top - 16} effects={off > 0.01 ? [xyTranslate({x: 0, y: off})] : []}>
      <svg width={W8} height={bot - top - 16} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2, 3].map(r => r > n ? null : bitsAt(n - r).map((b, i) => S.on('pins') && r === 0 ? null : <Skier key={r + '-' + i} x={(i + 0.5) * lw} y={50 + r * yy} r={19} c={P.blue} bit={b} />))}
      </svg>
    </Fx> : null}
    {screenO > 0 ? <div style={{position: 'absolute', left: 104, top: 640, width: 220, height: 330, boxSizing: 'border-box', border: `10px solid ${P.steel}`, borderRadius: 18, overflow: 'hidden', background: '#16314a', opacity: Math.min(1, screenO * 1.4), transform: `scale(${0.8 + 0.2 * screenO})`}}>
      <svg width={200} height={310}><circle cx={148} cy={62} r={24} fill={P.lamp} /><path d="M0,200 L64,104 L112,160 L150,120 L200,186 V310 H0Z" fill={P.snow} /><path d="M0,240 Q100,190 200,240 V310 H0Z" fill={P.pineHi} /></svg></div> : null}
    {screenO > 0 ? <div style={{position: 'absolute', left: 350, top: 800, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, lineHeight: 1.4, opacity: Math.min(1, screenO)}}>{V.screen.w} × {V.screen.h} dots<br />{V.screen.bpp} bytes each</div> : null}
    {line('px', 0, 196, <span><b>{V.screen.kb} KB</b> a picture</span>)}
    {line('fps', 0, 262, <span>× {V.screen.fps} a second ≈ <b>{V.screen.mb_s} MB a second</b></span>)}
    {line('mb', 0, 328, <span>≈ <b style={{color: P.err}}>{V.screen.mbit_s} Mb a second</b> on one wire</span>, P.err)}
    {line('each', 0, 394, <span>÷ 8 wires: <b style={{color: P.pineHi}}>{V.screen.per_wire} Mb each</b></span>, P.pineHi)}
    <Head>Side by side</Head>
    <Tag />
  </>;
};

// ================================================================ S0502 Yesterday's ones
const Switch: React.FC<{x: number; y: number; up: number; c?: string; glow?: number}> = ({x, y, up, c = P.gold, glow = 0}) => (
  <g transform={`translate(${x},${y})`}>
    {glow > 0 ? <rect x={-60} y={-98} width={120} height={196} rx={20} fill={rgba(c, 0.35 * glow)} /> : null}
    <rect x={-48} y={-86} width={96} height={172} rx={14} fill={P.paper} stroke={up > 0.5 ? c : P.rope} strokeWidth={up > 0.5 ? 7 : 4} />
    <circle cy={-68} r={5} fill={P.rope} /><circle cy={68} r={5} fill={P.rope} />
    <rect x={-17} y={-44} width={34} height={88} rx={10} fill={P.ink} />
    <rect x={-13} y={lerp(4, -42, up)} width={26} height={38} rx={8} fill={up > 0.5 ? c : P.steel} /><rect x={-13} y={lerp(34, -42, up)} width={26} height={8} rx={4} fill={rgba('#ffffff', 0.5)} />
  </g>
);
export const S0502: React.FC = () => {
  const S = useS();
  const pt = V.port, code = LST('S5.2');
  const sx = (i: number) => 178 + i * 132, sy = 812;
  const rew = S.on('clear') ? S.f - S.at('clear') : -1, set = S.on('set') ? S.f - S.at('set') : -1;
  const lever = (i: number) => {
    let v = pt.old[i];
    if (S.on('or')) v = lerp(v, pt.ored[i], clamp01((S.f - S.at('or') - 26 - i * 1.5) / 7));
    if (rew >= 0) v = lerp(v, pt.old[i], clamp01(rew / 6));
    if (rew >= 12) v = lerp(v, pt.cleared[i], clamp01((rew - 12 - i * 2.2) / 6));
    if (set >= 0) v = lerp(v, pt.right[i], clamp01((set - 2 - i) / 6));
    return v;
  };
  const wrong = S.on('old') && rew < 0 ? S.lin('old', 10) : 0;
  const drop = (k: 'or' | 'set') => S.on(k) && (k === 'set' || rew < 0) ? go(S, k, k === 'or' ? 24 : 8) : 0;
  // the write cycle, drawn from levels: idle, 1, 2, 3, 4, then 1 again
  const cw = 160, x0 = 246, cols = {wr: [1, 0, 0, 0, 1, 1], cs: [1, 1, 0, 0, 0, 0], dat: [0, 0, 0, 1, 1, 1]};
  const ks = ['s1', 's2', 's3', 's4'], prog = S.on('again') ? 5 + 0.6 * S.lin('again', 10) : ks.filter(k => S.on(k)).length ? ks.filter(k => S.on(k)).length + 0.8 * S.lin(ks[ks.filter(k => S.on(k)).length - 1], 10) : 0.8;
  const lv = (a: number[], y: number, c: string) => { const pts: Pt[] = []; const arr = [...a]; if (S.on('again')) arr[5] = a === cols.wr ? 0 : arr[5]; arr.forEach((b, i) => { if (i >= prog) return; pts.push([x0 + i * cw, y + (b ? -22 : 22)], [x0 + Math.min(i + 1, prog) * cw, y + (b ? -22 : 22)]); }); return <path d={pd(pts)} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" />; };
  const step = set >= 30 ? 3 : set >= 18 ? 0 : S.on('again') ? 0 : ks.filter(k => S.on(k)).length - 1;
  const strobe = set >= 0 ? clamp01((set - 18) / 6) - clamp01((set - 30) / 4) : 0, click = set >= 32 ? Math.max(0, 1 - (set - 32) / 12) : 0;
  const stepT = ['write line low', 'select the chip', 'set the data', 'write line high'];
  return <>
    <Code x={100} y={184} w={1100} s={32} code={code} hl={[{at: 'or', a: 1}]} />
    <SvgL>
      <ScopeBox x={100} y={324} w={1100} h={262} grid={84} />
      {[['write', 372, P.gold], ['select', 456, P.ropeHi], ['data', 540, P.blue]].map(([t, y, c]) => <Tx key={t as string} x={124} y={(y as number) + 10} s={27} a="start" c={c as string}>{t as string}</Tx>)}
      {lv(cols.wr, 372, P.gold)}{lv(cols.cs, 456, P.ropeHi)}
      {prog > 3 ? <g><rect x={x0 + 3 * cw} y={518} width={(Math.min(prog, 5.6) - 3) * cw} height={44} rx={10} fill={rgba(P.blue, 0.25)} stroke={P.blue} strokeWidth={5} /><Tx x={x0 + 4.72 * cw} y={551} s={27} c={P.snow} o={clamp01((prog - 5.15) * 4)}>eight bits</Tx></g> : null}
      <path d={`M${x0},540 H${x0 + Math.min(3, prog) * cw}`} stroke={rgba(P.blue, 0.5)} strokeWidth={5} strokeDasharray="8 8" />
      {S.on('edge') ? <g opacity={S.lin('edge', 8)}><path d={`M${x0 + 4 * cw},340 V578`} stroke={P.snow} strokeWidth={4} strokeDasharray="8 8" /><circle cx={x0 + 4 * cw} cy={372} r={30 + 6 * pulse(S, 'edge', 20)} fill="none" stroke={P.snow} strokeWidth={5} /><Pill x={x0 + 4 * cw + 20} y={340} a="start" c={P.snow} s={24}>taken here</Pill></g> : null}
      {/* eight switches on the port */}
      <Tx x={130} y={632} s={29} a="start" c={C.dim}>the port's eight wires</Tx>
      {S.on('or') ? <g>{pt.data.map((b, i) => { const p = set >= 0 ? drop('set') : drop('or'); return rew >= 0 && set < 0 ? <Dot key={i} x={sx(i)} y={676} r={16} c={P.blue} bit={b} /> : <Dot key={i} x={sx(i)} y={lerp(676, 724, p)} r={16} c={P.blue} bit={b} o={lerp(1, 0, clamp01(p * 3 - 2))} />; })}</g> : null}
      {pt.old.map((_, i) => <Switch key={i} x={sx(i)} y={sy} up={lever(i)} c={wrong > 0 && i < 4 ? P.err : P.gold} glow={i < 4 ? wrong : 0} />)}
      {pt.old.map((_, i) => <Tx key={i} x={sx(i)} y={sy + 136} s={40} mono c={wrong > 0 && i < 4 ? P.err : C.text}>{lever(i) > 0.5 ? 1 : 0}</Tx>)}
      {wrong > 0 ? <g opacity={wrong}><path d={`M${sx(0) - 52},966 v12 H${sx(3) + 52} v-12`} fill="none" stroke={P.err} strokeWidth={5} /><Tx x={(sx(0) + sx(3)) / 2} y={1010} s={30} c={P.err}>yesterday's ones</Tx></g> : null}
      {set >= 8 ? <g opacity={clamp01((set - 8) / 8)}><path d={`M1254,700 H1330 V${lerp(700, 748, strobe)} H1400 V700 H1476`} fill="none" stroke={P.gold} strokeWidth={6} strokeLinejoin="round" /><Tx x={1500} y={710} s={28} a="start" c={P.gold}>the write line</Tx></g> : null}
      {click > 0 ? <g opacity={click}><rect x={sx(0) - 74} y={sy - 112} width={sx(7) - sx(0) + 148} height={224} rx={24} fill={rgba('#ffffff', 0.35)} stroke={P.snow} strokeWidth={8} /></g> : null}
    </SvgL>
    <div style={{position: 'absolute', left: 1250, top: 196, width: 570}}>
      {stepT.map((t, i) => S.on(ks[i]) ? <div key={i} style={{opacity: S.lin(ks[i], 8), display: 'flex', alignItems: 'center', gap: 18, height: 74, marginBottom: 12, padding: '0 20px', borderRadius: 14, background: i === step ? rgba(P.gold, 0.2) : rgba(P.deep, 0.7), border: `3px solid ${i === step ? P.gold : C.line}`, fontFamily: FONT, fontSize: 34, fontWeight: 700}}><span style={{fontFamily: MONO, color: P.gold}}>{i + 1}</span>{t}</div> : null)}
      {S.on('again') ? <div style={{opacity: S.lin('again', 8), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: P.gold}}>↺ back to step 1 for the next byte</div> : null}
    </div>
    {S.on('or') ? <Say x={1250} y={780} at="or" s={34} c={P.err} o={rew >= 0 ? 0.5 : 1}><span>only setting bits:<br />the old ones stay</span></Say> : null}
    {S.on('clear') ? <Say x={1250} y={898} at="clear" s={34} c={P.pineHi}><span><b>clear</b> first, then <b>set</b></span></Say> : null}
    <Head>Writing to a parallel bus</Head>
    <Tag />
  </>;
};

// ================================================================ S0503 Turning the lanes
export const S0503: React.FC = () => {
  const S = useS();
  const X = (i: number) => 620 + i * 178, y0 = 250, y1 = 985;
  const turn = go(S, 'turn', 34) - go(S, 'back', 30);
  const home = [180, 0, 90, 90];                         // painted arrows: 180 = down, 0 = up, 90 = resting sideways
  const names = ['out', 'in', 'resting', 'resting'];
  const load = S.on('load', 10) && !S.on('back', 4) ? S.f - S.at('load', 10) : -1;
  const usb = go(S, 'usb', 34);
  const bits = [...V.bytes.H.bits, ...V.bytes.i.bits];
  const cols = [P.blue, P.coral, P.rope, P.rope];
  return <>
    <SvgL>
      <Slope id="s503" d="M-20,300 C500,240 1400,240 1940,300 L1940,1090 L-20,1090Z" edge="M-20,300 C500,240 1400,240 1940,300" y0={240} y1={1080} />
      <g opacity={1 - 0.55 * usb}>
        {[0, 1, 2, 3].map(i => { const active = turn > 0.5 || i < 2; const c = turn > 0.5 ? P.coral : cols[i]; return <g key={i}>
          <Piste x0={X(i)} w0={158} y0={y0 + 30} x1={X(i)} w1={158} y1={y1} lit={active ? 1 : 0} />
          {[0, 1, 2].map(k => <g key={k} transform={`translate(${X(i)},${430 + k * 210}) rotate(${home[i] > 90 ? lerp(180, 360, turn) : lerp(home[i], 0, turn)})`} opacity={active ? 0.9 : 0.35}>
            <path d="M0,-66 L44,-14 H19 V62 H-19 V-14 H-44 Z" fill={rgba(c, 0.55)} stroke={c} strokeWidth={5} strokeLinejoin="round" /></g>)}
          <Pill x={X(i)} y={y0 + 4} c={active ? c : P.rope} s={26}>{turn > 0.5 ? `data ${i}` : names[i]}</Pill>
        </g>; })}
        {S.on('four') && !S.on('turn') ? [0, 1, 2, 3].map(i => { const t = S.f - S.at('four') - i * 16; if (t < 0) return null; const u = (t % 70) / 60; if (u > 1) return null; const o = Math.min(1, u * 8, (1 - u) * 8); return <g key={i}><Skier x={X(0)} y={lerp(310, 950, u)} r={20} c={P.blue} bit={bits[i]} o={o} /><Skier x={X(1)} y={lerp(950, 310, u)} r={20} c={P.coral} bit={bits[i + 8]} o={o} /></g>; }) : null}
        {load >= 0 ? [0, 1, 2].map(r => { const y = lerp(1120, 180, clamp01((load - r * 26) / 80)); if (y > 1000 || y < 270) return null; return <g key={r}><rect x={X(0) - 76} y={y - 40} width={X(3) - X(0) + 152} height={80} rx={20} fill={rgba(P.deep, 0.9)} stroke={P.coral} strokeWidth={5} />{[0, 1, 2, 3].map(i => <Dot key={i} x={X(i)} y={y} r={22} c={P.coral} bit={bits[r * 4 + i]} />)}</g>; }) : null}
      </g>
      {usb > 0 ? <g transform={`translate(${(1 - usb) * 700},0)`}>
        <path d="M1590,1075 V930" stroke={P.ropeHi} strokeWidth={26} /><rect x={1500} y={806} width={180} height={130} rx={18} fill={P.deep} stroke={P.ropeHi} strokeWidth={7} /><rect x={1526} y={716} width={128} height={92} fill={P.steel} stroke={P.deep} strokeWidth={5} /><rect x={1548} y={740} width={28} height={28} fill={P.deep} /><rect x={1604} y={740} width={28} height={28} fill={P.deep} /><Tx x={1590} y={888} s={44} c={P.snow} wt={800}>USB</Tx>
        <Dressed x={1590} y={520} s={1.15} on={[0, 1, 1, 1, 1, 1, 1, 1]} />
        {S.on('lay') ? <Pill x={1590} y={1000} c={P.gold} s={28} o={S.lin('lay', 8)}>nearly every layer</Pill> : null}
      </g> : null}
    </SvgL>
    <Say x={100} y={330} at="four" s={32} c={P.ropeHi} o={usb > 0 ? 0.6 : 1}><span><b>like SPI:</b><br />one out, one in</span></Say>
    <Say x={100} y={450} at="turn" s={32} c={P.coral} o={usb > 0 ? 0.6 : 1}><span><b>dual SPI:</b> 2 data wires<br /><b>quad SPI:</b> 4 data wires</span></Say>
    <Say x={100} y={620} at="dev" s={32} c={P.gold}><span><b>USB:</b> up to 127 devices,<br />power too</span></Say>
    <Say x={100} y={740} at="stack" s={32} c={P.gold}><span>needs a <b>software stack</b>:<br />don't write it yourself</span></Say>
    <Head>Hybrids, and USB</Head>
    <Tag />
  </>;
};

// ================================================================ S0504 Five toggles on a slope
export const S0504: React.FC = () => {
  const S = useS();
  const rows: [string, string, string, number][] = [['clk', 'explicit clock', 'implied', 34], ['net', 'one to one', 'network', 22], ['dup', 'full duplex', 'half duplex', 26], ['boss', 'a controller', 'nobody in charge', 30], ['lay', 'few layers', 'many', 18]];
  const back = go(S, 'lay', 26, 42);
  const p = rows.map(r => ez(S, r[0], 12, r[3]) * (1 - back));
  const deg = 3 + p.reduce((a, b) => a + b, 0) * 6.4;
  const px = 1000, py = 960, L = 800, a = -deg * Math.PI / 180, tx = px + L * Math.cos(a), ty = py + L * Math.sin(a);
  const n = Math.round(p.reduce((x, y) => x + y, 0));
  return <>
    <SvgL>
      <defs><linearGradient id="s504" x1="0" x2="0" y1={300} y2={1000} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={P.slopeHi} /><stop offset="1" stopColor={P.slopeLo} /></linearGradient></defs>
      <polygon points={`${px},${py} ${tx},${ty} ${tx},${py + 24} ${px},${py + 24}`} fill="url(#s504)" /><path d={`M${px},${py} L${tx},${ty}`} stroke={P.snow} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${px - 20},${py + 24} H1860`} stroke={P.ropeHi} strokeWidth={6} />
      <circle cx={px} cy={py} r={13} fill={P.ropeHi} />
      {/* the handle at the top corner, on its post */}
      <path d={`M${tx},${ty} V${ty - 74}`} stroke={P.gold} strokeWidth={14} strokeLinecap="round" /><circle cx={tx} cy={ty - 86} r={26} fill={P.gold} stroke={P.deep} strokeWidth={5} />
      <g transform={`translate(${px + 430 * Math.cos(a)},${py + 430 * Math.sin(a)}) rotate(${-deg})`}><Pine x={150} y={0} s={1.1} /><Pine x={250} y={0} s={0.8} /><Skier x={0} y={-46} r={27} c={P.blue} /></g>
      <path d={`M${px + 210},${py} A210,210 0 0 0 ${px + 210 * Math.cos(a)},${py + 210 * Math.sin(a)}`} fill="none" stroke={P.gold} strokeWidth={5} />
      <Tx x={px + 262 * Math.cos(a / 2)} y={n === 0 ? py - 62 : py + 262 * Math.sin(a / 2) + 14} s={30} c={P.gold} a="start">{n === 0 ? 'easy' : n >= 4 ? 'hard' : ''}</Tx>
      {rows.map(([k, l, r], i) => {
        const y = 330 + i * 136, on = p[i], seen = lin(S, k, 10), x = 480;
        return <g key={k} opacity={0.35 + 0.65 * seen}>
          <rect x={100} y={y - 56} width={840} height={112} rx={20} fill={rgba(P.deep, 0.65)} stroke={on > 0.5 ? P.coral : C.line} strokeWidth={4} />
          <Tx x={x - 36} y={y + 12} s={35} a="end" c={on > 0.5 ? C.dim : P.pineHi}>{l}</Tx>
          <rect x={x} y={y - 28} width={112} height={56} rx={28} fill={on > 0.5 ? P.coralLo : P.pine} stroke={on > 0.5 ? P.coral : P.pineHi} strokeWidth={4} /><circle cx={lerp(x + 28, x + 84, on)} cy={y} r={21} fill={P.snow} />
          <Tx x={x + 148} y={y + 12} s={35} a="start" c={on > 0.5 ? P.coral : C.dim}>{r}</Tx>
        </g>;
      })}
      <Tx x={1420} y={1018} s={28} c={C.dim}>how hard the driver is to write</Tx>
      <Tx x={444} y={244} s={32} a="end" c={P.pineHi}>easier</Tx><Tx x={628} y={244} s={32} a="start" c={P.coral}>harder</Tx>
    </SvgL>
    <Head>Easy or hard?</Head>
    <Tag />
  </>;
};

// ================================================================ S0505 The blank sign (pause)
const FACTS: {ic: MapItem['ic']; t: string}[] = [{ic: 'turns', t: 'half duplex'}, {ic: 'single', t: 'one to one'}, {ic: 'clock', t: 'controller sends clock'}, {ic: 'rare', t: 'rarely used'}, {ic: 'stack', t: 'four or more layers'}];
export const S0505: React.FC = () => {
  const S = useS();
  const items = FACTS.map((f, i) => ({...f, p: S.on('f' + (i + 1)) ? S.sp('f' + (i + 1)) : 0}));
  const card = S.on('card') ? S.sp('card') : 0;
  return <>
    <SvgL>
      <TrailMap two x={-440} open={go(S, 0, 30)} items={items} flap={1} rowH={96} title="the smart card" />
      {card > 0 ? <g opacity={Math.min(1, card * 1.4)} transform={`translate(${(1 - card) * 120},0)`}>
        <rect x={1270} y={210} width={480} height={290} rx={26} fill={P.blueLo} stroke={P.blue} strokeWidth={5} /><path d="M1270,400 C1400,330 1520,460 1750,370 V474 Q1750,500 1724,500 H1296 Q1270,500 1270,474 Z" fill={rgba(P.snow, 0.14)} />
        <rect x={1318} y={290} width={108} height={88} rx={14} fill={P.gold} stroke={P.deep} strokeWidth={4} /><path d="M1318,320 H1354 V350 H1318 M1426,320 H1390 V350 H1426 M1354,290 V320 M1390,290 V320 M1354,378 V350 M1390,378 V350" fill="none" stroke={P.deep} strokeWidth={4} />
        <Tx x={1724} y={266} s={32} a="end" c={P.snow}>smart card</Tx>
      </g> : null}
    </SvgL>
    {S.on('q') ? <div style={{position: 'absolute', left: 1270, top: 545, width: 560, fontFamily: FONT, fontSize: 40, fontWeight: 700, lineHeight: 1.35, opacity: S.lin('q', 10)}}>Closer to <span style={{color: P.blue}}>SPI</span>, or to <span style={{color: P.gold}}>I²C</span>,<br />or <span style={{color: P.coral}}>worse than both</span>?</div> : null}
    <Ring x={1510} y={800} r={92} />
    <Head>Try one</Head>
    <Tag />
  </>;
};

// ================================================================ S0506 The sign fills in
export const S0506: React.FC = () => {
  const S = useS();
  const K = V.card, X = (e: number) => 330 + (e - 1) * 760, yg = 740;
  const e0 = steps(S, 1, [['h1', K.wires], ['rare', K.rare]], 24);
  const push = go(S, 'x3', 62, 16), e = lerp(e0, K.total, push);
  const cam = Math.max(0, X(e) - 620) * (push > 0 ? 1 : 0), mx = X(e);
  const end = X(2) + 130;
  const sign = go(S, 'sign', 24), sel = go(S, 'sign', 18, 26);
  return <>
    <SvgL>
      <g transform={`translate(${-cam},0)`}>
        <Slope id="s506" d={`M-20,${yg} H${end} C${end + 300},${yg + 10} ${end + 700},${yg - 50} 5200,${yg - 10} V1090 H-20Z`} edge={`M-20,${yg} H${end} C${end + 300},${yg + 10} ${end + 700},${yg - 50} 5200,${yg - 10}`} y0={yg - 20} y1={1080} />
        {[1500, 1700, 1980, 2180, 2460, 2640, 2900, 3700, 4000, 4300].map((x, i) => <Pine key={x} x={x + 60} y={yg + 4 + (i % 3) * 16} s={1.2 + (i % 4) * 0.25} />)}
        <path d={`M${X(1) - 130},${yg + 110} H${end}`} stroke={P.ropeHi} strokeWidth={10} strokeLinecap="round" /><path d={`M${end},${yg + 92} v36`} stroke={P.ropeHi} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${end + 40},${yg + 110} H${X(K.total) + 100}`} stroke={rgba(P.ropeHi, 0.5)} strokeWidth={6} strokeDasharray="6 20" strokeLinecap="round" />
        {Array.from({length: 11}, (_, i) => 1 + i * 0.1).map(v => <line key={v} x1={X(v)} x2={X(v)} y1={yg + 96} y2={yg + 124} stroke={P.ropeHi} strokeWidth={4} />)}
        {([[1, 'SPI', P.blue, 'h1'], [2, 'I²C', P.gold, 'h2']] as const).map(([v, t, c, k]) => <g key={t}><rect x={X(v) - 7} y={yg - 250} width={14} height={250} fill={P.woodHi} /><rect x={X(v) - 100} y={yg - 320} width={200} height={92} rx={14} fill={P.deep} stroke={c} strokeWidth={S.on(k) ? 8 : 4} /><Tx x={X(v)} y={yg - 256} s={52} c={c} wt={800}>{t}</Tx></g>)}
        <Tx x={X(1.5)} y={yg + 172} s={28} c={C.dim}>how long the driver takes (for example)</Tx>
        {S.on('h1') ? <g><Tx x={X(1) + 120} y={yg - 190} s={29} a="start" c={P.blue} o={S.lin('h1', 10) * (1 - lin(S, 'rare', 10))}>+ turn-taking</Tx></g> : null}
        {S.on('h2') ? <Tx x={X(2) - 120} y={yg - 140} s={29} a="end" c={P.gold} o={S.lin('h2', 10) * (1 - lin(S, 'rare', 10))}>no addresses</Tx> : null}
        {S.on('rare') ? <Pill x={X(K.rare)} y={yg - 340} c={P.coral} s={30} o={S.lin('rare', 10) * (1 - lin(S, 'lay', 12))}>rare: add some</Pill> : null}
        {/* the marker, and the four layers that land on it */}
        {push > 0 && push < 1 ? [0, 1, 2].map(i => <path key={i} d={`M${mx - 130 - i * 46},${yg - 90 + i * 24} h${-70 - 60 * Math.sin(push * Math.PI)}`} stroke={P.snow} strokeWidth={6} strokeLinecap="round" opacity={0.6} />) : null}
        <polygon points={`${mx},${yg + 88} ${mx - 18},${yg + 54} ${mx + 18},${yg + 54}`} fill={P.coral} />
        <Skier x={mx} y={yg - 60} r={36} c={P.coral} ang={push > 0 && push < 1 ? -6 : 0} />
        {[0, 1, 2, 3].map(i => { const u = S.on('lay', i * 11) ? clamp01((S.f - S.at('lay', i * 11)) / 10) : 0; return u <= 0 ? null : <g key={i} transform={`translate(${mx},${lerp(yg - 520, yg - 124 - i * 44, u * u)}) rotate(${push > 0 && push < 1 ? -3 : 0})`}><rect x={-96} y={-20} width={192} height={40} rx={10} fill={[P.blueLo, P.pine, '#7d4a63', P.woodHi][i]} stroke={P.snow} strokeWidth={4} /><Tx x={0} y={10} s={26}>{`layer ${i + 1}`}</Tx></g>; })}
        {push > 0.6 ? <Tx x={mx} y={yg - 320} s={72} c={P.gold} wt={800} o={clamp01((push - 0.6) * 4)}>× 3, at least</Tx> : null}
      </g>
      {sign > 0 ? <g transform={`translate(${(1 - sign) * 900},0)`}>
        <rect x={1080} y={230} width={720} height={400} rx={10} fill={P.paper} stroke={P.ink} strokeWidth={4} /><path d="M1080,230 H1800 V270 H1080Z" fill={rgba(P.ink, 0.1)} />
        <Tx x={1440} y={336} s={38} c={P.ink} wt={800}>how long will the driver take?</Tx><DiffSign x={1430} y={480} s={1.55} sel={sel} />
      </g> : null}
    </SvgL>
    <Head>Three times the work</Head>
    <Tag t="illustration, for example" />
  </>;
};
